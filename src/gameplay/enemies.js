import * as THREE from 'three';
import { ENEMY_SPAWNS, COVER_POSITIONS, WORLD_RADIUS } from '../config.js';
import { sfx } from '../audio/sfx.js';

const ENGAGE_RANGE = 42;
const BOLT_GRAVITY = 0;

/**
 * Shortest distance from a 3D point to a vertical line segment [segA, segB].
 */
function distPointToVerticalSegment(p, x, y0, y1, z) {
  const clampedY = Math.max(y0, Math.min(y1, p.y));
  const dx = p.x - x;
  const dy = p.y - clampedY;
  const dz = p.z - z;
  return Math.hypot(dx, dy, dz);
}

/**
 * Resolves 2D circle vs AABB colliders so enemies slide smoothly around monoliths and barriers.
 */
function resolveEnemyCollisions(pos, radius, colliders) {
  if (!colliders) return;
  for (let i = 0; i < colliders.length; i++) {
    const c = colliders[i];
    if (pos.y > c.maxY + 0.2 || pos.y + 1.8 < c.minY) continue;
    const closestX = Math.max(c.minX, Math.min(pos.x, c.maxX));
    const closestZ = Math.max(c.minZ, Math.min(pos.z, c.maxZ));
    const dx = pos.x - closestX;
    const dz = pos.z - closestZ;
    const distSq = dx * dx + dz * dz;
    if (distSq < radius * radius) {
      const dist = Math.sqrt(distSq);
      if (dist > 0.0001) {
        const push = radius - dist;
        pos.x += (dx / dist) * push;
        pos.z += (dz / dist) * push;
      } else {
        // Inside AABB fallback: push out along nearest horizontal axis
        const leftPen = Math.abs(pos.x - c.minX);
        const rightPen = Math.abs(c.maxX - pos.x);
        const frontPen = Math.abs(pos.z - c.minZ);
        const backPen = Math.abs(c.maxZ - pos.z);
        const minPen = Math.min(leftPen, rightPen, frontPen, backPen);
        if (minPen === leftPen) pos.x = c.minX - radius;
        else if (minPen === rightPen) pos.x = c.maxX + radius;
        else if (minPen === frontPen) pos.z = c.minZ - radius;
        else pos.z = c.maxZ + radius;
      }
    }
  }
}

/**
 * Checks whether a 3D point intersects any level collider (for plasma bolts & LOS).
 */
function pointHitsCollider(pos, colliders, pad = 0.14) {
  if (!colliders) return false;
  for (let i = 0; i < colliders.length; i++) {
    const c = colliders[i];
    if (
      pos.x >= c.minX - pad &&
      pos.x <= c.maxX + pad &&
      pos.y >= c.minY - pad &&
      pos.y <= c.maxY + pad &&
      pos.z >= c.minZ - pad &&
      pos.z <= c.maxZ + pad
    ) {
      return true;
    }
  }
  return false;
}

function buildGruntMesh(enemyId) {
  const root = new THREE.Group();
  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  const armorMat = new THREE.MeshStandardMaterial({
    color: 0xb82828,
    metalness: 0.62,
    roughness: 0.34,
  });
  const darkArmorMat = new THREE.MeshStandardMaterial({
    color: 0x451218,
    metalness: 0.55,
    roughness: 0.45,
  });
  const skinMat = new THREE.MeshStandardMaterial({
    color: 0x2b242a,
    metalness: 0.15,
    roughness: 0.78,
  });
  const visorMat = new THREE.MeshStandardMaterial({
    color: 0x00e5ff,
    emissive: 0x00c8ff,
    emissiveIntensity: 1.5,
    metalness: 0.4,
    roughness: 0.2,
  });
  const methaneGlowMat = new THREE.MeshStandardMaterial({
    color: 0xff6a1a,
    emissive: 0xff4500,
    emissiveIntensity: 1.1,
    metalness: 0.3,
    roughness: 0.3,
  });

  // Hunched torso
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.56, 0.48), armorMat);
  torso.position.set(0, 0.92, 0.06);
  torso.rotation.x = 0.28;
  torso.castShadow = true;
  torso.receiveShadow = true;
  bodyPivot.add(torso);

  const chestPlate = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.36, 0.2), darkArmorMat);
  chestPlate.position.set(0, 0.96, 0.24);
  chestPlate.rotation.x = 0.28;
  chestPlate.castShadow = true;
  bodyPivot.add(chestPlate);

  // Triangular methane-pack on back
  const packGroup = new THREE.Group();
  packGroup.position.set(0, 1.08, -0.3);
  packGroup.rotation.x = 0.2;
  const methanePack = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.74, 3), armorMat);
  methanePack.rotation.y = Math.PI;
  methanePack.rotation.x = -0.15;
  methanePack.castShadow = true;
  packGroup.add(methanePack);

  const packVent = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.26, 6), methaneGlowMat);
  packVent.position.set(0, -0.05, -0.18);
  packGroup.add(packVent);
  bodyPivot.add(packGroup);

  // Head + breathing mask + glowing visor
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.24, 0.26);
  const helmet = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24, 0), darkArmorMat);
  helmet.scale.set(1.05, 0.95, 1.15);
  helmet.castShadow = true;
  headGroup.add(helmet);

  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.09, 0.16), visorMat);
  visor.position.set(0, 0.04, 0.18);
  headGroup.add(visor);

  const mask = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 0.18, 6), armorMat);
  mask.rotation.x = Math.PI * 0.42;
  mask.position.set(0, -0.09, 0.2);
  headGroup.add(mask);
  bodyPivot.add(headGroup);

  // Articulated arms + plasma pistol
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-0.4, 1.05, 0.12);
  const leftUpper = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.36, 0.16), skinMat);
  leftUpper.position.set(0, -0.18, 0.06);
  leftUpper.rotation.x = -0.35;
  leftUpper.castShadow = true;
  const leftForearm = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.3, 0.18), armorMat);
  leftForearm.position.set(0, -0.4, 0.2);
  leftForearm.rotation.x = -0.7;
  leftForearm.castShadow = true;
  leftArmPivot.add(leftUpper, leftForearm);
  bodyPivot.add(leftArmPivot);

  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0.4, 1.05, 0.12);
  const rightUpper = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.36, 0.16), skinMat);
  rightUpper.position.set(0, -0.18, 0.06);
  rightUpper.rotation.x = -0.45;
  rightUpper.castShadow = true;
  const rightForearm = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.3, 0.18), armorMat);
  rightForearm.position.set(0, -0.36, 0.24);
  rightForearm.rotation.x = -1.05;
  rightForearm.castShadow = true;

  // Plasma pistol
  const pistolGroup = new THREE.Group();
  pistolGroup.position.set(0, -0.34, 0.44);
  const pistolUpper = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.12, 0.34), darkArmorMat);
  pistolUpper.position.set(0, 0.06, 0.05);
  const pistolLower = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.1, 0.28), armorMat);
  pistolLower.position.set(0, -0.05, 0.02);
  const pistolCore = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.05, 0.18), methaneGlowMat);
  pistolCore.position.set(0, 0.01, 0.06);
  const muzzleNode = new THREE.Object3D();
  muzzleNode.position.set(0, 0.02, 0.25);
  pistolGroup.add(pistolUpper, pistolLower, pistolCore, muzzleNode);

  rightArmPivot.add(rightUpper, rightForearm, pistolGroup);
  bodyPivot.add(rightArmPivot);

  // Articulated legs
  const leftLegPivot = new THREE.Group();
  leftLegPivot.position.set(-0.2, 0.66, 0);
  const leftThigh = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.36, 0.22), skinMat);
  leftThigh.position.set(0, -0.18, 0.03);
  leftThigh.castShadow = true;
  const leftShin = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.36, 0.24), darkArmorMat);
  leftShin.position.set(0, -0.48, 0);
  leftShin.castShadow = true;
  leftLegPivot.add(leftThigh, leftShin);
  bodyPivot.add(leftLegPivot);

  const rightLegPivot = new THREE.Group();
  rightLegPivot.position.set(0.2, 0.66, 0);
  const rightThigh = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.36, 0.22), skinMat);
  rightThigh.position.set(0, -0.18, 0.03);
  rightThigh.castShadow = true;
  const rightShin = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.36, 0.24), darkArmorMat);
  rightShin.position.set(0, -0.48, 0);
  rightShin.castShadow = true;
  rightLegPivot.add(rightThigh, rightShin);
  bodyPivot.add(rightLegPivot);

  const hitMeshes = [];
  bodyPivot.traverse((obj) => {
    if (obj.isMesh) {
      obj.userData.enemyId = enemyId;
      hitMeshes.push(obj);
    }
  });

  return {
    root,
    bodyPivot,
    headGroup,
    leftArmPivot,
    rightArmPivot,
    leftLegPivot,
    rightLegPivot,
    muzzleNode,
    shieldShell: null,
    shieldMat: null,
    visorMat,
    armorMaterials: [armorMat, darkArmorMat],
    hitMeshes,
  };
}

