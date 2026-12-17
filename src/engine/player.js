import * as THREE from 'three';
import { PLAYER_SPAWN, WORLD_RADIUS } from '../config.js';

const WALK_SPEED = 7.5;
const SPRINT_SPEED = 12.5;
const JUMP_VELOCITY = 9.5;
const GRAVITY = -24.0;
const PLAYER_RADIUS = 0.46;
const PLAYER_HEIGHT = 1.9;

/**
 * Create the articulated 3rd-person Spartan super-soldier, procedural animations,
 * and movement/collision controller.
 */
export function createPlayer(
  scene,
  textures,
  colliders,
  getWalkableHeight,
  { getGravity = () => GRAVITY, getWorldRadius = () => WORLD_RADIUS } = {}
) {
  const group = new THREE.Group();
  group.name = 'spartan-player';
  scene.add(group);

  // Materials
  const undersuitMat = new THREE.MeshStandardMaterial({
    color: 0x1b2228,
    roughness: 0.72,
    metalness: 0.25,
  });

  const armorMat = new THREE.MeshStandardMaterial({
    map: textures.armorColor || null,
    color: 0x627350,
    metalness: 0.45,
    roughness: 0.48,
  });

  const armorAccentMat = new THREE.MeshStandardMaterial({
    map: textures.armorColor || null,
    color: 0x455238,
    metalness: 0.5,
    roughness: 0.44,
  });

  const visorMat = new THREE.MeshStandardMaterial({
    color: 0xffb300,
    metalness: 0.92,
    roughness: 0.12,
    emissive: 0x663800,
    emissiveIntensity: 0.45,
  });

  const cyanTechMat = new THREE.MeshStandardMaterial({
    color: 0x00e5ff,
    emissive: 0x00e5ff,
    emissiveIntensity: 1.4,
    roughness: 0.2,
  });

  const rifleBodyMat = new THREE.MeshStandardMaterial({
    color: 0x252c33,
    metalness: 0.68,
    roughness: 0.34,
  });

  const rifleTrimMat = new THREE.MeshStandardMaterial({
    color: 0x3b454e,
    metalness: 0.55,
    roughness: 0.42,
  });

  function makePart(geo, mat, castShadow = true) {
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = castShadow;
    mesh.receiveShadow = true;
    return mesh;
  }

  // Root body pivot (used for death collapse / breathing)
  const bodyRoot = new THREE.Group();
  group.add(bodyRoot);

  // Pelvis / waist
  const pelvisPivot = new THREE.Group();
  pelvisPivot.position.set(0, 0.96, 0);
  bodyRoot.add(pelvisPivot);

  const pelvisMesh = makePart(new THREE.BoxGeometry(0.42, 0.18, 0.28), undersuitMat);
  pelvisPivot.add(pelvisMesh);
  const beltArmor = makePart(new THREE.BoxGeometry(0.46, 0.12, 0.31), armorAccentMat);
  beltArmor.position.y = 0.04;
  pelvisPivot.add(beltArmor);

  // Upper Torso Pivot (pitches with camera aim & breathes)
  const upperBodyPivot = new THREE.Group();
  upperBodyPivot.position.set(0, 0.1, 0);
  pelvisPivot.add(upperBodyPivot);

  // Segmented Abdomen & Chest Armor
  const abdomen = makePart(new THREE.BoxGeometry(0.38, 0.24, 0.26), undersuitMat);
  abdomen.position.y = 0.14;
  upperBodyPivot.add(abdomen);

  const abPlate = makePart(new THREE.BoxGeometry(0.4, 0.18, 0.28), armorAccentMat);
  abPlate.position.set(0, 0.15, -0.01);
  upperBodyPivot.add(abPlate);

  const chestCore = makePart(new THREE.BoxGeometry(0.52, 0.34, 0.34), armorMat);
  chestCore.position.set(0, 0.4, 0);
  upperBodyPivot.add(chestCore);

  // Angled chest sternum & collar armor
  const chestPlateFront = makePart(new THREE.BoxGeometry(0.46, 0.24, 0.12), armorMat);
  chestPlateFront.position.set(0, 0.42, -0.15);
  chestPlateFront.rotation.x = 0.14;
  upperBodyPivot.add(chestPlateFront);

  const chestCollar = makePart(new THREE.BoxGeometry(0.42, 0.1, 0.28), armorAccentMat);
  chestCollar.position.set(0, 0.58, -0.02);
  upperBodyPivot.add(chestCollar);

  // Back Power Pack with 2 cyan thruster/vent strips
  const powerPack = makePart(new THREE.BoxGeometry(0.36, 0.38, 0.18), armorAccentMat);
  powerPack.position.set(0, 0.4, 0.22);
  upperBodyPivot.add(powerPack);

  const packTop = makePart(new THREE.BoxGeometry(0.3, 0.1, 0.14), armorMat);
  packTop.position.set(0, 0.58, 0.2);
  upperBodyPivot.add(packTop);

  for (const side of [-1, 1]) {
    const ventStrip = makePart(new THREE.BoxGeometry(0.05, 0.22, 0.04), cyanTechMat, false);
    ventStrip.position.set(side * 0.1, 0.4, 0.31);
    upperBodyPivot.add(ventStrip);
  }

  // Head & Angular Spartan Helmet
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.65, -0.01);
  upperBodyPivot.add(headPivot);

  const neck = makePart(new THREE.CylinderGeometry(0.09, 0.11, 0.12, 8), undersuitMat);
  neck.position.y = 0.04;
  headPivot.add(neck);

  const helmetBase = makePart(new THREE.BoxGeometry(0.25, 0.26, 0.3), armorMat);
  helmetBase.position.set(0, 0.19, 0);
  headPivot.add(helmetBase);

  const helmetCrown = makePart(new THREE.BoxGeometry(0.2, 0.08, 0.28), armorAccentMat);
  helmetCrown.position.set(0, 0.33, 0.02);
  headPivot.add(helmetCrown);

  // Angled Sun-Visor Brow
  const brow = makePart(new THREE.BoxGeometry(0.27, 0.06, 0.14), armorMat);
  brow.position.set(0, 0.27, -0.11);
  brow.rotation.x = 0.22;
  headPivot.add(brow);

  // Reflective Gold-Amber Visor
  const visor = makePart(new THREE.BoxGeometry(0.22, 0.11, 0.06), visorMat, false);
  visor.position.set(0, 0.2, -0.14);
  visor.rotation.x = -0.08;
  headPivot.add(visor);

  // Chin & jawline guard
  const chinGuard = makePart(new THREE.BoxGeometry(0.21, 0.09, 0.12), armorAccentMat);
  chinGuard.position.set(0, 0.11, -0.12);
  headPivot.add(chinGuard);

  // Articulated Arms
  function buildArm(side) {
    const shoulderPivot = new THREE.Group();
    shoulderPivot.position.set(side * 0.33, 0.5, 0);
    upperBodyPivot.add(shoulderPivot);

    // Broad angled shoulder pauldron
    const pauldron = makePart(new THREE.BoxGeometry(0.21, 0.2, 0.24), armorMat);
    pauldron.position.set(side * 0.04, 0.02, 0);
    pauldron.rotation.z = side * -0.26;
    shoulderPivot.add(pauldron);

    const upperArmJoint = makePart(new THREE.CylinderGeometry(0.068, 0.065, 0.28, 8), undersuitMat);
    upperArmJoint.position.set(side * 0.02, -0.14, 0);
    shoulderPivot.add(upperArmJoint);

    const bicepArmor = makePart(new THREE.BoxGeometry(0.14, 0.2, 0.15), armorAccentMat);
    bicepArmor.position.set(side * 0.02, -0.14, 0);
    shoulderPivot.add(bicepArmor);

    const elbowPivot = new THREE.Group();
    elbowPivot.position.set(side * 0.02, -0.29, 0);
    shoulderPivot.add(elbowPivot);

    const forearmJoint = makePart(new THREE.CylinderGeometry(0.06, 0.052, 0.26, 8), undersuitMat);
    forearmJoint.position.set(0, -0.13, 0);
    elbowPivot.add(forearmJoint);

    const gauntlet = makePart(new THREE.BoxGeometry(0.13, 0.22, 0.14), armorMat);
    gauntlet.position.set(0, -0.13, 0);
    elbowPivot.add(gauntlet);

    const hand = makePart(new THREE.BoxGeometry(0.09, 0.1, 0.11), undersuitMat);
    hand.position.set(0, -0.27, -0.01);
    elbowPivot.add(hand);

    return { shoulderPivot, elbowPivot, hand };
  }

  const leftArm = buildArm(-1);
  const rightArm = buildArm(1);

  // Procedural MA5-Style Bullpup Assault Rifle attached to weapon mount on upperBodyPivot
  const rifleMount = new THREE.Group();
  rifleMount.position.set(0.24, 0.34, -0.28);
  upperBodyPivot.add(rifleMount);

  const rifleGroup = new THREE.Group();
  rifleMount.add(rifleGroup);

  // Main receiver & bullpup stock
  const receiver = makePart(new THREE.BoxGeometry(0.075, 0.13, 0.56), rifleBodyMat);
  receiver.position.set(0, 0, -0.08);
  rifleGroup.add(receiver);

  // Upper sloped shroud
  const shroud = makePart(new THREE.BoxGeometry(0.068, 0.07, 0.44), rifleTrimMat);
  shroud.position.set(0, 0.085, -0.14);
  rifleGroup.add(shroud);

  // Angled ammo-counter cowl
  const cowl = makePart(new THREE.BoxGeometry(0.064, 0.05, 0.15), rifleBodyMat);
  cowl.position.set(0, 0.125, -0.02);
  cowl.rotation.x = 0.28;
  rifleGroup.add(cowl);

  // Cyan ammo counter display strip facing player
  const ammoDisplay = makePart(new THREE.BoxGeometry(0.044, 0.028, 0.015), cyanTechMat, false);
  ammoDisplay.position.set(0, 0.128, 0.05);
  rifleGroup.add(ammoDisplay);

  // Barrel & muzzle brake
  const barrel = makePart(new THREE.CylinderGeometry(0.018, 0.02, 0.24, 8), rifleTrimMat);
  barrel.rotation.x = Math.PI / 2;
  barrel.position.set(0, 0.02, -0.44);
  rifleGroup.add(barrel);

  // Grip & bullpup magazine
  const grip = makePart(new THREE.BoxGeometry(0.05, 0.11, 0.06), rifleBodyMat);
  grip.position.set(0, -0.09, -0.06);
  grip.rotation.x = 0.25;
  rifleGroup.add(grip);

  const bullpupMag = makePart(new THREE.BoxGeometry(0.048, 0.12, 0.08), rifleTrimMat);
  bullpupMag.position.set(0, -0.09, 0.11);
  bullpupMag.rotation.x = -0.16;
  rifleGroup.add(bullpupMag);

  // Muzzle tip node for tracer & flash origin
  const muzzleNode = new THREE.Object3D();
  muzzleNode.position.set(0, 0.022, -0.58);
  rifleGroup.add(muzzleNode);

  // Procedural Type-25 Plasma Pistol (Secondary Weapon mapped to [2])
  const plasmaPistolGroup = new THREE.Group();
  plasmaPistolGroup.visible = false;
  rifleMount.add(plasmaPistolGroup);

  const plasmaVioletMat = new THREE.MeshStandardMaterial({
    color: 0x5c1d7e,
    metalness: 0.72,
    roughness: 0.28,
  });
  const plasmaCrimsonMat = new THREE.MeshStandardMaterial({
    color: 0x8f1a48,
    metalness: 0.65,
    roughness: 0.32,
  });
  const plasmaCoreMat = new THREE.MeshStandardMaterial({
    color: 0x00ffaa,
    emissive: 0x00ffaa,
    emissiveIntensity: 1.8,
    roughness: 0.15,
  });

  // Curved upper & lower Covenant claw housings
  const ppGrip = makePart(new THREE.BoxGeometry(0.052, 0.13, 0.068), plasmaCrimsonMat);
  ppGrip.position.set(0, -0.06, 0.02);
  ppGrip.rotation.x = 0.28;
  plasmaPistolGroup.add(ppGrip);

  const ppUpperClaw = makePart(new THREE.BoxGeometry(0.074, 0.068, 0.34), plasmaVioletMat);
  ppUpperClaw.position.set(0, 0.065, -0.1);
  ppUpperClaw.rotation.x = 0.1;
  plasmaPistolGroup.add(ppUpperClaw);

  const ppLowerClaw = makePart(new THREE.BoxGeometry(0.07, 0.058, 0.3), plasmaVioletMat);
  ppLowerClaw.position.set(0, -0.02, -0.09);
  ppLowerClaw.rotation.x = -0.08;
  plasmaPistolGroup.add(ppLowerClaw);

  const ppCore = makePart(new THREE.BoxGeometry(0.055, 0.045, 0.2), plasmaCoreMat, false);
  ppCore.position.set(0, 0.025, -0.08);
  plasmaPistolGroup.add(ppCore);

  const plasmaMuzzleNode = new THREE.Object3D();
  plasmaMuzzleNode.position.set(0, 0.025, -0.32);
  plasmaPistolGroup.add(plasmaMuzzleNode);

  // Overcharge glow orb pulsing between the claws
  const chargeOrbMat = new THREE.MeshBasicMaterial({
    color: 0x22ffbb,
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const plasmaChargeOrb = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 12), chargeOrbMat);
  plasmaChargeOrb.position.set(0, 0.025, -0.3);
  plasmaChargeOrb.visible = false;
  plasmaPistolGroup.add(plasmaChargeOrb);

  // Procedural Flaming Energy Sword (3rd weapon mapped to [3])
  const flameSwordGroup = new THREE.Group();
  flameSwordGroup.visible = false;
  rifleMount.add(flameSwordGroup);

  const swordHiltMat = new THREE.MeshStandardMaterial({
    color: 0x2a313a,
    metalness: 0.82,
    roughness: 0.25,
  });
  const swordGoldMat = new THREE.MeshStandardMaterial({
    color: 0xffb300,
    metalness: 0.85,
    roughness: 0.2,
    emissive: 0x552200,
    emissiveIntensity: 0.45,
  });
  const bladeCoreMat = new THREE.MeshBasicMaterial({
    color: 0xfff3b0,
  });
  const bladeMoltenMat = new THREE.MeshStandardMaterial({
    color: 0xff5a00,
    emissive: 0xff4800,
    emissiveIntensity: 2.3,
    transparent: true,
    opacity: 0.92,
    roughness: 0.15,
  });

  // Angled sword grip & twin cross-guard
  const swordGrip = makePart(new THREE.CylinderGeometry(0.026, 0.03, 0.26, 8), swordHiltMat);
  swordGrip.rotation.x = Math.PI * 0.42;
  swordGrip.position.set(0, -0.02, 0.04);
  flameSwordGroup.add(swordGrip);

  const swordGuard = makePart(new THREE.BoxGeometry(0.24, 0.075, 0.09), swordGoldMat);
  swordGuard.position.set(0, 0.04, -0.08);
  flameSwordGroup.add(swordGuard);

  // Twin curved molten-fire energy blades extending forward (-Z)
  for (const side of [-1, 1]) {
    const bladeOuter = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.09, 1.18), bladeMoltenMat);
    bladeOuter.position.set(side * 0.07, 0.07, -0.68);
    bladeOuter.rotation.x = -0.06;
    bladeOuter.rotation.y = side * 0.04;
    flameSwordGroup.add(bladeOuter);

    const bladeInner = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.042, 1.14), bladeCoreMat);
    bladeInner.position.set(side * 0.07, 0.07, -0.68);
    bladeInner.rotation.x = -0.06;
    bladeInner.rotation.y = side * 0.04;
    flameSwordGroup.add(bladeInner);

    // Tapered fiery tip
    const tipGeo = new THREE.ConeGeometry(0.048, 0.28, 4);
    tipGeo.rotateX(-Math.PI / 2);
    const tip = new THREE.Mesh(tipGeo, bladeMoltenMat);
    tip.position.set(side * 0.024, 0.105, -1.36);
    flameSwordGroup.add(tip);
  }

  // Animated rising fire tongues along the sword blades
  const swordFlames = [];
  const flameConeGeo = new THREE.ConeGeometry(0.065, 0.26, 6);
  for (let i = 0; i < 14; i++) {
    const isInner = i % 2 === 0;
    const fMat = new THREE.MeshBasicMaterial({
      color: isInner ? 0xffcc22 : 0xff4500,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const fMesh = new THREE.Mesh(flameConeGeo, fMat);
    const side = i % 2 === 0 ? -1 : 1;
    const zPos = -0.18 - (i / 14) * 1.15;
    fMesh.position.set(side * 0.068, 0.14, zPos);
    flameSwordGroup.add(fMesh);
    swordFlames.push({
      mesh: fMesh,
      mat: fMat,
      baseX: side * 0.068,
      baseZ: zPos,
      phase: i * 1.37,
      speed: 8 + (i % 4) * 2.2,
    });
  }

  // Warm orange point light illuminating Spartan & dark alien corridors when sword is active
  const swordLight = new THREE.PointLight(0xff6a00, 0, 9.5);
  swordLight.position.set(0, 0.15, -0.72);
  flameSwordGroup.add(swordLight);

  const swordTipNode = new THREE.Object3D();
  swordTipNode.position.set(0, 0.08, -1.28);
  flameSwordGroup.add(swordTipNode);

  // Articulated Legs
  function buildLeg(side) {
    const hipPivot = new THREE.Group();
    hipPivot.position.set(side * 0.14, -0.04, 0);
    pelvisPivot.add(hipPivot);

    const thighJoint = makePart(new THREE.CylinderGeometry(0.082, 0.072, 0.42, 8), undersuitMat);
    thighJoint.position.set(0, -0.21, 0);
    hipPivot.add(thighJoint);

    const thighArmor = makePart(new THREE.BoxGeometry(0.17, 0.32, 0.19), armorMat);
    thighArmor.position.set(0, -0.2, 0);
    hipPivot.add(thighArmor);

    const kneePivot = new THREE.Group();
    kneePivot.position.set(0, -0.43, 0);
    hipPivot.add(kneePivot);

    const kneeGuard = makePart(new THREE.BoxGeometry(0.15, 0.12, 0.14), armorAccentMat);
    kneeGuard.position.set(0, 0.01, -0.05);
    kneePivot.add(kneeGuard);

    const shinJoint = makePart(new THREE.CylinderGeometry(0.068, 0.058, 0.4, 8), undersuitMat);
    shinJoint.position.set(0, -0.2, 0);
    kneePivot.add(shinJoint);

    const greave = makePart(new THREE.BoxGeometry(0.16, 0.32, 0.18), armorMat);
    greave.position.set(0, -0.19, 0.01);
    kneePivot.add(greave);

    const boot = makePart(new THREE.BoxGeometry(0.17, 0.12, 0.28), armorAccentMat);
    boot.position.set(0, -0.42, -0.04);
    kneePivot.add(boot);

    return { hipPivot, kneePivot };
  }

  const leftLeg = buildLeg(-1);
  const rightLeg = buildLeg(1);

  // Physics & Animation State
  const position = new THREE.Vector3(
    PLAYER_SPAWN.x,
    getWalkableHeight(PLAYER_SPAWN.x, PLAYER_SPAWN.z),
    PLAYER_SPAWN.z
  );
  const velocity = new THREE.Vector3(0, 0, 0);
  let grounded = true;
  let moving = false;
  let sprinting = false;
  let isDead = false;
  let deathAnim = 0;
  let walkCycle = 0;
  let recoilKick = 0;
  let currentYaw = PLAYER_SPAWN.yaw;
  let activeWeaponId = 'rifle';
  let plasmaChargeRatio = 0;
  let activeVehicle = null;
  let slashTimer = 0;
  let slashDuration = 0.34;
  let slashCombo = 0;
  let cryoSlowTimer = 0;

  group.position.copy(position);
  group.rotation.y = currentYaw;

  /**
   * Resolve horizontal circle-vs-AABB collisions with smooth sliding.
   */
  function resolveCollisions(pos) {
    const playerBottom = pos.y + 0.25;
    const playerTop = pos.y + PLAYER_HEIGHT;

    for (const c of colliders) {
      if (playerTop <= c.minY || playerBottom >= c.maxY) continue;

      const closestX = Math.max(c.minX, Math.min(pos.x, c.maxX));
      const closestZ = Math.max(c.minZ, Math.min(pos.z, c.maxZ));
      const dx = pos.x - closestX;
      const dz = pos.z - closestZ;
      const distSq = dx * dx + dz * dz;

      if (distSq < PLAYER_RADIUS * PLAYER_RADIUS) {
        const dist = Math.sqrt(distSq);
        if (dist > 0.0001) {
          const push = PLAYER_RADIUS - dist;
          pos.x += (dx / dist) * push;
          pos.z += (dz / dist) * push;
        } else {
          // Inside AABB center fallback: push out along shallowest axis
          const penLeft = Math.abs(pos.x - c.minX);
          const penRight = Math.abs(c.maxX - pos.x);
          const penBack = Math.abs(pos.z - c.minZ);
          const penFront = Math.abs(c.maxZ - pos.z);
          const minPen = Math.min(penLeft, penRight, penBack, penFront);
          if (minPen === penLeft) pos.x = c.minX - PLAYER_RADIUS;
          else if (minPen === penRight) pos.x = c.maxX + PLAYER_RADIUS;
          else if (minPen === penBack) pos.z = c.minZ - PLAYER_RADIUS;
          else pos.z = c.maxZ + PLAYER_RADIUS;
        }
      }
    }

    // Clamp to active zone WORLD_RADIUS
    const maxR = getWorldRadius();
    const radialDist = Math.hypot(pos.x, pos.z);
    if (radialDist > maxR) {
      const scale = maxR / radialDist;
      pos.x *= scale;
      pos.z *= scale;
    }
  }

  function applyCryoSlow(duration = 2.2) {
    cryoSlowTimer = Math.max(cryoSlowTimer, duration);
  }

  function teleportTo(targetPos, yaw = 0) {
    if (activeVehicle) {
      activeVehicle.setOccupied(false);
      activeVehicle = null;
      rifleMount.visible = true;
      group.quaternion.identity();
    }
    position.copy(targetPos);
    velocity.set(0, 0, 0);
    grounded = true;
    cryoSlowTimer = 0;
    currentYaw = yaw;
    group.position.copy(position);
    group.rotation.y = currentYaw;
  }

  function setInVehicle(vehicleOrNull) {
    if (vehicleOrNull === activeVehicle) return;
    if (activeVehicle) {
      const exitPos = activeVehicle.getExitPosition();
      activeVehicle.setOccupied(false);
      activeVehicle = null;
      position.copy(exitPos);
      velocity.set(0, 0, 0);
      group.quaternion.identity();
      group.position.copy(position);
      group.rotation.y = currentYaw;
      pelvisPivot.position.y = 0.96;
      rifleMount.visible = true;
    }
    if (vehicleOrNull) {
      activeVehicle = vehicleOrNull;
      activeVehicle.setOccupied(true);
      velocity.set(0, 0, 0);
      rifleMount.visible = false;
      plasmaChargeOrb.visible = false;
    }
  }

  function setActiveWeapon(weaponId) {
    if (weaponId === 'flame_sword') activeWeaponId = 'flame_sword';
    else if (weaponId === 'plasma_pistol') activeWeaponId = 'plasma_pistol';
    else activeWeaponId = 'rifle';

    rifleGroup.visible = activeWeaponId === 'rifle';
    plasmaPistolGroup.visible = activeWeaponId === 'plasma_pistol';
    flameSwordGroup.visible = activeWeaponId === 'flame_sword';
    if (activeWeaponId !== 'plasma_pistol') {
      plasmaChargeOrb.visible = false;
    }
    swordLight.intensity = activeWeaponId === 'flame_sword' ? 3.8 : 0;
  }

  function triggerSwordSlash(comboIdx = 0) {
    slashTimer = slashDuration;
    slashCombo = comboIdx % 2;
  }

  function applyLungeImpulse(dirX, dirZ, speed = 17.5) {
    if (isDead || activeVehicle) return;
    velocity.x = dirX * speed;
    velocity.z = dirZ * speed;
    if (grounded) {
      velocity.y = Math.max(velocity.y, 3.6);
      grounded = false;
    }
  }

  function setPlasmaChargeVisual(ratio) {
    plasmaChargeRatio = Math.max(0, Math.min(1, ratio || 0));
    if (activeWeaponId === 'plasma_pistol' && plasmaChargeRatio > 0.03 && !activeVehicle) {
      plasmaChargeOrb.visible = true;
      const s = 0.35 + plasmaChargeRatio * 1.15;
      plasmaChargeOrb.scale.setScalar(s);
      chargeOrbMat.opacity = 0.45 + plasmaChargeRatio * 0.55;
      plasmaCoreMat.emissiveIntensity = 1.8 + plasmaChargeRatio * 2.8;
    } else {
      plasmaChargeOrb.visible = false;
      plasmaCoreMat.emissiveIntensity = 1.8;
    }
  }

  function resetToSpawn() {
    if (activeVehicle) {
      activeVehicle.setOccupied(false);
      activeVehicle = null;
      rifleMount.visible = true;
      group.quaternion.identity();
    }
    const spawnY = getWalkableHeight(PLAYER_SPAWN.x, PLAYER_SPAWN.z);
    position.set(PLAYER_SPAWN.x, spawnY, PLAYER_SPAWN.z);
    velocity.set(0, 0, 0);
    grounded = true;
    moving = false;
    sprinting = false;
    isDead = false;
    deathAnim = 0;
    recoilKick = 0;
    currentYaw = PLAYER_SPAWN.yaw;

    bodyRoot.rotation.set(0, 0, 0);
    bodyRoot.position.set(0, 0, 0);
    pelvisPivot.position.y = 0.96;
    group.position.copy(position);
    group.rotation.y = currentYaw;
  }

  function update(dt, elapsed, inputState = {}) {
    const yaw = inputState.yaw ?? currentYaw;
    const pitch = inputState.pitch ?? 0;
    const isADS = Boolean(inputState.ads);

    currentYaw = yaw;

    // Seated inside Warthog scout buggy
    if (activeVehicle && !isDead) {
      const seatXform = activeVehicle.getDriverSeatWorldTransform();
      const vehPos = activeVehicle.getPosition();
      position.copy(vehPos);
      grounded = true;
      moving = activeVehicle.getSpeed() > 0.5;
      sprinting = false;

      group.position.copy(seatXform.position);
      group.quaternion.copy(seatXform.quaternion);
      bodyRoot.rotation.set(0, 0, 0);
      bodyRoot.position.set(0, 0, 0);

      // Seated driving posture: knees bent forward, hands gripping wheel
      pelvisPivot.position.y = 0.34;
      upperBodyPivot.rotation.x = -0.14;
      headPivot.rotation.x = 0.08;
      leftLeg.hipPivot.rotation.x = 1.25;
      rightLeg.hipPivot.rotation.x = 1.25;
      leftLeg.kneePivot.rotation.x = -1.35;
      rightLeg.kneePivot.rotation.x = -1.35;

      rightArm.shoulderPivot.rotation.x = 1.1;
      rightArm.shoulderPivot.rotation.z = -0.08;
      rightArm.elbowPivot.rotation.x = 0.45;
      leftArm.shoulderPivot.rotation.x = 1.1;
      leftArm.shoulderPivot.rotation.z = 0.08;
      leftArm.shoulderPivot.rotation.y = 0;
      leftArm.elbowPivot.rotation.x = 0.45;
      rifleMount.visible = false;
      return;
    }

    group.rotation.y = currentYaw;

    // Handle death state animation
    if (isDead) {
      moving = false;
      sprinting = false;
      deathAnim = Math.min(1, deathAnim + dt * 3.2);
      bodyRoot.rotation.x = THREE.MathUtils.lerp(0, Math.PI * 0.46, deathAnim);
      bodyRoot.position.y = THREE.MathUtils.lerp(0, 0.16, deathAnim);
      const floorY = getWalkableHeight(position.x, position.z, position.y);
      if (position.y > floorY) {
        velocity.y += getGravity() * dt;
        position.y = Math.max(floorY, position.y + velocity.y * dt);
      }
      group.position.copy(position);
      return;
    }

    if (cryoSlowTimer > 0) {
      cryoSlowTimer = Math.max(0, cryoSlowTimer - dt);
    }
    const slowMult = cryoSlowTimer > 0 ? 0.58 : 1.0;

    deathAnim = 0;
    bodyRoot.rotation.set(0, 0, 0);
    bodyRoot.position.set(0, 0, 0);

    // Horizontal movement input relative to camera yaw
    let moveForward = (inputState.forward ? 1 : 0) - (inputState.backward ? 1 : 0);
    let moveRight = (inputState.right ? 1 : 0) - (inputState.left ? 1 : 0);

    const hasInput = moveForward !== 0 || moveRight !== 0;
    moving = hasInput;
    sprinting = Boolean(inputState.sprint) && moveForward > 0 && !isADS && cryoSlowTimer <= 0;

    const targetSpeed = (sprinting ? SPRINT_SPEED : WALK_SPEED) * slowMult;

    if (hasInput) {
      const len = Math.hypot(moveForward, moveRight);
      moveForward /= len;
      moveRight /= len;

      // Forward (-Z when yaw=0): (-sin(yaw), -cos(yaw))
      // Right (+X when yaw=0): (cos(yaw), -sin(yaw))
      const sinY = Math.sin(yaw);
      const cosY = Math.cos(yaw);
      const wishX = -sinY * moveForward + cosY * moveRight;
      const wishZ = -cosY * moveForward - sinY * moveRight;

      const accel = grounded ? 18.0 : 8.0;
      velocity.x = THREE.MathUtils.lerp(velocity.x, wishX * targetSpeed, Math.min(1, accel * dt));
      velocity.z = THREE.MathUtils.lerp(velocity.z, wishZ * targetSpeed, Math.min(1, accel * dt));
    } else {
      const friction = grounded ? 15.0 : 3.0;
      velocity.x = THREE.MathUtils.lerp(velocity.x, 0, Math.min(1, friction * dt));
      velocity.z = THREE.MathUtils.lerp(velocity.z, 0, Math.min(1, friction * dt));
    }

    // Jump
    if (inputState.jump && grounded) {
      velocity.y = JUMP_VELOCITY;
      grounded = false;
    }

    // Gravity & Integrate
    velocity.y += getGravity() * dt;
    position.x += velocity.x * dt;
    position.z += velocity.z * dt;
    resolveCollisions(position);

    position.y += velocity.y * dt;
    const walkableY = getWalkableHeight(position.x, position.z, position.y);

    // Recover cleanly if falling off Void Citadel floating platforms
    if (walkableY < -20 && position.y < -14) {
      position.set(0, 0.2, 34);
      velocity.set(0, 0, 0);
      grounded = true;
    } else if (position.y <= walkableY + 0.02 && velocity.y <= 0) {
      position.y = walkableY;
      velocity.y = 0;
      grounded = true;
    } else if (position.y > walkableY + 0.08) {
      grounded = false;
    }

    group.position.copy(position);

    // Procedural Articulated Animations
    const horizSpeed = Math.hypot(velocity.x, velocity.z);
    if (grounded && horizSpeed > 0.4) {
      walkCycle += dt * (sprinting ? 13.5 : 9.2);
    }

    recoilKick = Math.max(0, recoilKick - dt * 7.5);

    const strideAmp = grounded ? Math.min(1, horizSpeed / WALK_SPEED) * (sprinting ? 0.68 : 0.48) : 0;
    const swing = Math.sin(walkCycle) * strideAmp;
    const kneeBendL = grounded ? Math.max(0, -Math.sin(walkCycle)) * strideAmp * 0.85 : 0.55;
    const kneeBendR = grounded ? Math.max(0, Math.sin(walkCycle)) * strideAmp * 0.85 : 0.35;

    if (grounded) {
      leftLeg.hipPivot.rotation.x = swing;
      rightLeg.hipPivot.rotation.x = -swing;
      leftLeg.kneePivot.rotation.x = -kneeBendL;
      rightLeg.kneePivot.rotation.x = -kneeBendR;
    } else {
      leftLeg.hipPivot.rotation.x = THREE.MathUtils.lerp(leftLeg.hipPivot.rotation.x, 0.35, dt * 8);
      rightLeg.hipPivot.rotation.x = THREE.MathUtils.lerp(rightLeg.hipPivot.rotation.x, -0.25, dt * 8);
      leftLeg.kneePivot.rotation.x = THREE.MathUtils.lerp(leftLeg.kneePivot.rotation.x, -0.6, dt * 8);
      rightLeg.kneePivot.rotation.x = THREE.MathUtils.lerp(rightLeg.kneePivot.rotation.x, -0.35, dt * 8);
    }

    // Idle breathing + stride bob
    const breath = Math.sin(elapsed * 2.4) * 0.014;
    const strideBob = grounded ? Math.abs(Math.cos(walkCycle)) * strideAmp * 0.07 : 0;
    pelvisPivot.position.y = 0.96 + breath + strideBob;

    // Upper body pitch matches camera aim pitch
    const forwardLean = sprinting ? -0.14 : -0.04;
    upperBodyPivot.rotation.x = pitch * 0.62 + forwardLean;
    headPivot.rotation.x = pitch * 0.38;

    // Rifle / Plasma Pistol / Flaming Sword pose & slash animation
    const adsBlend = isADS ? 1 : 0;
    const isSword = activeWeaponId === 'flame_sword';

    if (slashTimer > 0) {
      slashTimer = Math.max(0, slashTimer - dt);
    }
    const slashProgress = slashTimer > 0 ? 1 - slashTimer / slashDuration : 0;
    const slashCurve = slashTimer > 0 ? Math.sin(slashProgress * Math.PI) : 0;
    const slashDir = slashCombo === 0 ? 1 : -1;

    // Animate live flames on the energy sword
    if (isSword && !activeVehicle) {
      swordLight.intensity = 3.6 + Math.sin(elapsed * 26) * 0.8 + slashCurve * 2.2;
      for (const f of swordFlames) {
        const wave = Math.sin(elapsed * f.speed + f.phase);
        const flicker = 0.75 + 0.55 * Math.sin(elapsed * (f.speed * 1.4) + f.phase * 2);
        f.mesh.position.x = f.baseX + wave * 0.025;
        f.mesh.position.y = 0.14 + Math.abs(wave) * 0.11;
        f.mesh.scale.set(0.85 + 0.3 * flicker, 0.8 + 0.7 * flicker, 0.9);
        f.mesh.rotation.z = wave * 0.25;
        f.mat.opacity = 0.55 + 0.4 * flicker;
      }
    } else {
      swordLight.intensity = 0;
    }

    const targetRifleX = isSword
      ? 0.32 - slashCurve * 0.42 * slashDir
      : THREE.MathUtils.lerp(0.23, 0.16, adsBlend);
    const targetRifleY = isSword
      ? 0.36 + slashCurve * 0.18
      : THREE.MathUtils.lerp(0.34, 0.4, adsBlend);
    const targetRifleZ = isSword
      ? -0.22 - slashCurve * 0.28
      : THREE.MathUtils.lerp(-0.28, -0.24, adsBlend) + recoilKick * 0.07;

    rifleMount.position.x = THREE.MathUtils.lerp(rifleMount.position.x, targetRifleX, Math.min(1, dt * 18));
    rifleMount.position.y = THREE.MathUtils.lerp(rifleMount.position.y, targetRifleY, Math.min(1, dt * 18));
    rifleMount.position.z = THREE.MathUtils.lerp(rifleMount.position.z, targetRifleZ, Math.min(1, dt * 18));
    rifleMount.rotation.x = isSword ? -0.12 - slashCurve * 0.65 : recoilKick * 0.14;
    rifleMount.rotation.y = isSword
      ? 0.18 + slashCurve * 1.15 * slashDir
      : THREE.MathUtils.lerp(0.06, 0.0, adsBlend);
    rifleMount.rotation.z = isSword ? slashDir * 0.35 + slashCurve * 0.8 * slashDir : 0;

    // Arms frame active weapon cleanly
    const armSway = grounded ? Math.cos(walkCycle) * strideAmp * 0.08 : 0;
    if (isSword) {
      rightArm.shoulderPivot.rotation.x = 0.85 + armSway + slashCurve * 1.1;
      rightArm.shoulderPivot.rotation.z = -0.25 - slashCurve * 0.45 * slashDir;
      rightArm.elbowPivot.rotation.x = 0.55 - slashCurve * 0.35;

      leftArm.shoulderPivot.rotation.x = 0.45 - armSway;
      leftArm.shoulderPivot.rotation.z = 0.35;
      leftArm.shoulderPivot.rotation.y = 0.15;
      leftArm.elbowPivot.rotation.x = 0.7;
    } else {
      rightArm.shoulderPivot.rotation.x = 1.05 + armSway - recoilKick * 0.16;
      rightArm.shoulderPivot.rotation.z = -0.16;
      rightArm.elbowPivot.rotation.x = 0.72 + recoilKick * 0.12;

      leftArm.shoulderPivot.rotation.x = 1.12 - armSway;
      leftArm.shoulderPivot.rotation.z = 0.42;
      leftArm.shoulderPivot.rotation.y = 0.45;
      leftArm.elbowPivot.rotation.x = 0.85;
    }
  }

  return {
    group,
    update,
    getPosition() {
      return position.clone();
    },
    getAimOrigin() {
      return new THREE.Vector3(position.x, position.y + 1.48, position.z);
    },
    getMuzzlePosition() {
      group.updateMatrixWorld(true);
      const node =
        activeWeaponId === 'plasma_pistol'
          ? plasmaMuzzleNode
          : activeWeaponId === 'flame_sword'
            ? swordTipNode
            : muzzleNode;
      return node.getWorldPosition(new THREE.Vector3());
    },
    setActiveWeapon,
    setPlasmaChargeVisual,
    triggerSwordSlash,
    applyLungeImpulse,
    setInVehicle,
    teleportTo,
    applyCryoSlow,
    isCryoSlowed() {
      return cryoSlowTimer > 0;
    },
    isInVehicle() {
      return Boolean(activeVehicle);
    },
    isGrounded() {
      return grounded;
    },
    isMoving() {
      return moving;
    },
    isSprinting() {
      return sprinting;
    },
    resetToSpawn,
    setDead(dead) {
      isDead = Boolean(dead);
    },
    isDead() {
      return isDead;
    },
    triggerRecoil() {
      recoilKick = 1.0;
    },
  };
}
