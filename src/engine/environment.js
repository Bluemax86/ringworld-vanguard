import * as THREE from 'three';
import {
  BRIDGE_CONFIGS,
  COVER_POSITIONS,
  GATE_POSITION,
  PORTAL_CONFIGS,
  SANCTUM_CONFIG,
  SANCTUM_DOOR_POS,
  STARTING_MONOLITH,
  getTerrainHeight,
} from '../config.js';

/**
 * Helper to push a collider box with standardized fields.
 */
function addCollider(colliders, { id, type, minX, maxX, minY, maxY, minZ, maxZ }) {
  const cx = (minX + maxX) * 0.5;
  const cy = (minY + maxY) * 0.5;
  const cz = (minZ + maxZ) * 0.5;
  const hx = (maxX - minX) * 0.5;
  const hy = (maxY - minY) * 0.5;
  const hz = (maxZ - minZ) * 0.5;
  colliders.push({
    id,
    type,
    minX,
    maxX,
    minY,
    maxY,
    minZ,
    maxZ,
    center: new THREE.Vector3(cx, cy, cz),
    radius: Math.hypot(hx, hy, hz),
  });
}

/**
 * Build the Ringworld valley environment: skybox, lighting, terrain,
 * Forerunner monoliths, cover barriers, hard-light energy bridge, and central gate.
 */