function buildEliteMesh(enemyId) {
  const root = new THREE.Group();
  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  const armorMat = new THREE.MeshStandardMaterial({
    color: 0x6b208c,
    metalness: 0.72,
    roughness: 0.26,
  });
  const crimsonMat = new THREE.MeshStandardMaterial({
    color: 0x9b1b42,
    metalness: 0.68,
    roughness: 0.3,
  });
  const undersuitMat = new THREE.MeshStandardMaterial({
    color: 0x1c1724,
    metalness: 0.35,
    roughness: 0.62,
  });
  const visorMat = new THREE.MeshStandardMaterial({
    color: 0xffb300,
    emissive: 0xff7700,
    emissiveIntensity: 1.4,
    metalness: 0.6,
    roughness: 0.2,
  });
  const plasmaGlowMat = new THREE.MeshStandardMaterial({
    color: 0xd040ff,
    emissive: 0xb81eff,
    emissiveIntensity: 1.5,
    metalness: 0.2,
    roughness: 0.2,
  });

  // Tall athletic chest & segmented abdomen (~2.2m total height)
  const abdomen = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.2, 0.44, 8), undersuitMat);
  abdomen.position.set(0, 1.16, 0);
  abdomen.castShadow = true;
  bodyPivot.add(abdomen);

  const chest = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.56, 0.42), armorMat);
  chest.position.set(0, 1.54, 0.04);
  chest.castShadow = true;
  chest.receiveShadow = true;
  bodyPivot.add(chest);

  const sternum = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.48, 0.48), crimsonMat);
  sternum.position.set(0, 1.56, 0.07);
  sternum.castShadow = true;
  bodyPivot.add(sternum);

  // Back ridge fins
  const spineFin = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.56, 0.28), crimsonMat);
  spineFin.position.set(0, 1.62, -0.22);
  spineFin.rotation.x = -0.22;
  spineFin.castShadow = true;
  bodyPivot.add(spineFin);

  // Broad angled shoulder pauldrons
  const leftPauldron = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.24, 0.34), crimsonMat);
  leftPauldron.position.set(-0.46, 1.72, 0.02);
  leftPauldron.rotation.z = 0.28;
  leftPauldron.castShadow = true;
  const rightPauldron = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.24, 0.34), crimsonMat);
  rightPauldron.position.set(0.46, 1.72, 0.02);
  rightPauldron.rotation.z = -0.28;
  rightPauldron.castShadow = true;
  bodyPivot.add(leftPauldron, rightPauldron);

  // Angular horned helmet crest (~2.2m peak)
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.98, 0.14);

  const skull = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.26, 0.42), armorMat);
  skull.position.set(0, 0.02, 0.02);
  skull.castShadow = true;
  headGroup.add(skull);

  const crest = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.46, 4), crimsonMat);
  crest.rotation.x = -Math.PI * 0.42;
  crest.position.set(0, 0.14, -0.18);
  crest.castShadow = true;
  headGroup.add(crest);

  // Twin swept helmet horns
  const hornGeo = new THREE.ConeGeometry(0.055, 0.34, 4);
  const leftHorn = new THREE.Mesh(hornGeo, crimsonMat);
  leftHorn.position.set(-0.14, 0.14, -0.06);
  leftHorn.rotation.x = -0.95;
  leftHorn.rotation.z = 0.22;
  const rightHorn = new THREE.Mesh(hornGeo, crimsonMat);
  rightHorn.position.set(0.14, 0.14, -0.06);
  rightHorn.rotation.x = -0.95;
  rightHorn.rotation.z = -0.22;
  headGroup.add(leftHorn, rightHorn);

  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.08, 0.14), visorMat);
  visor.position.set(0, 0.01, 0.2);
  headGroup.add(visor);
  bodyPivot.add(headGroup);

  // Articulated arms + plasma rifle
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-0.46, 1.62, 0.04);
  const leftUpper = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.38, 0.18), undersuitMat);
  leftUpper.position.set(0, -0.19, 0.05);
  leftUpper.rotation.x = -0.25;
  leftUpper.castShadow = true;
  const leftForearm = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.38, 0.2), armorMat);
  leftForearm.position.set(0.04, -0.44, 0.22);
  leftForearm.rotation.x = -0.85;
  leftForearm.castShadow = true;
  leftArmPivot.add(leftUpper, leftForearm);
  bodyPivot.add(leftArmPivot);

  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0.46, 1.62, 0.04);
  const rightUpper = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.38, 0.18), undersuitMat);
  rightUpper.position.set(0, -0.19, 0.06);
  rightUpper.rotation.x = -0.4;
  rightUpper.castShadow = true;
  const rightForearm = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.38, 0.2), armorMat);
  rightForearm.position.set(-0.04, -0.4, 0.26);
  rightForearm.rotation.x = -1.15;
  rightForearm.castShadow = true;

  // Covenant-style twin-prong Plasma Rifle
  const rifleGroup = new THREE.Group();
  rifleGroup.position.set(-0.04, -0.38, 0.56);
  const topProng = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.68), armorMat);
  topProng.position.set(0, 0.09, 0.1);
  const bottomProng = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.1, 0.58), crimsonMat);
  bottomProng.position.set(0, -0.07, 0.08);
  const rifleCore = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.08, 0.36), plasmaGlowMat);
  rifleCore.position.set(0, 0.01, 0.12);
  const muzzleNode = new THREE.Object3D();
  muzzleNode.position.set(0, 0.01, 0.48);
  rifleGroup.add(topProng, bottomProng, rifleCore, muzzleNode);

  rightArmPivot.add(rightUpper, rightForearm, rifleGroup);
  bodyPivot.add(rightArmPivot);

  // Tall athletic digitigrade legs
  const leftLegPivot = new THREE.Group();
  leftLegPivot.position.set(-0.22, 0.98, 0);
  const leftThigh = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.48, 0.24), armorMat);
  leftThigh.position.set(0, -0.22, 0.06);
  leftThigh.rotation.x = -0.18;
  leftThigh.castShadow = true;
  const leftShin = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.54, 0.22), crimsonMat);
  leftShin.position.set(0, -0.68, 0);
  leftShin.rotation.x = 0.12;
  leftShin.castShadow = true;
  leftLegPivot.add(leftThigh, leftShin);
  bodyPivot.add(leftLegPivot);

  const rightLegPivot = new THREE.Group();
  rightLegPivot.position.set(0.22, 0.98, 0);
  const rightThigh = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.48, 0.24), armorMat);
  rightThigh.position.set(0, -0.22, 0.06);
  rightThigh.rotation.x = -0.18;
  rightThigh.castShadow = true;
  const rightShin = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.54, 0.22), crimsonMat);
  rightShin.position.set(0, -0.68, 0);
  rightShin.rotation.x = 0.12;
  rightShin.castShadow = true;
  rightLegPivot.add(rightThigh, rightShin);
  bodyPivot.add(rightLegPivot);

  // Register solid body/head meshes as rifle hit targets
  const hitMeshes = [];
  bodyPivot.traverse((obj) => {
    if (obj.isMesh) {
      obj.userData.enemyId = enemyId;
      hitMeshes.push(obj);
    }
  });

  // Translucent glowing cyan energy shield shell (not added to hitMeshes so silhouette shots feel exact)
  const shieldMat = new THREE.MeshBasicMaterial({
    color: 0x00e5ff,
    transparent: true,
    opacity: 0.24,
    wireframe: false,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const shieldShell = new THREE.Mesh(new THREE.SphereGeometry(0.95, 18, 14), shieldMat);
  shieldShell.position.set(0, 1.15, 0.04);
  shieldShell.scale.set(0.84, 1.28, 0.84);
  root.add(shieldShell);

  return {
    root,
    bodyPivot,
    headGroup,
    leftArmPivot,
    rightArmPivot,
    leftLegPivot,
    rightLegPivot,
    muzzleNode,
    shieldShell,
    shieldMat,
    visorMat,
    armorMaterials: [armorMat, crimsonMat],
    hitMeshes,
  };
}

/**
 * Procedural builder for specialized battlefield enemy variants:
 * pyro_brute, skirmisher, cryo_drone, frost_stalker, void_wraith, warden.
 */
function buildSpecialEnemyMesh(enemyId, type) {
  const root = new THREE.Group();
  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  const palettes = {
    pyro_brute: { primary: 0x301414, secondary: 0x99220a, visor: 0xff8800, shield: 0xff6a00, scale: 1.25 },
    skirmisher: { primary: 0x7c481c, secondary: 0x3a2614, visor: 0xffcc22, shield: 0xffaa22, scale: 0.92 },
    cryo_drone: { primary: 0x3c7d9e, secondary: 0x9eeeff, visor: 0x66f0ff, shield: 0x66f0ff, scale: 0.85 },
    frost_stalker: { primary: 0x5aa6c8, secondary: 0x1e4b66, visor: 0xa6f8ff, shield: 0x7ef2ff, scale: 1.04 },
    void_wraith: { primary: 0x451a6e, secondary: 0xb85cff, visor: 0xffd166, shield: 0xc05cff, scale: 1.1 },
    warden: { primary: 0x26183b, secondary: 0xd4a024, visor: 0xff4560, shield: 0xb85cff, scale: 1.38 },
  };
  const pal = palettes[type] || palettes.skirmisher;
  const cloaking = type === 'frost_stalker';

  const armorMat = new THREE.MeshStandardMaterial({
    color: pal.primary,
    metalness: 0.72,
    roughness: 0.28,
    transparent: cloaking,
    opacity: 1,
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: pal.secondary,
    metalness: 0.68,
    roughness: 0.3,
    transparent: cloaking,
    opacity: 1,
  });
  const visorMat = new THREE.MeshStandardMaterial({
    color: pal.visor,
    emissive: pal.visor,
    emissiveIntensity: 1.65,
  });

  const leftLegPivot = new THREE.Group();
  const rightLegPivot = new THREE.Group();
  const leftArmPivot = new THREE.Group();
  const rightArmPivot = new THREE.Group();
  const headGroup = new THREE.Group();
  const muzzleNode = new THREE.Object3D();

  if (type === 'cryo_drone') {
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.58, 0), armorMat);
    core.position.y = 0.2;
    const frostRing = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.08, 8, 20), trimMat);
    frostRing.rotation.x = Math.PI / 2;
    frostRing.position.y = 0.2;
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 10), visorMat);
    eye.position.set(0, 0.2, 0.48);
    muzzleNode.position.set(0, 0.15, 0.75);
    headGroup.add(eye);
    bodyPivot.add(core, frostRing, headGroup, muzzleNode);
  } else {
    const s = pal.scale;
    const torso = new THREE.Mesh(
      new THREE.BoxGeometry(type === 'pyro_brute' ? 0.92 : 0.64 * s, 0.66 * s, 0.46 * s),
      armorMat
    );
    torso.position.y = 1.25 * s;
    torso.castShadow = true;
    bodyPivot.add(torso);

    const chest = new THREE.Mesh(
      new THREE.BoxGeometry(0.52 * s, 0.44 * s, 0.52 * s),
      type === 'pyro_brute' ? visorMat : trimMat
    );
    chest.position.set(0, 1.28 * s, 0.04);
    bodyPivot.add(chest);

    if (type === 'warden') {
      const halo = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.07, 8, 24), trimMat);
      halo.position.set(0, 1.7 * s, -0.2);
      bodyPivot.add(halo);
    }

    headGroup.position.set(0, 1.76 * s, 0.08);
    const skull = new THREE.Mesh(new THREE.BoxGeometry(0.32 * s, 0.3 * s, 0.36 * s), armorMat);
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.26 * s, 0.1 * s, 0.12), visorMat);
    visor.position.set(0, 0.02, 0.18 * s);
    headGroup.add(skull, visor);
    bodyPivot.add(headGroup);

    leftArmPivot.position.set(-0.48 * s, 1.44 * s, 0);
    const lArm = new THREE.Mesh(new THREE.BoxGeometry(0.18 * s, 0.58 * s, 0.2 * s), trimMat);
    lArm.position.y = -0.28 * s;
    leftArmPivot.add(lArm);

    rightArmPivot.position.set(0.48 * s, 1.44 * s, 0);
    const rArm = new THREE.Mesh(new THREE.BoxGeometry(0.18 * s, 0.58 * s, 0.2 * s), trimMat);
    rArm.position.y = -0.28 * s;
    const gun = new THREE.Mesh(new THREE.BoxGeometry(0.16 * s, 0.18 * s, 0.72 * s), armorMat);
    gun.position.set(0, -0.42 * s, 0.36 * s);
    muzzleNode.position.set(0, -0.42 * s, 0.76 * s);
    rightArmPivot.add(rArm, gun, muzzleNode);

    leftLegPivot.position.set(-0.22 * s, 0.9 * s, 0);
    const lLeg = new THREE.Mesh(new THREE.BoxGeometry(0.22 * s, 0.88 * s, 0.24 * s), armorMat);
    lLeg.position.y = -0.44 * s;
    leftLegPivot.add(lLeg);

    rightLegPivot.position.set(0.22 * s, 0.9 * s, 0);
    const rLeg = new THREE.Mesh(new THREE.BoxGeometry(0.22 * s, 0.88 * s, 0.24 * s), armorMat);
    rLeg.position.y = -0.44 * s;
    rightLegPivot.add(rLeg);

    bodyPivot.add(leftArmPivot, rightArmPivot, leftLegPivot, rightLegPivot);
  }

  const hitMeshes = [];
  bodyPivot.traverse((obj) => {
    if (obj.isMesh) {
      obj.userData.enemyId = enemyId;
      hitMeshes.push(obj);
    }
  });

  const hasShield = ['pyro_brute', 'cryo_drone', 'frost_stalker', 'void_wraith', 'warden'].includes(type);
  let shieldShell = null;
  let shieldMat = null;
  if (hasShield) {
    shieldMat = new THREE.MeshBasicMaterial({
      color: pal.shield,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    shieldShell = new THREE.Mesh(new THREE.SphereGeometry(1.05 * pal.scale, 16, 12), shieldMat);
    shieldShell.position.set(0, type === 'cryo_drone' ? 0.2 : 1.15 * pal.scale, 0);
    root.add(shieldShell);
  }

  return {
    root,
    bodyPivot,
    headGroup,
    leftArmPivot,
    rightArmPivot,
    leftLegPivot,
    rightLegPivot,
    muzzleNode,
    shieldShell,
    shieldMat,
    visorMat,
    armorMaterials: [armorMat, trimMat],
    hitMeshes,
  };
}

const ENEMY_TYPE_STATS = {
  grunt: { health: 75, shield: 0, speed: 4.2, prefDist: 14, dmg: 9, boltSpd: 31, boltColor: 0xff4526 },
  elite: { health: 100, shield: 80, speed: 5.6, prefDist: 17, dmg: 14, boltSpd: 37, boltColor: 0xd93bff },
  pyro_brute: {
    health: 180,
    shield: 60,
    speed: 3.6,
    prefDist: 16,
    dmg: 20,
    boltSpd: 26,
    boltColor: 0xff6a00,
    fireImmune: true,
    splashRadius: 3.2,
  },
  skirmisher: { health: 65, shield: 0, speed: 7.4, prefDist: 11, dmg: 7, boltSpd: 36, boltColor: 0xffaa22 },
  cryo_drone: {
    health: 70,
    shield: 95,
    speed: 5.8,
    prefDist: 18,
    dmg: 10,
    boltSpd: 34,
    boltColor: 0x66f0ff,
    hoverHeight: 3.0,
    cryoSlow: true,
  },
  frost_stalker: {
    health: 95,
    shield: 65,
    speed: 6.4,
    prefDist: 13,
    dmg: 13,
    boltSpd: 40,
    boltColor: 0x8ef7ff,
    cloaking: true,
  },
  void_wraith: {
    health: 110,
    shield: 110,
    speed: 5.4,
    prefDist: 16,
    dmg: 13,
    boltSpd: 30,
    boltColor: 0xc05cff,
    blinks: true,
    homingBolt: true,
  },
  warden: {
    health: 220,
    shield: 120,
    speed: 4.4,
    prefDist: 19,
    dmg: 12,
    boltSpd: 32,
    boltColor: 0xffd166,
    spreadCount: 3,
  },
};

/**
 * Manages procedural alien enemies across Ringworld Valley & all 3 Portal Battlefields.
 */
export function createEnemiesSystem(engine, onPlayerHit) {
  const { scene, weapon, colliders, getWalkableHeight } = engine;

  const enemiesRoot = new THREE.Group();
  enemiesRoot.name = 'EnemiesRoot';
  scene.add(enemiesRoot);

  const fxRoot = new THREE.Group();
  fxRoot.name = 'EnemyPlasmaFX';
  scene.add(fxRoot);

  const bolts = [];
  const particles = [];

  const gruntBoltMat = new THREE.MeshBasicMaterial({ color: 0xff4526 });
  const gruntTrailMat = new THREE.MeshBasicMaterial({
    color: 0xff7b47,
    transparent: true,
    opacity: 0.55,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const eliteBoltMat = new THREE.MeshBasicMaterial({ color: 0xd93bff });
  const eliteTrailMat = new THREE.MeshBasicMaterial({
    color: 0xa64dff,
    transparent: true,
    opacity: 0.62,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const boltGeo = new THREE.SphereGeometry(0.14, 8, 8);
  const trailGeo = new THREE.CylinderGeometry(0.03, 0.11, 1.35, 6);
  trailGeo.rotateX(Math.PI / 2);
  const particleGeo = new THREE.BoxGeometry(0.1, 0.1, 0.1);

  const tmpVecA = new THREE.Vector3();
  const tmpVecB = new THREE.Vector3();
  const tmpMuzzle = new THREE.Vector3();

  function spawnParticles(pos, colorHex, count = 10, speedScale = 6.5) {
    for (let i = 0; i < count; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(particleGeo, mat);
      mesh.position.copy(pos);
      const scale = 0.7 + Math.random() * 1.1;
      mesh.scale.setScalar(scale);
      fxRoot.add(mesh);

      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;
      const speed = (0.35 + Math.random() * 0.85) * speedScale;
      particles.push({
        mesh,
        mat,
        vel: new THREE.Vector3(
          Math.sin(phi) * Math.cos(theta) * speed,
          Math.abs(Math.cos(phi)) * speed * 0.8 + 1.4,
          Math.sin(phi) * Math.sin(theta) * speed
        ),
        life: 0,
        maxLife: 0.28 + Math.random() * 0.28,
      });
    }
  }

  function spawnShieldBreakBurst(pos) {
    spawnParticles(pos, 0x00e5ff, 20, 8.8);
    // Expanding energy ring
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x00e5ff,
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.4, 0.75, 24), ringMat);
    ring.position.copy(pos);
    ring.rotation.x = Math.PI / 2;
    fxRoot.add(ring);
    particles.push({
      mesh: ring,
      mat: ringMat,
      vel: new THREE.Vector3(0, 0.3, 0),
      life: 0,
      maxLife: 0.42,
      expandRate: 7.5,
    });
  }

  let activeZoneId = 'valley';

  function syncHitTargets() {
    const activeMeshes = [];
    for (const enemy of enemies) {
      if (enemy.alive && enemy.zone === activeZoneId) {
        activeMeshes.push(...enemy.rig.hitMeshes);
      }
    }
    weapon.setEnemyHitTargets(activeMeshes);
  }

  function createEnemyInstance(cfg, index) {
    const stats = ENEMY_TYPE_STATS[cfg.type] || ENEMY_TYPE_STATS.grunt;
    const rig =
      cfg.type === 'elite'
        ? buildEliteMesh(cfg.id)
        : cfg.type === 'grunt'
          ? buildGruntMesh(cfg.id)
          : buildSpecialEnemyMesh(cfg.id, cfg.type);
    const zone = cfg.zone || 'valley';
    const spawnY = zone === 'valley' ? getWalkableHeight(cfg.x, cfg.z) : 0;
    rig.root.position.set(cfg.x, spawnY + (stats.hoverHeight || 0), cfg.z);
    rig.root.visible = zone === activeZoneId;
    enemiesRoot.add(rig.root);

    return {
      id: cfg.id,
      type: cfg.type,
      zone,
      stats,
      spawn: new THREE.Vector3(cfg.x, spawnY, cfg.z),
      patrolRadius: cfg.patrolRadius || 7,
      maxHealth: stats.health,
      health: stats.health,
      maxShield: stats.shield,
      shield: stats.shield,
      alive: true,
      state: 'PATROL',
      alerted: false,
      rig,
      pos: rig.root.position,
      yaw: (index * Math.PI) / 2,
      patrolAngle: index * 1.6,
      patrolPause: 0,
      strafeDir: index % 2 === 0 ? 1 : -1,
      strafeTimer: 1.5 + Math.random(),
      coverPos: null,
      coverTimer: 0,
      coverCooldown: 0,
      fireCooldown: 0.8 + Math.random() * 0.6,
      burstRemaining: 0,
      burstDelay: 0,
      hitFlashTimer: 0,
      shieldHitFlash: 0,
      empStunTimer: 0,
      burnTimer: 0,
      burnTickAccum: 0,
      blinkCooldown: 0,
      decloakTimer: 0,
      collapseProgress: 0,
      walkPhase: Math.random() * Math.PI * 2,
      moveSpeed: stats.speed,
      preferredDist: stats.prefDist,
      damagePerBolt: stats.dmg,
      boltSpeed: stats.boltSpd,
      animSpeed: 0,
    };
  }

  const enemies = ENEMY_SPAWNS.map((cfg, idx) => createEnemyInstance(cfg, idx));
  const enemyById = new Map(enemies.map((e) => [e.id, e]));
  syncHitTargets();

  function setActiveZone(zoneId) {
    activeZoneId = zoneId || 'valley';
    for (const bolt of bolts) fxRoot.remove(bolt.mesh);
    bolts.length = 0;

    for (const enemy of enemies) {
      const inZone = enemy.zone === activeZoneId;
      enemy.rig.root.visible = inZone;
      if (inZone && enemy.alive) {
        const gy = getWalkableHeight(enemy.pos.x, enemy.pos.z, 20);
        enemy.pos.y = gy + (enemy.stats.hoverHeight || 0);
      }
    }
    syncHitTargets();
  }

  function pickCoverPoint(enemy, playerPos) {
    let bestPoint = null;
    let bestScore = Infinity;

    for (const cov of COVER_POSITIONS) {
      const distToEnemy = Math.hypot(cov.x - enemy.pos.x, cov.z - enemy.pos.z);
      const toCovX = cov.x - playerPos.x;
      const toCovZ = cov.z - playerPos.z;
      const len = Math.hypot(toCovX, toCovZ) || 1;
      // Stand 1.5m on the side opposite the player
      const candidateX = cov.x + (toCovX / len) * 1.55;
      const candidateZ = cov.z + (toCovZ / len) * 1.55;
      const score = distToEnemy;
      if (score < bestScore) {
        bestScore = score;
        bestPoint = new THREE.Vector3(
          candidateX,
          getWalkableHeight(candidateX, candidateZ),
          candidateZ
        );
      }
    }
    return bestPoint;
  }

  function firePlasmaBolt(enemy, targetPos) {
    enemy.rig.muzzleNode.getWorldPosition(tmpMuzzle);
    const dir = new THREE.Vector3().subVectors(targetPos, tmpMuzzle);
    const dist = dir.length();
    if (dist < 0.1) return;
    dir.normalize();

    // Slight realistic spread so player can dodge bolts with strafing/cover
    const spread = enemy.type === 'elite' ? 0.032 : 0.048;
    dir.x += (Math.random() - 0.5) * spread;
    dir.y += (Math.random() - 0.5) * spread * 0.6;
    dir.z += (Math.random() - 0.5) * spread;
    dir.normalize();

    const spreadCount = enemy.stats.spreadCount || 1;
    const baseColor = enemy.stats.boltColor || 0xff4526;
    enemy.decloakTimer = 1.4;

    for (let sIdx = 0; sIdx < spreadCount; sIdx++) {
      const boltDir = dir.clone();
      const spread = enemy.type === 'elite' ? 0.032 : 0.048;
      const fanYaw = spreadCount > 1 ? (sIdx - (spreadCount - 1) * 0.5) * 0.12 : 0;
      boltDir.applyAxisAngle(new THREE.Vector3(0, 1, 0), fanYaw);
      boltDir.x += (Math.random() - 0.5) * spread;
      boltDir.y += (Math.random() - 0.5) * spread * 0.6;
      boltDir.z += (Math.random() - 0.5) * spread;
      boltDir.normalize();

      const boltGroup = new THREE.Group();
      boltGroup.position.copy(tmpMuzzle);

      const bMat = new THREE.MeshBasicMaterial({ color: baseColor });
      const tMat = new THREE.MeshBasicMaterial({
        color: baseColor,
        transparent: true,
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const core = new THREE.Mesh(boltGeo, bMat);
      if (enemy.stats.splashRadius) core.scale.setScalar(1.65);
      const trail = new THREE.Mesh(trailGeo, tMat);
      trail.position.z = -0.65;
      boltGroup.add(core, trail);

      boltGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), boltDir);
      fxRoot.add(boltGroup);

      bolts.push({
        mesh: boltGroup,
        pos: boltGroup.position,
        vel: boltDir.multiplyScalar(enemy.boltSpeed),
        damage: enemy.damagePerBolt,
        colorHex: baseColor,
        cryoSlow: Boolean(enemy.stats.cryoSlow),
        splashRadius: enemy.stats.splashRadius || 0,
        homingBolt: Boolean(enemy.stats.homingBolt),
        life: 0,
        maxLife: 2.8,
      });
    }

    sfx.playPlasmaShot();
  }

  function applyDamage(enemyId, amount, hitPoint, options = {}) {
    const enemy = enemyById.get(enemyId);
    if (!enemy || !enemy.alive || amount <= 0) {
      return { hit: false, killed: false, shieldStripped: false };
    }

    enemy.alerted = true;
    enemy.hitFlashTimer = 0.1;
    enemy.decloakTimer = 2.0;

    let remaining = amount;
    let shieldBroke = false;
    let shieldStripped = false;

    if (options.stripShields) {
      // Overcharged Plasma Pistol bolt instantly strips all enemy shields + EMP stun
      if (enemy.shield > 0) {
        enemy.shield = 0;
        shieldBroke = true;
        shieldStripped = true;
        if (enemy.rig.shieldShell) {
          enemy.rig.shieldShell.visible = false;
        }
        tmpVecA.copy(enemy.pos).add(new THREE.Vector3(0, 1.3, 0));
        spawnShieldBreakBurst(tmpVecA);
      }
      enemy.empStunTimer = 1.0;
      if (hitPoint) {
        spawnParticles(hitPoint, 0x22ffbb, 12, 7.2);
      }
      // Also apply base hull damage directly
      remaining = amount;
    } else if (enemy.shield > 0) {
      const absorbed = Math.min(enemy.shield, remaining);
      enemy.shield -= absorbed;
      remaining -= absorbed;
      enemy.shieldHitFlash = 0.22;

      if (hitPoint) {
        spawnParticles(hitPoint, 0x00e5ff, 8, 5.5);
      }

      if (enemy.shield <= 0) {
        enemy.shield = 0;
        shieldBroke = true;
        if (enemy.rig.shieldShell) {
          enemy.rig.shieldShell.visible = false;
        }
        tmpVecA.copy(enemy.pos).add(new THREE.Vector3(0, 1.25, 0));
        spawnShieldBreakBurst(tmpVecA);
      }
    } else if (hitPoint) {
      spawnParticles(hitPoint, 0xffaa33, 6, 4.8);
    }

    if (remaining > 0) {
      enemy.health = Math.max(0, enemy.health - remaining);
    }

    if (options.ignite && enemy.alive && !enemy.stats.fireImmune) {
      enemy.burnTimer = 3.2;
      if (hitPoint) {
        spawnParticles(hitPoint, 0xff6a00, 12, 6.8);
      }
    }

    // Void Wraith teleport blink when taking damage
    if (enemy.alive && enemy.stats.blinks && enemy.blinkCooldown <= 0) {
      enemy.blinkCooldown = 4.2;
      spawnParticles(enemy.pos.clone().add(new THREE.Vector3(0, 1.1, 0)), 0xc05cff, 16, 7.5);
      const bAngle = Math.random() * Math.PI * 2;
      const bDist = 9 + Math.random() * 4;
      const bx = enemy.pos.x + Math.cos(bAngle) * bDist;
      const bz = enemy.pos.z + Math.sin(bAngle) * bDist;
      const by = getWalkableHeight(bx, bz, 20);
      if (by > -15) {
        enemy.pos.set(bx, by, bz);
        resolveEnemyCollisions(enemy.pos, 0.7, colliders);
        spawnParticles(enemy.pos.clone().add(new THREE.Vector3(0, 1.1, 0)), 0xc05cff, 16, 7.5);
        sfx.playVoidBlink();
      }
    }

    // Trigger SEEK_COVER when shield breaks or health drops below 45%
    if (
      enemy.alive &&
      enemy.health > 0 &&
      (shieldBroke || enemy.health < enemy.maxHealth * 0.45) &&
      enemy.coverCooldown <= 0 &&
      enemy.state !== 'SEEK_COVER'
    ) {
      enemy.state = 'SEEK_COVER';
      enemy.coverPos = null;
      enemy.coverTimer = 0;
      enemy.coverCooldown = 7.5;
    }

    if (enemy.health <= 0) {
      enemy.health = 0;
      enemy.alive = false;
      enemy.state = 'DEFEATED';
      enemy.collapseProgress = 0;
      if (enemy.rig.shieldShell) {
        enemy.rig.shieldShell.visible = false;
      }
      enemy.rig.visorMat.emissiveIntensity = 0.05;
      tmpVecA.copy(enemy.pos).add(new THREE.Vector3(0, 1.0, 0));
      spawnParticles(tmpVecA, enemy.type === 'elite' ? 0xd93bff : 0xff5522, 14, 6.2);
      syncHitTargets();
      return { hit: true, killed: true, shieldStripped };
    }

    return { hit: true, killed: false, shieldStripped };
  }

  function updateEnemyAI(enemy, dt, elapsed, playerPos, playerAimPos, playerDead) {
    if (!enemy.alive) {
      if (enemy.collapseProgress < 1) {
        enemy.collapseProgress = Math.min(1, enemy.collapseProgress + dt * 2.1);
        const ease = 1 - Math.pow(1 - enemy.collapseProgress, 2);
        enemy.rig.bodyPivot.rotation.x = ease * (Math.PI * 0.46);
        enemy.rig.bodyPivot.position.y = -ease * 0.25;
      }
      return;
    }

    // Hit flash, EMP stun & fire burn DoT decay
    if (enemy.burnTimer > 0) {
      enemy.burnTimer = Math.max(0, enemy.burnTimer - dt);
      enemy.burnTickAccum += dt;
      if (enemy.burnTickAccum >= 0.14) {
        enemy.burnTickAccum = 0;
        const burnPos = enemy.pos.clone().add(new THREE.Vector3(0, 1.05, 0));
        spawnParticles(burnPos, Math.random() > 0.4 ? 0xff5a00 : 0xffcc22, 3, 4.0);
      }
      // 12 DPS fire burn damage
      enemy.health = Math.max(0, enemy.health - 12 * dt);
      if (enemy.health <= 0) {
        applyDamage(enemy.id, 1, enemy.pos.clone().add(new THREE.Vector3(0, 1.0, 0)));
        return;
      }
    }

    if (enemy.empStunTimer > 0) {
      enemy.empStunTimer = Math.max(0, enemy.empStunTimer - dt);
      const pulse = 0.35 + 0.35 * Math.sin(elapsed * 32);
      enemy.rig.armorMaterials.forEach((m) => m.emissive.setRGB(0, pulse, pulse * 0.85));
    } else if (enemy.burnTimer > 0) {
      const firePulse = 0.35 + 0.25 * Math.sin(elapsed * 22);
      enemy.rig.armorMaterials.forEach((m) => m.emissive.setRGB(firePulse, firePulse * 0.35, 0));
    } else if (enemy.hitFlashTimer > 0) {
      enemy.hitFlashTimer = Math.max(0, enemy.hitFlashTimer - dt);
      const flash = enemy.hitFlashTimer > 0 ? 0.55 : 0;
      enemy.rig.armorMaterials.forEach((m) => m.emissive.setRGB(flash, flash * 0.75, flash * 0.4));
    }

    // Shield visual pulse
    if (enemy.rig.shieldShell && enemy.shield > 0) {
      enemy.rig.shieldShell.visible = true;
      enemy.shieldHitFlash = Math.max(0, enemy.shieldHitFlash - dt);
      const baseOpacity = 0.16 + 0.08 * Math.sin(elapsed * 4.2 + enemy.walkPhase);
      const ratio = enemy.shield / enemy.maxShield;
      enemy.rig.shieldMat.opacity = Math.min(0.85, baseOpacity * (0.5 + 0.5 * ratio) + enemy.shieldHitFlash * 2.2);
    }

    if (enemy.coverCooldown > 0) enemy.coverCooldown = Math.max(0, enemy.coverCooldown - dt);

    const dxP = playerPos.x - enemy.pos.x;
    const dzP = playerPos.z - enemy.pos.z;
    const distToPlayer = Math.hypot(dxP, dzP);

    // State transitions
    if (playerDead) {
      enemy.state = 'PATROL';
      enemy.alerted = false;
    } else if (enemy.state === 'PATROL') {
      if (distToPlayer <= ENGAGE_RANGE || enemy.alerted) {
        enemy.state = 'ENGAGE';
      }
    } else if (enemy.state === 'SEEK_COVER') {
      if (!enemy.coverPos) {
        enemy.coverPos = pickCoverPoint(enemy, playerPos);
      }
    } else if (enemy.state === 'ENGAGE') {
      if (distToPlayer <= enemy.preferredDist + 3.5) {
        enemy.state = 'STRAFE_ATTACK';
        enemy.strafeTimer = 1.8 + Math.random() * 1.4;
      } else if (distToPlayer > ENGAGE_RANGE + 14 && !enemy.alerted) {
        enemy.state = 'PATROL';
      }
    } else if (enemy.state === 'STRAFE_ATTACK') {
      if (distToPlayer > enemy.preferredDist + 9) {
        enemy.state = 'ENGAGE';
      }
    }

    let desiredMoveX = 0;
    let desiredMoveZ = 0;
    let targetYaw = enemy.yaw;
    let speedFactor = 0;
    let canFire = false;

    if (enemy.state === 'PATROL') {
      enemy.patrolAngle += dt * 0.48;
      const wpX = enemy.spawn.x + Math.cos(enemy.patrolAngle) * enemy.patrolRadius;
      const wpZ = enemy.spawn.z + Math.sin(enemy.patrolAngle) * enemy.patrolRadius;
      const wx = wpX - enemy.pos.x;
      const wz = wpZ - enemy.pos.z;
      const wDist = Math.hypot(wx, wz);
      if (wDist > 0.4) {
        desiredMoveX = wx / wDist;
        desiredMoveZ = wz / wDist;
        speedFactor = 0.55;
        targetYaw = Math.atan2(desiredMoveX, desiredMoveZ);
      }
    } else if (enemy.state === 'ENGAGE') {
      targetYaw = Math.atan2(dxP, dzP);
      if (distToPlayer > enemy.preferredDist) {
        desiredMoveX = dxP / (distToPlayer || 1);
        desiredMoveZ = dzP / (distToPlayer || 1);
        speedFactor = 0.95;
      }
      canFire = distToPlayer <= ENGAGE_RANGE + 4;
    } else if (enemy.state === 'SEEK_COVER') {
      if (enemy.coverPos) {
        const cx = enemy.coverPos.x - enemy.pos.x;
        const cz = enemy.coverPos.z - enemy.pos.z;
        const cDist = Math.hypot(cx, cz);
        if (cDist > 1.0) {
          desiredMoveX = cx / cDist;
          desiredMoveZ = cz / cDist;
          speedFactor = 1.15;
          targetYaw = Math.atan2(desiredMoveX, desiredMoveZ);
        } else {
          // Hold behind cover briefly, then re-enter STRAFE_ATTACK
          targetYaw = Math.atan2(dxP, dzP);
          enemy.coverTimer += dt;
          if (enemy.coverTimer > 2.0) {
            enemy.state = 'STRAFE_ATTACK';
            enemy.strafeTimer = 2.0;
          }
        }
      } else {
        enemy.state = 'STRAFE_ATTACK';
      }
    } else if (enemy.state === 'STRAFE_ATTACK') {
      targetYaw = Math.atan2(dxP, dzP);
      enemy.strafeTimer -= dt;
      if (enemy.strafeTimer <= 0) {
        enemy.strafeDir *= -1;
        enemy.strafeTimer = 1.5 + Math.random() * 1.6;
      }
      const inv = 1 / (distToPlayer || 1);
      const fwdX = dxP * inv;
      const fwdZ = dzP * inv;
      const perpX = -fwdZ * enemy.strafeDir;
      const perpZ = fwdX * enemy.strafeDir;

      // Maintain comfortable combat distance while strafing
      let radial = 0;
      if (distToPlayer < 8.5) radial = -0.65;
      else if (distToPlayer > enemy.preferredDist + 2) radial = 0.5;

      desiredMoveX = perpX + fwdX * radial;
      desiredMoveZ = perpZ + fwdZ * radial;
      const mLen = Math.hypot(desiredMoveX, desiredMoveZ) || 1;
      desiredMoveX /= mLen;
      desiredMoveZ /= mLen;
      speedFactor = 0.85;
      canFire = distToPlayer <= ENGAGE_RANGE + 6;
    }

    // Smooth yaw turn
    let angleDiff = targetYaw - enemy.yaw;
    while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
    while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;
    enemy.yaw += angleDiff * Math.min(1, dt * 8.5);
    enemy.rig.root.rotation.y = enemy.yaw;

    // Apply movement & collider resolution (stalled if EMP-stunned)
    const speed = enemy.empStunTimer > 0 ? 0 : enemy.moveSpeed * speedFactor;
    if (speed > 0.05) {
      enemy.pos.x += desiredMoveX * speed * dt;
      enemy.pos.z += desiredMoveZ * speed * dt;
      resolveEnemyCollisions(enemy.pos, enemy.type === 'elite' ? 0.65 : 0.55, colliders);
    }

    // Clamp to playable valley radius
    const radialDist = Math.hypot(enemy.pos.x, enemy.pos.z);
    const maxR = WORLD_RADIUS - 4;
    if (radialDist > maxR) {
      enemy.pos.x = (enemy.pos.x / radialDist) * maxR;
      enemy.pos.z = (enemy.pos.z / radialDist) * maxR;
    }
    enemy.pos.y = getWalkableHeight(enemy.pos.x, enemy.pos.z, enemy.pos.y + 0.8) + (enemy.stats.hoverHeight || 0);
    if (enemy.blinkCooldown > 0) enemy.blinkCooldown = Math.max(0, enemy.blinkCooldown - dt);
    if (enemy.decloakTimer > 0) enemy.decloakTimer = Math.max(0, enemy.decloakTimer - dt);

    // Frost Stalker cloaking opacity
    if (enemy.stats.cloaking) {
      const targetOp = enemy.decloakTimer > 0 || enemy.empStunTimer > 0 ? 1.0 : 0.22;
      enemy.rig.armorMaterials.forEach((m) => {
        m.opacity = THREE.MathUtils.lerp(m.opacity, targetOp, Math.min(1, dt * 8));
      });
    }

    // Articulated limb walk/strafe & aim animation
    enemy.animSpeed += ((speed > 0.2 ? speed : 0) - enemy.animSpeed) * Math.min(1, dt * 10);
    if (enemy.animSpeed > 0.15) {
      enemy.walkPhase += dt * enemy.animSpeed * 1.9;
      const swing = Math.sin(enemy.walkPhase) * 0.55;
      enemy.rig.leftLegPivot.rotation.x = swing;
      enemy.rig.rightLegPivot.rotation.x = -swing;
      enemy.rig.leftArmPivot.rotation.x = -swing * 0.45;
      enemy.rig.bodyPivot.position.y = Math.abs(Math.cos(enemy.walkPhase)) * 0.045;
    } else {
      enemy.rig.leftLegPivot.rotation.x *= 0.85;
      enemy.rig.rightLegPivot.rotation.x *= 0.85;
      enemy.rig.leftArmPivot.rotation.x *= 0.85;
      enemy.rig.bodyPivot.position.y = Math.sin(elapsed * 2.5 + enemy.walkPhase) * 0.015;
    }

    // Raise weapon arm when engaging
    const aimRaise = canFire ? -0.32 : 0.05;
    enemy.rig.rightArmPivot.rotation.x +=
      (aimRaise - enemy.rig.rightArmPivot.rotation.x) * Math.min(1, dt * 8);

    // Firing plasma bursts (suppressed while EMP stunned)
    if (canFire && !playerDead && enemy.empStunTimer <= 0) {
      if (enemy.burstRemaining > 0) {
        enemy.burstDelay -= dt;
        if (enemy.burstDelay <= 0) {
          firePlasmaBolt(enemy, playerAimPos);
          enemy.burstRemaining -= 1;
          enemy.burstDelay = enemy.type === 'elite' ? 0.13 : 0.2;
        }
      } else {
        enemy.fireCooldown -= dt;
        if (enemy.fireCooldown <= 0) {
          enemy.burstRemaining = enemy.type === 'elite' ? 3 : 2;
          enemy.burstDelay = 0;
          enemy.fireCooldown = enemy.type === 'elite' ? 1.55 + Math.random() * 0.55 : 1.95 + Math.random() * 0.7;
        }
      }
    } else {
      enemy.burstRemaining = 0;
    }
  }

  function updateBolts(dt, playerPos, playerDead) {
    for (let i = bolts.length - 1; i >= 0; i--) {
      const bolt = bolts[i];
      bolt.life += dt;
      if (bolt.homingBolt && !playerDead && playerPos) {
        const targetPt = new THREE.Vector3(playerPos.x, playerPos.y + 1.2, playerPos.z);
        const desired = targetPt.sub(bolt.pos).normalize();
        const spd = bolt.vel.length();
        bolt.vel.normalize().lerp(desired, Math.min(1, dt * 1.4)).normalize().multiplyScalar(spd);
      }
      bolt.vel.y -= BOLT_GRAVITY * dt;
      bolt.pos.addScaledVector(bolt.vel, dt);

      let remove = bolt.life >= bolt.maxLife;

      if (!remove && !playerDead && playerPos) {
        const hitDist = distPointToVerticalSegment(
          bolt.pos,
          playerPos.x,
          playerPos.y + 0.15,
          playerPos.y + 1.75,
          playerPos.z
        );
        if (hitDist <= 0.62) {
          spawnParticles(bolt.pos, bolt.colorHex, 9, 5.2);
          onPlayerHit?.(bolt.damage, { cryoSlow: bolt.cryoSlow });
          remove = true;
        }
      }

      if (!remove && pointHitsCollider(bolt.pos, colliders, 0.14)) {
        spawnParticles(bolt.pos, bolt.colorHex, 7, 4.4);
        remove = true;
      }

      if (!remove) {
        const floorY = getWalkableHeight(bolt.pos.x, bolt.pos.z, bolt.pos.y + 0.6);
        if (bolt.pos.y <= floorY + 0.08) {
          spawnParticles(bolt.pos, bolt.colorHex, 7, 4.2);
          if (bolt.splashRadius > 0 && !playerDead && playerPos) {
            const dSplash = bolt.pos.distanceTo(new THREE.Vector3(playerPos.x, playerPos.y + 0.9, playerPos.z));
            if (dSplash <= bolt.splashRadius) {
              onPlayerHit?.(Math.round(bolt.damage * (1 - dSplash / (bolt.splashRadius * 1.4))));
            }
          }
          remove = true;
        }
      }

      if (remove) {
        fxRoot.remove(bolt.mesh);
        bolts.splice(i, 1);
      }
    }
  }

  function updateParticles(dt) {
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life += dt;
      const t = p.life / p.maxLife;
      if (t >= 1) {
        fxRoot.remove(p.mesh);
        p.mat.dispose();
        particles.splice(i, 1);
        continue;
      }

      if (p.expandRate) {
        const s = 1 + p.life * p.expandRate;
        p.mesh.scale.set(s, s, 1);
      } else {
        p.vel.y -= 14 * dt;
        p.mesh.position.addScaledVector(p.vel, dt);
        p.mesh.rotation.x += dt * 7;
        p.mesh.rotation.y += dt * 5;
      }
      p.mat.opacity = 1 - t;
    }
  }

  function update(dt, elapsed, playerPos, playerAimPos, playerDead) {
    const vehicle = engine.vehicle;
    const vehicleRamming = Boolean(activeZoneId === 'valley' && vehicle?.isOccupied?.() && vehicle.getSpeed() > 8.5);
    const vehPos = vehicleRamming ? vehicle.getPosition() : null;

    for (const enemy of enemies) {
      if (enemy.zone !== activeZoneId) continue;
      if (vehicleRamming && enemy.alive && vehPos) {
        const distVeh = Math.hypot(enemy.pos.x - vehPos.x, enemy.pos.z - vehPos.z);
        if (distVeh < 2.45 && Math.abs(enemy.pos.y - vehPos.y) < 2.5) {
          const kx = (enemy.pos.x - vehPos.x) / (distVeh || 1);
          const kz = (enemy.pos.z - vehPos.z) / (distVeh || 1);
          enemy.pos.x += kx * 2.2;
          enemy.pos.z += kz * 2.2;
          applyDamage(enemy.id, 85, enemy.pos.clone().add(new THREE.Vector3(0, 1, 0)));
          sfx.playHitmarker(!enemy.alive);
        }
      }
      updateEnemyAI(enemy, dt, elapsed, playerPos, playerAimPos, playerDead);
    }
    updateBolts(dt, playerPos, playerDead);
    updateParticles(dt);
  }

  function getAliveTargetCenters() {
    const out = [];
    for (const e of enemies) {
      if (!e.alive || e.zone !== activeZoneId) continue;
      out.push({
        id: e.id,
        position: new THREE.Vector3(
          e.pos.x,
          e.pos.y + (e.type === 'cryo_drone' ? 0.2 : e.type === 'elite' || e.type === 'warden' ? 1.35 : 0.95),
          e.pos.z
        ),
        hasShield: e.shield > 0,
      });
    }
    return out;
  }

  function applyBlastDamage(origin, maxDamage = 130, radius = 7.5) {
    let anyHit = false;
    let anyKill = false;
    for (const enemy of enemies) {
      if (!enemy.alive || enemy.zone !== activeZoneId) continue;
      const center = enemy.pos.clone().add(new THREE.Vector3(0, 1.0, 0));
      const dist = center.distanceTo(origin);
      if (dist > radius) continue;

      const falloff = Math.max(0.25, 1 - dist / radius);
      const dmg = Math.round(maxDamage * falloff);
      const kx = center.x - origin.x;
      const kz = center.z - origin.z;
      const kLen = Math.hypot(kx, kz) || 1;
      enemy.pos.x += (kx / kLen) * falloff * 1.4;
      enemy.pos.z += (kz / kLen) * falloff * 1.4;
      resolveEnemyCollisions(enemy.pos, enemy.type === 'elite' ? 0.65 : 0.55, colliders);

      const res = applyDamage(enemy.id, dmg, center, { stripShields: true });
      if (res.hit) anyHit = true;
      if (res.killed) anyKill = true;
    }
    return { hit: anyHit, killed: anyKill };
  }

  function resetAll() {
    for (const bolt of bolts) fxRoot.remove(bolt.mesh);
    bolts.length = 0;

    for (const p of particles) {
      fxRoot.remove(p.mesh);
      p.mat.dispose();
    }
    particles.length = 0;

    enemies.forEach((enemy, idx) => {
      const isElite = enemy.type === 'elite';
      enemy.health = enemy.maxHealth;
      enemy.shield = enemy.maxShield;
      enemy.alive = true;
      enemy.state = 'PATROL';
      enemy.alerted = false;
      enemy.coverPos = null;
      enemy.coverTimer = 0;
      enemy.coverCooldown = 0;
      enemy.fireCooldown = 0.8 + Math.random() * 0.5;
      enemy.burstRemaining = 0;
      enemy.hitFlashTimer = 0;
      enemy.shieldHitFlash = 0;
      enemy.empStunTimer = 0;
      enemy.burnTimer = 0;
      enemy.burnTickAccum = 0;
      enemy.collapseProgress = 0;
      enemy.yaw = (idx * Math.PI) / 2;
      enemy.pos.copy(enemy.spawn);
      enemy.rig.root.rotation.y = enemy.yaw;
      enemy.rig.bodyPivot.rotation.set(0, 0, 0);
      enemy.rig.bodyPivot.position.set(0, 0, 0);
      enemy.rig.visorMat.emissiveIntensity = isElite ? 1.4 : 1.5;
      enemy.rig.armorMaterials.forEach((m) => m.emissive.setRGB(0, 0, 0));
      if (enemy.rig.shieldShell) {
        enemy.rig.shieldShell.visible = true;
      }
    });

    syncHitTargets();
  }

  function getZoneEnemyCounts(zoneId = activeZoneId) {
    const list = enemies.filter((e) => e.zone === zoneId);
    return {
      total: list.length,
      alive: list.filter((e) => e.alive).length,
    };
  }

  function getState() {
    const zoneList = enemies.filter((e) => e.zone === activeZoneId);
    return {
      activeZone: activeZoneId,
      total: zoneList.length,
      alive: zoneList.filter((e) => e.alive).length,
      totalAllZones: enemies.length,
      aliveAllZones: enemies.filter((e) => e.alive).length,
      list: enemies.map((e) => ({
        id: e.id,
        type: e.type,
        zone: e.zone,
        health: Math.round(e.health),
        shield: Math.round(e.shield),
        state: e.state,
        alive: e.alive,
        x: Number(e.pos.x.toFixed(2)),
        y: Number(e.pos.y.toFixed(2)),
        z: Number(e.pos.z.toFixed(2)),
      })),
    };
  }

  return {
    applyDamage,
    applyBlastDamage,
    getAliveTargetCenters,
    setActiveZone,
    getZoneEnemyCounts,
    update,
    resetAll,
    getState,
  };
}