export function createEnvironment(scene, textures) {
  const colliders = [];
  const solidHitMeshes = [];

  // Atmospheric fog & environment reflection
  scene.fog = new THREE.FogExp2(0x3a6482, 0.0038);
  if (textures.skybox) {
    scene.environment = textures.skybox;
  }

  // 1. Equirectangular Skybox Sphere
  const skyGeo = new THREE.SphereGeometry(440, 48, 32);
  const skyMat = new THREE.MeshBasicMaterial({
    map: textures.skybox || null,
    color: textures.skybox ? 0xffffff : 0x244666,
    side: THREE.BackSide,
    fog: false,
    depthWrite: false,
  });
  const skyMesh = new THREE.Mesh(skyGeo, skyMat);
  skyMesh.name = 'skybox';
  scene.add(skyMesh);

  // 2. Lighting Setup
  const hemiLight = new THREE.HemisphereLight(0x8ec8ff, 0x263829, 0.85);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(0xfff1d6, 2.2);
  sunLight.position.set(55, 88, 42);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.near = 10;
  sunLight.shadow.camera.far = 230;
  sunLight.shadow.camera.left = -85;
  sunLight.shadow.camera.right = 85;
  sunLight.shadow.camera.top = 85;
  sunLight.shadow.camera.bottom = -85;
  sunLight.shadow.bias = -0.0005;
  sunLight.shadow.normalBias = 0.02;
  scene.add(sunLight);

  const cyanFill = new THREE.DirectionalLight(0x00e5ff, 0.35);
  cyanFill.position.set(-48, 34, -46);
  scene.add(cyanFill);

  const valleyRoot = new THREE.Group();
  valleyRoot.name = 'valley-root';
  scene.add(valleyRoot);

  // Shared Materials
  const monolithMat = new THREE.MeshStandardMaterial({
    map: textures.monolithColor || null,
    normalMap: textures.monolithNormal || null,
    color: 0x6c7a88,
    metalness: 0.7,
    roughness: 0.32,
  });

  const monolithDarkMat = new THREE.MeshStandardMaterial({
    map: textures.monolithColor || null,
    normalMap: textures.monolithNormal || null,
    color: 0x3b4652,
    metalness: 0.76,
    roughness: 0.28,
  });

  const cyanGlowMat = new THREE.MeshStandardMaterial({
    color: 0x00e5ff,
    emissive: 0x00e5ff,
    emissiveIntensity: 1.6,
    roughness: 0.2,
    metalness: 0.1,
  });

  // 3. Displaced Expanded Valley Terrain (440x440 with portal opening carved for subterranean sanctum)
  const terrainGeo = new THREE.PlaneGeometry(440, 440, 160, 160);
  terrainGeo.rotateX(-Math.PI / 2);
  const posAttr = terrainGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const z = posAttr.getZ(i);
    posAttr.setY(i, getTerrainHeight(x, z));
  }
  terrainGeo.computeVertexNormals();

  // Filter out terrain triangles over the tunnel mouth so player & Warthog drive cleanly underground
  const oldIndex = terrainGeo.getIndex();
  if (oldIndex) {
    const filtered = [];
    const holeMinX = SANCTUM_CONFIG.entranceX + 0.4;
    const holeMaxX = SANCTUM_CONFIG.portalHoleMaxX;
    const holeMinZ = SANCTUM_CONFIG.centerZ - SANCTUM_CONFIG.tunnelHalfWidth;
    const holeMaxZ = SANCTUM_CONFIG.centerZ + SANCTUM_CONFIG.tunnelHalfWidth;

    for (let i = 0; i < oldIndex.count; i += 3) {
      const a = oldIndex.getX(i);
      const b = oldIndex.getX(i + 1);
      const c = oldIndex.getX(i + 2);
      const cx = (posAttr.getX(a) + posAttr.getX(b) + posAttr.getX(c)) / 3;
      const cz = (posAttr.getZ(a) + posAttr.getZ(b) + posAttr.getZ(c)) / 3;
      if (cx >= holeMinX && cx <= holeMaxX && cz >= holeMinZ && cz <= holeMaxZ) {
        continue;
      }
      filtered.push(a, b, c);
    }
    terrainGeo.setIndex(filtered);
  }

  const terrainMat = new THREE.MeshStandardMaterial({
    map: textures.terrainColor || null,
    normalMap: textures.terrainNormal || null,
    color: 0x99b38c,
    roughness: 0.9,
    metalness: 0.05,
  });

  const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
  terrainMesh.receiveShadow = true;
  terrainMesh.name = 'terrain';
  valleyRoot.add(terrainMesh);
  solidHitMeshes.push(terrainMesh);

  // 4. Towering Forerunner Monoliths & Ruins (framing expanded valley & vistas)
  const monolithSpecs = [
    // Starting Monolith landmark beside the Warthog spawn
    { id: 'mono-start', x: STARTING_MONOLITH.x, z: STARTING_MONOLITH.z, w: 4.8, d: 4.8, h: 24, tiltZ: 0.08, rotY: 0.32 },
    // Mid-valley ruin spires
    { id: 'mono-mid-w', x: -38, z: 24, w: 6.2, d: 6.8, h: 32, tiltZ: -0.09, rotY: 0.12 },
    { id: 'mono-mid-e', x: 38, z: -26, w: 6.5, d: 7.0, h: 36, tiltZ: 0.09, rotY: -0.18 },
    // Expanded West flank spires (framing Cryo Spire basin)
    { id: 'mono-w1', x: -96, z: 18, w: 7.5, d: 8.5, h: 46, tiltZ: -0.1, rotY: 0.14 },
    { id: 'mono-w2', x: -108, z: -32, w: 8.5, d: 9.0, h: 52, tiltZ: -0.11, rotY: -0.08 },
    { id: 'mono-w3', x: -106, z: -86, w: 8.0, d: 8.5, h: 50, tiltZ: -0.09, rotY: 0.2 },
    // Expanded East flank spires (framing Void Citadel basin)
    { id: 'mono-e1', x: 98, z: 24, w: 7.8, d: 8.2, h: 46, tiltZ: 0.1, rotY: -0.14 },
    { id: 'mono-e2', x: 110, z: -32, w: 8.5, d: 9.0, h: 54, tiltZ: 0.11, rotY: 0.1 },
    { id: 'mono-e3', x: 108, z: -86, w: 8.0, d: 8.5, h: 50, tiltZ: 0.09, rotY: -0.15 },
    // North & South horizon monoliths
    { id: 'mono-n1', x: -42, z: -124, w: 9.5, d: 9.5, h: 60, tiltZ: -0.07, rotY: 0.06 },
    { id: 'mono-n2', x: 42, z: -124, w: 9.5, d: 9.5, h: 60, tiltZ: 0.07, rotY: -0.06 },
    { id: 'mono-s1', x: -44, z: 78, w: 7.5, d: 7.5, h: 36, tiltZ: -0.08, rotY: 0.25 },
    { id: 'mono-s2', x: 44, z: 78, w: 7.5, d: 7.5, h: 36, tiltZ: 0.08, rotY: -0.25 },
  ];

  function createMonolithSpire(spec) {
    const group = new THREE.Group();
    const baseY = getTerrainHeight(spec.x, spec.z) - 2.0;
    group.position.set(spec.x, baseY, spec.z);
    group.rotation.y = spec.rotY;

    // Tapered angular spire body
    const bodyGeo = new THREE.CylinderGeometry(spec.w * 0.36, spec.w * 0.72, spec.h, 4);
    bodyGeo.rotateY(Math.PI / 4);
    const body = new THREE.Mesh(bodyGeo, monolithMat);
    body.position.y = spec.h * 0.5;
    body.rotation.z = spec.tiltZ;
    body.castShadow = true;
    body.receiveShadow = true;
    group.add(body);
    solidHitMeshes.push(body);

    // Sloped architectural buttress
    const buttressGeo = new THREE.BoxGeometry(spec.w * 0.9, spec.h * 0.38, spec.d * 0.65);
    const buttress = new THREE.Mesh(buttressGeo, monolithDarkMat);
    buttress.position.set(spec.x < 0 ? spec.w * 0.28 : -spec.w * 0.28, spec.h * 0.19, 0);
    buttress.rotation.z = spec.x < 0 ? -0.22 : 0.22;
    buttress.castShadow = true;
    buttress.receiveShadow = true;
    group.add(buttress);
    solidHitMeshes.push(buttress);

    // Glowing cyan energy inlay strips
    const stripGeo = new THREE.BoxGeometry(0.28, spec.h * 0.68, 0.28);
    const strip = new THREE.Mesh(stripGeo, cyanGlowMat);
    strip.position.set(spec.x < 0 ? spec.w * 0.35 : -spec.w * 0.35, spec.h * 0.48, 0);
    strip.rotation.z = spec.tiltZ;
    group.add(strip);

    const collarGeo = new THREE.BoxGeometry(spec.w * 0.8, 0.35, spec.d * 0.8);
    const collar = new THREE.Mesh(collarGeo, cyanGlowMat);
    collar.position.set(0, spec.h * 0.72, 0);
    collar.rotation.z = spec.tiltZ;
    group.add(collar);

    valleyRoot.add(group);

    // Base collider box
    const halfW = spec.w * 0.75;
    const halfD = spec.d * 0.75;
    addCollider(colliders, {
      id: spec.id,
      type: 'monolith',
      minX: spec.x - halfW,
      maxX: spec.x + halfW,
      minY: baseY,
      maxY: baseY + spec.h,
      minZ: spec.z - halfD,
      maxZ: spec.z + halfD,
    });
  }

  for (const spec of monolithSpecs) {
    createMonolithSpire(spec);
  }

  // Cantilevered Forerunner Sky-Arch bridging the north background vista
  function createCantileverArch(x, z, spanWidth, height) {
    const baseY = getTerrainHeight(x, z) - 2.0;
    const archGroup = new THREE.Group();
    archGroup.position.set(x, baseY, z);

    const beamGeo = new THREE.BoxGeometry(spanWidth, 3.8, 6.0);
    const beam = new THREE.Mesh(beamGeo, monolithDarkMat);
    beam.position.y = height;
    beam.castShadow = true;
    beam.receiveShadow = true;
    archGroup.add(beam);
    solidHitMeshes.push(beam);

    const trimGeo = new THREE.BoxGeometry(spanWidth * 0.92, 0.32, 6.2);
    const trim = new THREE.Mesh(trimGeo, cyanGlowMat);
    trim.position.y = height - 1.5;
    archGroup.add(trim);

    // Center downward keystone
    const keystoneGeo = new THREE.ConeGeometry(3.2, 7.5, 4);
    keystoneGeo.rotateX(Math.PI);
    keystoneGeo.rotateY(Math.PI / 4);
    const keystone = new THREE.Mesh(keystoneGeo, monolithMat);
    keystone.position.y = height - 5.2;
    keystone.castShadow = true;
    archGroup.add(keystone);
    solidHitMeshes.push(keystone);

    valleyRoot.add(archGroup);
  }

  createCantileverArch(0, -84, 52, 46);
  createCantileverArch(0, 8, 86, 42);

  // 5. Angular Beveled Forerunner Cover Barriers
  COVER_POSITIONS.forEach((cfg, idx) => {
    const groundY = getTerrainHeight(cfg.x, cfg.z);
    const barrierGroup = new THREE.Group();
    barrierGroup.position.set(cfg.x, groundY, cfg.z);
    barrierGroup.rotation.y = cfg.rotY;

    // Main beveled core
    const baseH = cfg.height * 0.65;
    const topH = cfg.height * 0.35;

    const lowerGeo = new THREE.BoxGeometry(cfg.width, baseH, cfg.depth);
    const lowerMesh = new THREE.Mesh(lowerGeo, monolithDarkMat);
    lowerMesh.position.y = baseH * 0.5 - 0.12;
    lowerMesh.castShadow = true;
    lowerMesh.receiveShadow = true;
    barrierGroup.add(lowerMesh);
    solidHitMeshes.push(lowerMesh);

    const upperGeo = new THREE.BoxGeometry(cfg.width * 0.86, topH, cfg.depth * 0.72);
    const upperMesh = new THREE.Mesh(upperGeo, monolithMat);
    upperMesh.position.y = baseH + topH * 0.5 - 0.14;
    upperMesh.castShadow = true;
    upperMesh.receiveShadow = true;
    barrierGroup.add(upperMesh);
    solidHitMeshes.push(upperMesh);

    // End caps
    for (const side of [-1, 1]) {
      const capGeo = new THREE.BoxGeometry(0.42, cfg.height * 1.05, cfg.depth * 1.12);
      const capMesh = new THREE.Mesh(capGeo, monolithMat);
      capMesh.position.set(side * (cfg.width * 0.5 - 0.12), cfg.height * 0.48, 0);
      capMesh.rotation.z = side * -0.14;
      capMesh.castShadow = true;
      capMesh.receiveShadow = true;
      barrierGroup.add(capMesh);
      solidHitMeshes.push(capMesh);
    }

    // Glowing cyan trim strip along upper ridge
    const trimGeo = new THREE.BoxGeometry(cfg.width * 0.78, 0.08, cfg.depth * 0.76);
    const trimMesh = new THREE.Mesh(trimGeo, cyanGlowMat);
    trimMesh.position.y = baseH + 0.02;
    barrierGroup.add(trimMesh);

    valleyRoot.add(barrierGroup);

    // Rotated AABB approximation for sliding collision
    const absCos = Math.abs(Math.cos(cfg.rotY));
    const absSin = Math.abs(Math.sin(cfg.rotY));
    const halfW = cfg.width * 0.5;
    const halfD = cfg.depth * 0.5;
    const extX = halfW * absCos + halfD * absSin;
    const extZ = halfW * absSin + halfD * absCos;

    addCollider(colliders, {
      id: `cover-${idx}`,
      type: 'cover',
      minX: cfg.x - extX,
      maxX: cfg.x + extX,
      minY: groundY - 0.2,
      maxY: groundY + cfg.height,
      minZ: cfg.z - extZ,
      maxZ: cfg.z + extZ,
    });
  });

  // 6. Hard-Light Energy Bridge(s) & Walkable Height Query
  const bridgeEntries = [];
  const energyMaterials = [];

  BRIDGE_CONFIGS.forEach((cfg, idx) => {
    const centerGroundY = getTerrainHeight(cfg.x, cfg.z);
    const deckY = centerGroundY + cfg.yOffset;
    const halfL = cfg.length * 0.5;
    const halfW = cfg.width * 0.5;
    const zNorth = cfg.z - halfL; // -Z end
    const zSouth = cfg.z + halfL; // +Z end
    const zNorthTip = zNorth - cfg.rampLength;
    const zSouthTip = zSouth + cfg.rampLength;

    const northGroundY = getTerrainHeight(cfg.x, zNorthTip) - 0.06;
    const southGroundY = getTerrainHeight(cfg.x, zSouthTip) - 0.06;

    bridgeEntries.push({
      x: cfg.x,
      halfW,
      zNorth,
      zSouth,
      zNorthTip,
      zSouthTip,
      rampLength: cfg.rampLength,
      deckY,
      northGroundY,
      southGroundY,
    });

    const bridgeGroup = new THREE.Group();
    valleyRoot.add(bridgeGroup);

    const deckMat = new THREE.MeshStandardMaterial({
      color: 0x1ee8ff,
      emissive: 0x00b8e6,
      emissiveIntensity: 0.95,
      transparent: true,
      opacity: 0.72,
      roughness: 0.15,
      metalness: 0.25,
      side: THREE.DoubleSide,
    });
    energyMaterials.push(deckMat);

    const railMat = new THREE.MeshStandardMaterial({
      color: 0x4df2ff,
      emissive: 0x00e5ff,
      emissiveIntensity: 1.3,
      transparent: true,
      opacity: 0.34,
      roughness: 0.1,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    energyMaterials.push(railMat);

    // Main horizontal energy deck
    const deckGeo = new THREE.BoxGeometry(cfg.width, 0.24, cfg.length);
    const deckMesh = new THREE.Mesh(deckGeo, deckMat);
    deckMesh.position.set(cfg.x, deckY - 0.12, cfg.z);
    deckMesh.receiveShadow = true;
    bridgeGroup.add(deckMesh);
    solidHitMeshes.push(deckMesh);

    // Side rails along deck
    for (const side of [-1, 1]) {
      const railGeo = new THREE.BoxGeometry(0.08, 0.95, cfg.length);
      const railMesh = new THREE.Mesh(railGeo, railMat);
      railMesh.position.set(cfg.x + side * (halfW - 0.04), deckY + 0.48, cfg.z);
      bridgeGroup.add(railMesh);

      const railTopGeo = new THREE.BoxGeometry(0.12, 0.12, cfg.length);
      const railTop = new THREE.Mesh(railTopGeo, cyanGlowMat);
      railTop.position.set(cfg.x + side * (halfW - 0.04), deckY + 0.95, cfg.z);
      bridgeGroup.add(railTop);
    }

    // Sloped walkable ramps on -Z and +Z ends
    function buildRamp(zStart, yStart, zEnd, yEnd) {
      const dz = zEnd - zStart;
      const dy = yEnd - yStart;
      const slopeLen = Math.hypot(dz, dy);
      const pitch = Math.atan2(dy, Math.abs(dz));
      const rampGeo = new THREE.BoxGeometry(cfg.width, 0.22, slopeLen);
      const rampMesh = new THREE.Mesh(rampGeo, deckMat);
      rampMesh.position.set(cfg.x, (yStart + yEnd) * 0.5 - 0.11, (zStart + zEnd) * 0.5);
      // If zStart < zEnd (north ramp going from tip to deck), slope goes up with +Z -> rotateX(-pitch)
      // If zStart > zEnd (south ramp going from tip to deck), slope goes up with -Z -> rotateX(+pitch)
      rampMesh.rotation.x = zStart < zEnd ? -pitch : pitch;
      rampMesh.receiveShadow = true;
      bridgeGroup.add(rampMesh);
      solidHitMeshes.push(rampMesh);
    }

    buildRamp(zNorthTip, northGroundY, zNorth, deckY);
    buildRamp(zSouthTip, southGroundY, zSouth, deckY);

    // 4 Forerunner anchor pylons at deck corners
    const pylonCorners = [
      { x: cfg.x - halfW - 0.45, z: zNorth },
      { x: cfg.x + halfW + 0.45, z: zNorth },
      { x: cfg.x - halfW - 0.45, z: zSouth },
      { x: cfg.x + halfW + 0.45, z: zSouth },
    ];
    pylonCorners.forEach((corner, cIdx) => {
      const gY = getTerrainHeight(corner.x, corner.z) - 0.5;
      const totalH = deckY - gY + 2.4;
      const pylonGeo = new THREE.BoxGeometry(0.85, totalH, 1.1);
      const pylon = new THREE.Mesh(pylonGeo, monolithDarkMat);
      pylon.position.set(corner.x, gY + totalH * 0.5, corner.z);
      pylon.castShadow = true;
      pylon.receiveShadow = true;
      bridgeGroup.add(pylon);
      solidHitMeshes.push(pylon);

      const emitterGeo = new THREE.BoxGeometry(0.32, 1.5, 0.32);
      const emitter = new THREE.Mesh(emitterGeo, cyanGlowMat);
      emitter.position.set(corner.x, deckY + 1.0, corner.z);
      bridgeGroup.add(emitter);

      addCollider(colliders, {
        id: `bridge-${idx}-pylon-${cIdx}`,
        type: 'bridge-pylon',
        minX: corner.x - 0.45,
        maxX: corner.x + 0.45,
        minY: gY,
        maxY: gY + totalH,
        minZ: corner.z - 0.55,
        maxZ: corner.z + 0.55,
      });
    });
  });

  /**
   * Compute height of hard-light bridges and their end ramps at world (x, z),
   * or -Infinity if (x, z) is outside all bridge spans.
   */
  function bridgeAndRampHeightAt(x, z) {
    let bestH = -Infinity;
    for (const b of bridgeEntries) {
      if (Math.abs(x - b.x) > b.halfW + 0.15) continue;

      if (z >= b.zNorth && z <= b.zSouth) {
        if (b.deckY > bestH) bestH = b.deckY;
      } else if (z >= b.zNorthTip && z < b.zNorth) {
        const t = (z - b.zNorthTip) / b.rampLength;
        const h = b.northGroundY + (b.deckY - b.northGroundY) * t;
        if (h > bestH) bestH = h;
      } else if (z > b.zSouth && z <= b.zSouthTip) {
        const t = (b.zSouthTip - z) / b.rampLength;
        const h = b.southGroundY + (b.deckY - b.southGroundY) * t;
        if (h > bestH) bestH = h;
      }
    }
    return bestH;
  }

  const sanctumEntranceY = getTerrainHeight(SANCTUM_CONFIG.entranceX, SANCTUM_CONFIG.centerZ);
  const tunnelLenX = SANCTUM_CONFIG.tunnelEndX - SANCTUM_CONFIG.entranceX;

  /**
   * Returns highest walkable surface at (x, z), accounting for the subterranean tunnel ramp & chamber floor.
   */
  function getWalkableHeight(x, z, currentY = Infinity) {
    const {
      entranceX,
      tunnelEndX,
      chamberMaxX,
      centerZ,
      tunnelHalfWidth,
      chamberHalfWidth,
      portalHoleMaxX,
      floorY,
      ceilingY,
      tunnelClearance,
    } = SANCTUM_CONFIG;

    // Inside tunnel span
    if (x >= entranceX - 0.5 && x <= tunnelEndX && Math.abs(z - centerZ) <= tunnelHalfWidth + 0.15) {
      const t = Math.max(0, Math.min(1, (x - entranceX) / tunnelLenX));
      const rampY = sanctumEntranceY + (floorY - sanctumEntranceY) * t;
      if (x <= portalHoleMaxX + 0.25 || currentY < rampY + tunnelClearance) {
        return rampY;
      }
    }

    // Inside subterranean chamber
    if (x > tunnelEndX && x <= chamberMaxX && Math.abs(z - centerZ) <= chamberHalfWidth) {
      if (currentY < ceilingY + 0.4) {
        const daisDist = Math.hypot(x - 53.5, z - centerZ);
        if (daisDist < 3.4) return floorY + 0.8;
        if (daisDist < 4.7) return floorY + 0.4;
        return floorY;
      }
    }

    return Math.max(getTerrainHeight(x, z), bridgeAndRampHeightAt(x, z));
  }

  /**
   * Returns ceiling height above (x, z) when underground, or Infinity outdoors.
   */
  function getCeilingHeight(x, z, currentY = Infinity) {
    const {
      tunnelEndX,
      chamberMaxX,
      centerZ,
      tunnelHalfWidth,
      chamberHalfWidth,
      portalHoleMaxX,
      ceilingY,
    } = SANCTUM_CONFIG;

    if (currentY >= ceilingY + 0.4) return Infinity;

    if (x >= portalHoleMaxX - 1.0 && x <= tunnelEndX && Math.abs(z - centerZ) <= tunnelHalfWidth + 0.2) {
      return ceilingY;
    }
    if (x > tunnelEndX && x <= chamberMaxX && Math.abs(z - centerZ) <= chamberHalfWidth) {
      return ceilingY;
    }
    return Infinity;
  }

  // 6b. Subterranean Alien Sanctum Room & Descending Glyph Tunnel (East Cliff)
  const sanctumGroup = new THREE.Group();
  sanctumGroup.name = 'subterranean-sanctum';
  valleyRoot.add(sanctumGroup);

  const glyphWallMat = new THREE.MeshStandardMaterial({
    map: textures.glyphWallColor || textures.monolithColor || null,
    normalMap: textures.glyphWallNormal || textures.monolithNormal || null,
    emissiveMap: textures.glyphWallColor || null,
    emissive: new THREE.Color(0x4ae8ff),
    emissiveIntensity: 0.78,
    color: 0xb8d4e0,
    metalness: 0.68,
    roughness: 0.34,
  });

  const chamberFloorMat = new THREE.MeshStandardMaterial({
    map: textures.chamberFloorColor || textures.monolithColor || null,
    normalMap: textures.monolithNormal || null,
    emissiveMap: textures.chamberFloorColor || null,
    emissive: new THREE.Color(0x1cb5d4),
    emissiveIntensity: 0.38,
    color: 0xaabcc6,
    metalness: 0.58,
    roughness: 0.4,
  });

  const amberGlowMat = new THREE.MeshStandardMaterial({
    color: 0xffb300,
    emissive: 0xffb300,
    emissiveIntensity: 1.65,
    roughness: 0.2,
  });

  // Exterior Forerunner Vault Entrance Archway at x = 27.5, z = 16.0
  const archX = SANCTUM_CONFIG.entranceX;
  const archZ = SANCTUM_CONFIG.centerZ;
  for (const side of [-1, 1]) {
    const pilaster = new THREE.Mesh(new THREE.BoxGeometry(3.2, 8.6, 2.2), monolithDarkMat);
    pilaster.position.set(archX + 0.8, sanctumEntranceY + 3.4, archZ + side * (SANCTUM_CONFIG.tunnelHalfWidth + 1.0));
    pilaster.rotation.z = -0.1;
    pilaster.castShadow = true;
    pilaster.receiveShadow = true;
    sanctumGroup.add(pilaster);
    solidHitMeshes.push(pilaster);

    const glyphStrip = new THREE.Mesh(new THREE.BoxGeometry(0.28, 6.8, 0.28), cyanGlowMat);
    glyphStrip.position.set(archX - 0.82, sanctumEntranceY + 3.2, archZ + side * (SANCTUM_CONFIG.tunnelHalfWidth + 0.5));
    sanctumGroup.add(glyphStrip);

    // Collider for exterior vault pilasters
    const pZ = archZ + side * (SANCTUM_CONFIG.tunnelHalfWidth + 1.0);
    addCollider(colliders, {
      id: `sanctum-arch-${side < 0 ? 'n' : 's'}`,
      type: 'sanctum-arch',
      minX: archX - 0.9,
      maxX: archX + 2.5,
      minY: sanctumEntranceY - 2,
      maxY: sanctumEntranceY + 8,
      minZ: pZ - 1.15,
      maxZ: pZ + 1.15,
    });
  }

  // Vault archway lintel
  const vaultLintel = new THREE.Mesh(
    new THREE.BoxGeometry(4.4, 2.2, (SANCTUM_CONFIG.tunnelHalfWidth + 2.2) * 2),
    monolithMat
  );
  vaultLintel.position.set(archX + 1.4, sanctumEntranceY + 7.2, archZ);
  vaultLintel.castShadow = true;
  sanctumGroup.add(vaultLintel);
  solidHitMeshes.push(vaultLintel);

  const vaultTrim = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.34, SANCTUM_CONFIG.tunnelHalfWidth * 2 + 1.4),
    amberGlowMat
  );
  vaultTrim.position.set(archX - 0.72, sanctumEntranceY + 6.25, archZ);
  sanctumGroup.add(vaultTrim);

  // Descending Sloped Tunnel Ramp (x: 27.5 -> 41.5, y: sanctumEntranceY -> floorY)
  const rampDrop = sanctumEntranceY - SANCTUM_CONFIG.floorY;
  const rampLength = Math.hypot(tunnelLenX, rampDrop);
  const rampSlopeAngle = Math.atan2(rampDrop, tunnelLenX);
  const tunnelMidX = (SANCTUM_CONFIG.entranceX + SANCTUM_CONFIG.tunnelEndX) * 0.5;
  const tunnelMidY = (sanctumEntranceY + SANCTUM_CONFIG.floorY) * 0.5;

  const tunnelRamp = new THREE.Mesh(
    new THREE.BoxGeometry(rampLength + 1.2, 0.45, SANCTUM_CONFIG.tunnelHalfWidth * 2 + 0.8),
    chamberFloorMat
  );
  tunnelRamp.position.set(tunnelMidX, tunnelMidY - 0.22, archZ);
  tunnelRamp.rotation.z = -rampSlopeAngle;
  tunnelRamp.receiveShadow = true;
  sanctumGroup.add(tunnelRamp);
  solidHitMeshes.push(tunnelRamp);

  // Tunnel Side Walls (North & South) with glowing alien glyph textures
  for (const side of [-1, 1]) {
    const wallZ = archZ + side * (SANCTUM_CONFIG.tunnelHalfWidth + 0.45);
    const tWall = new THREE.Mesh(
      new THREE.BoxGeometry(tunnelLenX + 2.4, 9.6, 0.9),
      glyphWallMat
    );
    tWall.position.set(tunnelMidX, (sanctumEntranceY + SANCTUM_CONFIG.floorY) * 0.5 + 2.4, wallZ);
    tWall.receiveShadow = true;
    sanctumGroup.add(tWall);
    solidHitMeshes.push(tWall);

    // Collider along tunnel side wall
    addCollider(colliders, {
      id: `sanctum-tunnel-wall-${side < 0 ? 'n' : 's'}`,
      type: 'sanctum-wall',
      minX: SANCTUM_CONFIG.entranceX,
      maxX: SANCTUM_CONFIG.tunnelEndX + 0.4,
      minY: SANCTUM_CONFIG.floorY - 1,
      maxY: sanctumEntranceY + 6,
      minZ: wallZ - 0.5,
      maxZ: wallZ + 0.5,
    });
  }

  // Tunnel Ceiling Cover from portalHoleMaxX to tunnelEndX
  const coveredTunnelLen = SANCTUM_CONFIG.tunnelEndX - SANCTUM_CONFIG.portalHoleMaxX + 2.2;
  const tunnelCeiling = new THREE.Mesh(
    new THREE.BoxGeometry(coveredTunnelLen, 0.6, SANCTUM_CONFIG.tunnelHalfWidth * 2 + 1.8),
    monolithDarkMat
  );
  tunnelCeiling.position.set(
    (SANCTUM_CONFIG.portalHoleMaxX + SANCTUM_CONFIG.tunnelEndX) * 0.5,
    SANCTUM_CONFIG.ceilingY + 0.3,
    archZ
  );
  sanctumGroup.add(tunnelCeiling);
  solidHitMeshes.push(tunnelCeiling);

  // Subterranean Sanctum Main Chamber (24m x 24m: x in [41.5, 65.5], z in [4.0, 28.0])
  const chCenterX = (SANCTUM_CONFIG.tunnelEndX + SANCTUM_CONFIG.chamberMaxX) * 0.5; // 53.5
  const chSizeX = SANCTUM_CONFIG.chamberMaxX - SANCTUM_CONFIG.tunnelEndX; // 24
  const chSizeZ = SANCTUM_CONFIG.chamberHalfWidth * 2; // 24
  const chHeight = SANCTUM_CONFIG.ceilingY - SANCTUM_CONFIG.floorY; // 7.3
  const chMidY = (SANCTUM_CONFIG.ceilingY + SANCTUM_CONFIG.floorY) * 0.5;

  // Chamber Floor & Ceiling
  const chFloor = new THREE.Mesh(new THREE.BoxGeometry(chSizeX + 1.2, 0.6, chSizeZ + 1.2), chamberFloorMat);
  chFloor.position.set(chCenterX, SANCTUM_CONFIG.floorY - 0.3, archZ);
  chFloor.receiveShadow = true;
  sanctumGroup.add(chFloor);
  solidHitMeshes.push(chFloor);

  const chCeiling = new THREE.Mesh(new THREE.BoxGeometry(chSizeX + 1.2, 0.6, chSizeZ + 1.2), monolithDarkMat);
  chCeiling.position.set(chCenterX, SANCTUM_CONFIG.ceilingY + 0.3, archZ);
  sanctumGroup.add(chCeiling);
  solidHitMeshes.push(chCeiling);

  // Chamber Walls (North, South, East, plus West split around tunnel opening)
  const wallSpecs = [
    { id: 'sanctum-north', x: chCenterX, z: archZ - SANCTUM_CONFIG.chamberHalfWidth - 0.45, w: chSizeX + 1.4, d: 0.9 },
    { id: 'sanctum-south', x: chCenterX, z: archZ + SANCTUM_CONFIG.chamberHalfWidth + 0.45, w: chSizeX + 1.4, d: 0.9 },
    { id: 'sanctum-east', x: SANCTUM_CONFIG.chamberMaxX + 0.45, z: archZ, w: 0.9, d: chSizeZ + 1.4 },
    {
      id: 'sanctum-west-n',
      x: SANCTUM_CONFIG.tunnelEndX - 0.35,
      z: archZ - (SANCTUM_CONFIG.chamberHalfWidth + SANCTUM_CONFIG.tunnelHalfWidth) * 0.5,
      w: 0.9,
      d: SANCTUM_CONFIG.chamberHalfWidth - SANCTUM_CONFIG.tunnelHalfWidth,
    },
    {
      id: 'sanctum-west-s',
      x: SANCTUM_CONFIG.tunnelEndX - 0.35,
      z: archZ + (SANCTUM_CONFIG.chamberHalfWidth + SANCTUM_CONFIG.tunnelHalfWidth) * 0.5,
      w: 0.9,
      d: SANCTUM_CONFIG.chamberHalfWidth - SANCTUM_CONFIG.tunnelHalfWidth,
    },
  ];

  wallSpecs.forEach((ws) => {
    const wMesh = new THREE.Mesh(new THREE.BoxGeometry(ws.w, chHeight + 0.6, ws.d), glyphWallMat);
    wMesh.position.set(ws.x, chMidY, ws.z);
    wMesh.receiveShadow = true;
    sanctumGroup.add(wMesh);
    solidHitMeshes.push(wMesh);

    addCollider(colliders, {
      id: ws.id,
      type: 'sanctum-wall',
      minX: ws.x - ws.w * 0.5,
      maxX: ws.x + ws.w * 0.5,
      minY: SANCTUM_CONFIG.floorY - 0.5,
      maxY: SANCTUM_CONFIG.ceilingY + 1.0,
      minZ: ws.z - ws.d * 0.5,
      maxZ: ws.z + ws.d * 0.5,
    });
  });

  // 4 Interior Alien Glyph Pillars framing the central dais
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = chCenterX + sx * 7.2;
      const pz = archZ + sz * 7.2;
      const colMesh = new THREE.Mesh(new THREE.BoxGeometry(1.5, chHeight, 1.5), glyphWallMat);
      colMesh.position.set(px, chMidY, pz);
      colMesh.castShadow = true;
      colMesh.receiveShadow = true;
      sanctumGroup.add(colMesh);
      solidHitMeshes.push(colMesh);

      const trim = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.24, 1.62), cyanGlowMat);
      trim.position.set(px, SANCTUM_CONFIG.floorY + 1.1, pz);
      sanctumGroup.add(trim);

      addCollider(colliders, {
        id: `sanctum-pillar-${sx}-${sz}`,
        type: 'sanctum-pillar',
        minX: px - 0.85,
        maxX: px + 0.85,
        minY: SANCTUM_CONFIG.floorY - 0.5,
        maxY: SANCTUM_CONFIG.ceilingY + 0.5,
        minZ: pz - 0.85,
        maxZ: pz + 0.85,
      });
    }
  }

  // Stepped Central Octagonal Dais
  const daisLower = new THREE.Mesh(new THREE.CylinderGeometry(4.5, 5.0, 0.4, 8), monolithDarkMat);
  daisLower.position.set(chCenterX, SANCTUM_CONFIG.floorY + 0.2, archZ);
  daisLower.receiveShadow = true;
  sanctumGroup.add(daisLower);
  solidHitMeshes.push(daisLower);

  const daisUpper = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.6, 0.4, 8), chamberFloorMat);
  daisUpper.position.set(chCenterX, SANCTUM_CONFIG.floorY + 0.6, archZ);
  daisUpper.receiveShadow = true;
  sanctumGroup.add(daisUpper);
  solidHitMeshes.push(daisUpper);

  const daisRing = new THREE.Mesh(new THREE.TorusGeometry(3.35, 0.06, 8, 8), cyanGlowMat);
  daisRing.rotation.x = Math.PI / 2;
  daisRing.position.set(chCenterX, SANCTUM_CONFIG.floorY + 0.82, archZ);
  sanctumGroup.add(daisRing);

  // Animated Holographic Ring-World Orrery above the dais
  const orreryGroup = new THREE.Group();
  orreryGroup.position.set(chCenterX, SANCTUM_CONFIG.floorY + 3.45, archZ);
  sanctumGroup.add(orreryGroup);

  const orreryOuter = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.07, 10, 48), cyanGlowMat);
  orreryOuter.rotation.x = Math.PI * 0.36;
  orreryGroup.add(orreryOuter);

  const orreryInner = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.055, 10, 40), amberGlowMat);
  orreryInner.rotation.y = Math.PI * 0.28;
  orreryGroup.add(orreryInner);

  const orreryCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.62, 0), cyanGlowMat);
  orreryGroup.add(orreryCore);

  // Interior Subterranean Point Lights illuminating the alien glyph room & tunnel
  const sanctumCoreLight = new THREE.PointLight(0x00e5ff, 14, 34, 1.3);
  sanctumCoreLight.position.set(chCenterX, SANCTUM_CONFIG.floorY + 4.4, archZ);
  sanctumGroup.add(sanctumCoreLight);

  const sanctumAmberLight = new THREE.PointLight(0xffb300, 7, 22, 1.4);
  sanctumAmberLight.position.set(chCenterX + 4.5, SANCTUM_CONFIG.floorY + 2.8, archZ);
  sanctumGroup.add(sanctumAmberLight);

  const tunnelGuideLight = new THREE.PointLight(0x00e5ff, 8, 20, 1.4);
  tunnelGuideLight.position.set(tunnelMidX, tunnelMidY + 3.2, archZ);
  sanctumGroup.add(tunnelGuideLight);

  // 7. Three Battlefield Portals (Caldera Central Gate, Cryo West Spire, Void East Citadel)
  function createPortalArch(cfg) {
    const groundY = getTerrainHeight(cfg.x, cfg.z);
    const portalGroup = new THREE.Group();
    portalGroup.position.set(cfg.x, groundY, cfg.z);
    valleyRoot.add(portalGroup);

    const portalWidth = 9.0;
    const portalHeight = 10.0;
    const pylonHalfSpan = portalWidth * 0.5 + 1.9;
    const accentHex = cfg.color || 0x00e5ff;

    const accentTrimMat = new THREE.MeshStandardMaterial({
      color: accentHex,
      emissive: accentHex,
      emissiveIntensity: 1.5,
      roughness: 0.2,
    });

    for (const side of [-1, 1]) {
      const pylonGroup = new THREE.Group();
      pylonGroup.position.set(side * pylonHalfSpan, 0, 0);

      const tower = new THREE.Mesh(new THREE.BoxGeometry(3.8, 17.5, 4.4), monolithMat);
      tower.position.y = 8.4;
      tower.rotation.z = side * 0.08;
      tower.castShadow = true;
      tower.receiveShadow = true;
      pylonGroup.add(tower);
      solidHitMeshes.push(tower);

      const plinth = new THREE.Mesh(new THREE.BoxGeometry(5.2, 3.2, 5.8), monolithDarkMat);
      plinth.position.y = 1.3;
      plinth.castShadow = true;
      plinth.receiveShadow = true;
      pylonGroup.add(plinth);
      solidHitMeshes.push(plinth);

      const inlay = new THREE.Mesh(new THREE.BoxGeometry(0.32, 13.5, 0.38), accentTrimMat);
      inlay.position.set(-side * 1.75, 7.6, 1.9);
      inlay.rotation.z = side * 0.08;
      pylonGroup.add(inlay);

      const inlayBack = inlay.clone();
      inlayBack.position.z = -1.9;
      pylonGroup.add(inlayBack);

      portalGroup.add(pylonGroup);

      const worldX = cfg.x + side * pylonHalfSpan;
      addCollider(colliders, {
        id: `portal-${cfg.id}-pylon-${side < 0 ? 'l' : 'r'}`,
        type: 'gate-pylon',
        minX: worldX - 2.4,
        maxX: worldX + 2.4,
        minY: groundY - 0.5,
        maxY: groundY + 18,
        minZ: cfg.z - 2.7,
        maxZ: cfg.z + 2.7,
      });
    }

    const lintel = new THREE.Mesh(new THREE.BoxGeometry(portalWidth + 7.6, 2.8, 4.6), monolithDarkMat);
    lintel.position.set(0, portalHeight + 1.4, 0);
    lintel.castShadow = true;
    lintel.receiveShadow = true;
    portalGroup.add(lintel);
    solidHitMeshes.push(lintel);

    const crown = new THREE.Mesh(new THREE.BoxGeometry(portalWidth + 3.2, 1.2, 3.2), monolithMat);
    crown.position.set(0, portalHeight + 3.2, 0);
    crown.castShadow = true;
    portalGroup.add(crown);
    solidHitMeshes.push(crown);

    const lintelTrim = new THREE.Mesh(new THREE.BoxGeometry(portalWidth + 4.4, 0.3, 4.75), accentTrimMat);
    lintelTrim.position.set(0, portalHeight + 0.15, 0);
    portalGroup.add(lintelTrim);

    const barrierMat = new THREE.MeshBasicMaterial({
      color: accentHex,
      transparent: true,
      opacity: 0.32,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const barrierMesh = new THREE.Mesh(new THREE.PlaneGeometry(portalWidth, portalHeight), barrierMat);
    barrierMesh.position.set(0, portalHeight * 0.5, 0);
    portalGroup.add(barrierMesh);

    const scanMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.5,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const scanBar = new THREE.Mesh(new THREE.PlaneGeometry(portalWidth, 0.32), scanMat);
    scanBar.position.set(0, 2, 0.04);
    portalGroup.add(scanBar);

    const skyBeamMat = new THREE.MeshBasicMaterial({
      color: accentHex,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });
    const skyBeam = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 2.4, 140, 20, 1, true), skyBeamMat);
    skyBeam.position.set(0, 72, 0);
    skyBeam.visible = false;
    portalGroup.add(skyBeam);

    const ringMat = new THREE.MeshBasicMaterial({
      color: accentHex,
      transparent: true,
      opacity: 0.45,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const ringGeo = new THREE.RingGeometry(2.6, 3.8, 48);
    ringGeo.rotateX(-Math.PI / 2);
    const portalRing = new THREE.Mesh(ringGeo, ringMat);
    portalRing.position.set(0, 0.14, 0);
    portalGroup.add(portalRing);

    let unlocked = false;
    let unlockProgress = 0;

    return {
      id: cfg.id,
      label: cfg.label,
      targetZone: cfg.targetZone,
      position: new THREE.Vector3(cfg.x, groundY, cfg.z),
      setUnlocked(val) {
        unlocked = Boolean(val);
        if (unlocked) skyBeam.visible = true;
      },
      isUnlocked() {
        return unlocked;
      },
      update(dt, elapsed) {
        if (unlocked) {
          unlockProgress = Math.min(1, unlockProgress + dt * 1.25);
          // Shimmering open warp vortex
          barrierMesh.visible = true;
          barrierMesh.scale.y = 1;
          barrierMesh.position.y = portalHeight * 0.5;
          barrierMat.opacity = 0.42 + Math.sin(elapsed * 5.0) * 0.12;
          scanBar.visible = true;
          scanBar.position.y = (elapsed * 6.5) % portalHeight;
          scanMat.opacity = 0.72;

          skyBeam.visible = true;
          skyBeam.scale.set(1 + Math.sin(elapsed * 5.5) * 0.08, unlockProgress, 1);
          skyBeam.position.y = 70 * unlockProgress + 2;
          skyBeamMat.opacity = 0.34 * unlockProgress;

          ringMat.opacity = 0.8 + Math.sin(elapsed * 4.5) * 0.18;
          portalRing.scale.setScalar(1 + Math.sin(elapsed * 3.5) * 0.08);
        } else {
          unlockProgress = Math.max(0, unlockProgress - dt * 2.0);
          barrierMesh.visible = true;
          barrierMat.opacity = 0.16 + Math.sin(elapsed * 2.2) * 0.05;
          scanBar.visible = false;
          skyBeam.visible = false;
          ringMat.opacity = 0.25;
          portalRing.scale.setScalar(1);
        }
      },
    };
  }

  const portalControllers = {};
  for (const cfg of PORTAL_CONFIGS) {
    portalControllers[cfg.id] = createPortalArch(cfg);
  }
  const gateController = portalControllers.caldera || Object.values(portalControllers)[0];

  // 8. Closeable Split-Leaf Subterranean Alien Base Blast Door at SANCTUM_DOOR_POS
  const doorGroup = new THREE.Group();
  doorGroup.name = 'sanctum-blast-door';
  sanctumGroup.add(doorGroup);

  const doorSealMat = new THREE.MeshStandardMaterial({
    color: 0x00e5ff,
    emissive: 0x00e5ff,
    emissiveIntensity: 1.5,
    roughness: 0.2,
  });

  function buildDoorLeaf(side) {
    const leaf = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.72, chHeight, 3.7), glyphWallMat);
    body.castShadow = true;
    body.receiveShadow = true;
    leaf.add(body);
    solidHitMeshes.push(body);

    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.8, chHeight * 0.96, 0.24), monolithDarkMat);
    frame.position.z = -side * 1.75;
    leaf.add(frame);
    solidHitMeshes.push(frame);

    const seal = new THREE.Mesh(new THREE.BoxGeometry(0.84, chHeight * 0.85, 0.14), doorSealMat);
    seal.position.z = -side * 1.75;
    leaf.add(seal);

    leaf.position.set(SANCTUM_DOOR_POS.x, chMidY, SANCTUM_DOOR_POS.z + side * 5.65);
    doorGroup.add(leaf);
    return leaf;
  }

  const northDoorLeaf = buildDoorLeaf(-1);
  const southDoorLeaf = buildDoorLeaf(1);

  // Door Control Consoles (outside tunnel threshold & inside alien chamber)
  const consoleSpots = [
    { x: SANCTUM_DOOR_POS.x - 2.1, z: SANCTUM_DOOR_POS.z - 3.15 },
    { x: SANCTUM_DOOR_POS.x + 2.1, z: SANCTUM_DOOR_POS.z - 3.15 },
  ];
  consoleSpots.forEach((cs) => {
    const cy = getWalkableHeight(cs.x, cs.z, -2.0);
    const pedestal = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.3, 0.55), monolithDarkMat);
    pedestal.position.set(cs.x, cy + 0.65, cs.z);
    doorGroup.add(pedestal);
    solidHitMeshes.push(pedestal);

    const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), doorSealMat);
    orb.position.set(cs.x, cy + 1.52, cs.z);
    doorGroup.add(orb);
  });

  // Dynamic collider toggled when blast door slides shut
  const doorCollider = {
    id: 'sanctum-blast-door',
    type: 'sanctum-door',
    minX: SANCTUM_DOOR_POS.x - 0.5,
    maxX: SANCTUM_DOOR_POS.x + 0.5,
    minY: -999,
    maxY: -998,
    minZ: SANCTUM_DOOR_POS.z - SANCTUM_CONFIG.tunnelHalfWidth,
    maxZ: SANCTUM_DOOR_POS.z + SANCTUM_CONFIG.tunnelHalfWidth,
    center: new THREE.Vector3(SANCTUM_DOOR_POS.x, chMidY, SANCTUM_DOOR_POS.z),
    radius: 3.8,
  };
  colliders.push(doorCollider);

  let doorClosed = false;
  let doorCloseProgress = 0;

  const sanctumDoorController = {
    position: new THREE.Vector3(SANCTUM_DOOR_POS.x, SANCTUM_CONFIG.floorY, SANCTUM_DOOR_POS.z),
    isClosed() {
      return doorClosed;
    },
    setClosed(val) {
      doorClosed = Boolean(val);
    },
    toggle() {
      doorClosed = !doorClosed;
      return doorClosed;
    },
    reset() {
      doorClosed = false;
      doorCloseProgress = 0;
      doorCollider.minY = -999;
      doorCollider.maxY = -998;
    },
    canInteract(playerPos) {
      if (!playerPos) return false;
      const dist = Math.hypot(playerPos.x - SANCTUM_DOOR_POS.x, playerPos.z - SANCTUM_DOOR_POS.z);
      return dist <= 5.5 && playerPos.y < 0.8;
    },
    getPosition() {
      return this.position.clone();
    },
    update(dt) {
      const target = doorClosed ? 1 : 0;
      doorCloseProgress = THREE.MathUtils.lerp(doorCloseProgress, target, Math.min(1, dt * 6.5));
      if (Math.abs(doorCloseProgress - target) < 0.005) {
        doorCloseProgress = target;
      }

      // Slide leaves from ±5.65m (open pockets) to ±1.85m (sealed center)
      const offset = THREE.MathUtils.lerp(5.65, 1.85, doorCloseProgress);
      northDoorLeaf.position.z = SANCTUM_DOOR_POS.z - offset;
      southDoorLeaf.position.z = SANCTUM_DOOR_POS.z + offset;

      if (doorCloseProgress > 0.35) {
        doorCollider.minY = SANCTUM_CONFIG.floorY - 0.5;
        doorCollider.maxY = SANCTUM_CONFIG.ceilingY + 0.5;
        doorSealMat.color.setHex(0xff5522);
        doorSealMat.emissive.setHex(0xff4411);
      } else {
        doorCollider.minY = -999;
        doorCollider.maxY = -998;
        doorSealMat.color.setHex(0x00e5ff);
        doorSealMat.emissive.setHex(0x00e5ff);
      }
    },
  };

  return {
    valleyRoot,
    skyMesh,
    lights: { hemiLight, sunLight, cyanFill },
    colliders,
    solidHitMeshes,
    portalControllers,
    gateController,
    sanctumDoorController,
    getWalkableHeight,
    getCeilingHeight,
    update(dt, elapsed) {
      for (const mat of energyMaterials) {
        if (mat.emissiveIntensity !== undefined) {
          mat.emissiveIntensity = 0.95 + Math.sin(elapsed * 2.8) * 0.15;
        }
      }
      for (const pc of Object.values(portalControllers)) {
        pc.update(dt, elapsed);
      }
      sanctumDoorController.update(dt, elapsed);
      orreryOuter.rotation.z = elapsed * 0.55;
      orreryOuter.rotation.y = elapsed * 0.25;
      orreryInner.rotation.x = -elapsed * 0.85;
      orreryInner.rotation.z = elapsed * 0.4;
      orreryCore.rotation.y = elapsed * 1.1;
      orreryCore.position.y = Math.sin(elapsed * 2.1) * 0.22;
    },
  };
}
