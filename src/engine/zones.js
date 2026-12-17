import * as THREE from 'three';

function addCollider(colliders, { id, type, minX, maxX, minY, maxY, minZ, maxZ }) {
  colliders.push({
    id,
    type,
    minX,
    maxX,
    minY,
    maxY,
    minZ,
    maxZ,
    center: new THREE.Vector3((minX + maxX) * 0.5, (minY + maxY) * 0.5, (minZ + maxZ) * 0.5),
    radius: Math.hypot((maxX - minX) * 0.5, (maxY - minY) * 0.5, (maxZ - minZ) * 0.5),
  });
}

function makeNameplateSprite(title, subtitle, accentHexStr) {
  if (typeof document === 'undefined') {
    return new THREE.Object3D();
  }
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 140;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = 'rgba(6, 18, 30, 0.86)';
    ctx.strokeStyle = accentHexStr;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(12, 12, 488, 116, 14);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = accentHexStr;
    ctx.font = 'bold 42px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(title, 256, 66);

    ctx.fillStyle = '#d8f4ff';
    ctx.font = 'bold 24px system-ui, -apple-system, sans-serif';
    ctx.fillText(subtitle, 256, 104);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(2.4, 0.66, 1);
  return sprite;
}

function buildPortalPad(root, colliders, solidHitMeshes, { x, y, z, colorHex, label }) {
  const group = new THREE.Group();
  group.position.set(x, y, z);
  root.add(group);

  const frameMat = new THREE.MeshStandardMaterial({
    color: 0x33404d,
    metalness: 0.78,
    roughness: 0.28,
  });
  const glowMat = new THREE.MeshStandardMaterial({
    color: colorHex,
    emissive: colorHex,
    emissiveIntensity: 1.6,
    roughness: 0.2,
  });

  for (const side of [-1, 1]) {
    const pylon = new THREE.Mesh(new THREE.BoxGeometry(1.4, 7.5, 1.8), frameMat);
    pylon.position.set(side * 3.8, 3.75, 0);
    pylon.castShadow = true;
    group.add(pylon);
    solidHitMeshes.push(pylon);

    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.2, 6.2, 0.25), glowMat);
    strip.position.set(side * 3.05, 3.6, 0.8);
    group.add(strip);

    addCollider(colliders, {
      id: `ext-pylon-${label}-${side}`,
      type: 'portal-pylon',
      minX: x + side * 3.8 - 0.75,
      maxX: x + side * 3.8 + 0.75,
      minY: y,
      maxY: y + 7.5,
      minZ: z - 0.95,
      maxZ: z + 0.95,
    });
  }

  const lintel = new THREE.Mesh(new THREE.BoxGeometry(9.4, 1.2, 2.0), frameMat);
  lintel.position.set(0, 7.6, 0);
  group.add(lintel);
  solidHitMeshes.push(lintel);

  const vortexMat = new THREE.MeshBasicMaterial({
    color: colorHex,
    transparent: true,
    opacity: 0.48,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const vortex = new THREE.Mesh(new THREE.PlaneGeometry(6.2, 6.8), vortexMat);
  vortex.position.set(0, 3.5, 0);
  group.add(vortex);

  const padRingMat = new THREE.MeshBasicMaterial({
    color: colorHex,
    transparent: true,
    opacity: 0.75,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const padRing = new THREE.Mesh(new THREE.RingGeometry(2.2, 3.1, 40), padRingMat);
  padRing.rotation.x = -Math.PI / 2;
  padRing.position.y = 0.1;
  group.add(padRing);

  return {
    position: new THREE.Vector3(x, y, z),
    vortexMat,
    padRingMat,
    padRing,
    vortex,
  };
}

function buildCalderaZone(textures) {
  const root = new THREE.Group();
  root.name = 'zone-caldera';
  root.visible = false;
  const colliders = [];
  const solidHitMeshes = [];

  const getHeight = (x, z) => {
    const r = Math.hypot(x, z);
    const rim = Math.max(0, (r - 44) / 24);
    const base =
      Math.sin(x * 0.09) * Math.cos(z * 0.08) * 1.1 +
      Math.cos(x * 0.16 - z * 0.11) * 0.5 +
      rim * rim * 18.0;
    // Flatten spawn (0, 36) & portal (0, -42)
    const dSpawn = Math.hypot(x, z - 36);
    const dPortal = Math.hypot(x, z + 42);
    const flat = Math.max(Math.max(0, 1 - dSpawn / 12), Math.max(0, 1 - dPortal / 12));
    return base * (1 - flat * 0.85) + 0.4 * (flat * 0.85);
  };

  // Scorched obsidian basalt floor
  const geo = new THREE.PlaneGeometry(150, 150, 64, 64);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    pos.setY(i, getHeight(pos.getX(i), pos.getZ(i)));
  }
  geo.computeVertexNormals();

  const floorMat = new THREE.MeshStandardMaterial({
    map: textures.monolithColor || null,
    normalMap: textures.terrainNormal || null,
    color: 0x3b2420,
    roughness: 0.82,
    metalness: 0.22,
  });
  const floor = new THREE.Mesh(geo, floorMat);
  floor.receiveShadow = true;
  root.add(floor);
  solidHitMeshes.push(floor);

  // Glowing molten lava river plane beneath low dips
  const lavaMat = new THREE.MeshBasicMaterial({
    color: 0xff4800,
    transparent: true,
    opacity: 0.92,
  });
  const lavaPlane = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), lavaMat);
  lavaPlane.rotation.x = -Math.PI / 2;
  lavaPlane.position.y = -0.55;
  root.add(lavaPlane);

  // Jagged obsidian spires & volcanic cover rocks
  const rockMat = new THREE.MeshStandardMaterial({
    color: 0x24191b,
    metalness: 0.45,
    roughness: 0.65,
  });
  const magmaGlowMat = new THREE.MeshStandardMaterial({
    color: 0xff6a00,
    emissive: 0xff4500,
    emissiveIntensity: 1.9,
  });

  const rockSpots = [
    { x: -12, z: 16, w: 4.5, h: 1.8, d: 2.2 },
    { x: 12, z: 14, w: 4.5, h: 1.8, d: 2.2 },
    { x: -20, z: -4, w: 4.8, h: 2.0, d: 2.4 },
    { x: 20, z: -6, w: 4.8, h: 2.0, d: 2.4 },
    { x: -8, z: -22, w: 4.2, h: 1.8, d: 2.0 },
    { x: 9, z: -24, w: 4.2, h: 1.8, d: 2.0 },
  ];
  rockSpots.forEach((rk, i) => {
    const gy = getHeight(rk.x, rk.z);
    const mesh = new THREE.Mesh(new THREE.DodecahedronGeometry(rk.w * 0.45, 0), rockMat);
    mesh.scale.set(1.2, rk.h / (rk.w * 0.45), 0.75);
    mesh.position.set(rk.x, gy + rk.h * 0.4, rk.z);
    mesh.castShadow = true;
    root.add(mesh);
    solidHitMeshes.push(mesh);
    addCollider(colliders, {
      id: `caldera-rock-${i}`,
      type: 'cover',
      minX: rk.x - rk.w * 0.45,
      maxX: rk.x + rk.w * 0.45,
      minY: gy - 1,
      maxY: gy + rk.h + 0.5,
      minZ: rk.z - rk.d * 0.5,
      maxZ: rk.z + rk.d * 0.5,
    });
  });

  // Ring of towering volcanic obsidian monoliths
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const x = Math.cos(a) * 44;
    const z = Math.sin(a) * 44;
    const gy = getHeight(x, z) - 1;
    const h = 22 + (i % 3) * 8;
    const spire = new THREE.Mesh(new THREE.ConeGeometry(3.8, h, 5), rockMat);
    spire.position.set(x, gy + h * 0.5, z);
    spire.rotation.z = Math.cos(a) * 0.14;
    root.add(spire);

    const vein = new THREE.Mesh(new THREE.BoxGeometry(0.35, h * 0.6, 0.35), magmaGlowMat);
    vein.position.set(x * 0.94, gy + h * 0.35, z * 0.94);
    root.add(vein);
  }

  // Rising ember particles
  const embers = [];
  const emberGeo = new THREE.BoxGeometry(0.14, 0.14, 0.14);
  const emberMat = new THREE.MeshBasicMaterial({ color: 0xffaa22 });
  for (let i = 0; i < 36; i++) {
    const e = new THREE.Mesh(emberGeo, emberMat);
    e.position.set((Math.random() - 0.5) * 65, Math.random() * 14, (Math.random() - 0.5) * 65);
    root.add(e);
    embers.push({ mesh: e, speed: 1.8 + Math.random() * 2.5, phase: Math.random() * 10 });
  }

  const portalY = getHeight(0, -42);
  const extractionPortal = buildPortalPad(root, colliders, solidHitMeshes, {
    x: 0,
    y: portalY,
    z: -42,
    colorHex: 0x00e5ff,
    label: 'caldera-mothership',
  });

  return {
    id: 'caldera',
    name: 'OBSIDIAN LAVA CALDERA',
    subtitle: 'SECTOR 04-A // PYRO CLADE STRONGHOLD',
    root,
    colliders,
    solidHitMeshes,
    spawnPoint: new THREE.Vector3(0, getHeight(0, 36), 36),
    spawnYaw: 0,
    worldRadius: 56,
    gravity: -24.0,
    fogColor: 0x441a0d,
    fogDensity: 0.011,
    skyColor: 0x260c07,
    sunColor: 0xff9d5c,
    hemiSky: 0xff8844,
    hemiGround: 0x3a1208,
    extractionPortal,
    returnPortal: null,
    interactables: [],
    getWalkableHeight: (x, z) => getHeight(x, z),
    getCeilingHeight: () => Infinity,
    update(dt, elapsed) {
      lavaMat.color.setRGB(1.0, 0.28 + Math.sin(elapsed * 2.4) * 0.08, 0.02);
      extractionPortal.vortexMat.opacity = 0.44 + Math.sin(elapsed * 4.5) * 0.14;
      extractionPortal.padRing.scale.setScalar(1 + Math.sin(elapsed * 3.0) * 0.06);
      for (const em of embers) {
        em.mesh.position.y += em.speed * dt;
        em.mesh.position.x += Math.sin(elapsed * 2 + em.phase) * 0.6 * dt;
        if (em.mesh.position.y > 16) em.mesh.position.y = 0.2;
      }
    },
  };
}

function buildCryoZone(textures) {
  const root = new THREE.Group();
  root.name = 'zone-cryo';
  root.visible = false;
  const colliders = [];
  const solidHitMeshes = [];

  const getTerrainY = (x, z) => {
    const r = Math.hypot(x, z);
    const rim = Math.max(0, (r - 44) / 24);
    const wave = Math.sin(x * 0.08) * Math.cos(z * 0.07) * 1.3 + rim * rim * 19.0;
    // Ice ravine dip under central bridge (z: -12..12)
    const dip = Math.max(0, 1 - Math.abs(z) / 14) * Math.max(0, 1 - Math.abs(x) / 22) * 2.6;
    const dSpawn = Math.hypot(x, z - 36);
    const dPortal = Math.hypot(x, z + 42);
    const flat = Math.max(Math.max(0, 1 - dSpawn / 12), Math.max(0, 1 - dPortal / 12));
    return (wave - dip) * (1 - flat * 0.85) + 0.4 * (flat * 0.85);
  };

  const getWalkableHeight = (x, z) => {
    const ty = getTerrainY(x, z);
    // Frozen hard-light bridge across central ice ravine (x in [-2.6, 2.6], z in [-14, 14])
    if (Math.abs(x) <= 2.6 && Math.abs(z) <= 14) {
      return Math.max(ty, 1.4);
    }
    return ty;
  };

  const geo = new THREE.PlaneGeometry(150, 150, 64, 64);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    pos.setY(i, getTerrainY(pos.getX(i), pos.getZ(i)));
  }
  geo.computeVertexNormals();

  const snowMat = new THREE.MeshStandardMaterial({
    normalMap: textures.terrainNormal || null,
    color: 0xcbeeff,
    roughness: 0.42,
    metalness: 0.15,
  });
  const floor = new THREE.Mesh(geo, snowMat);
  floor.receiveShadow = true;
  root.add(floor);
  solidHitMeshes.push(floor);

  // Ice crystals & frozen cover blocks
  const iceMat = new THREE.MeshStandardMaterial({
    color: 0x7ef2ff,
    emissive: 0x166488,
    emissiveIntensity: 0.45,
    transparent: true,
    opacity: 0.78,
    roughness: 0.12,
    metalness: 0.25,
  });

  // Frozen central hard-light bridge
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.28, 28), iceMat);
  bridge.position.set(0, 1.26, 0);
  root.add(bridge);
  solidHitMeshes.push(bridge);

  const iceCover = [
    { x: -12, z: 16 },
    { x: 12, z: 14 },
    { x: -18, z: -8 },
    { x: 18, z: -10 },
    { x: -10, z: -26 },
    { x: 11, z: -24 },
  ];
  iceCover.forEach((c, idx) => {
    const gy = getTerrainY(c.x, c.z);
    const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(2.1, 0), iceMat);
    crystal.scale.set(1.4, 0.9, 0.7);
    crystal.position.set(c.x, gy + 1.0, c.z);
    root.add(crystal);
    solidHitMeshes.push(crystal);
    addCollider(colliders, {
      id: `cryo-ice-${idx}`,
      type: 'cover',
      minX: c.x - 2.3,
      maxX: c.x + 2.3,
      minY: gy - 1,
      maxY: gy + 2.8,
      minZ: c.z - 1.3,
      maxZ: c.z + 1.3,
    });
  });

  // Towering glacier spires around perimeter
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const x = Math.cos(a) * 46;
    const z = Math.sin(a) * 46;
    const h = 24 + (i % 4) * 7;
    const spire = new THREE.Mesh(new THREE.ConeGeometry(3.5, h, 6), iceMat);
    spire.position.set(x, getTerrainY(x, z) + h * 0.45, z);
    root.add(spire);
  }

  // Shimmering overhead aurora ribbon
  const auroraMat = new THREE.MeshBasicMaterial({
    color: 0x38ffda,
    transparent: true,
    opacity: 0.28,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const aurora = new THREE.Mesh(new THREE.TorusGeometry(42, 3.2, 8, 48, Math.PI * 1.15), auroraMat);
  aurora.position.set(0, 34, -10);
  aurora.rotation.x = Math.PI * 0.35;
  root.add(aurora);

  const portalY = getTerrainY(0, -42);
  const extractionPortal = buildPortalPad(root, colliders, solidHitMeshes, {
    x: 0,
    y: portalY,
    z: -42,
    colorHex: 0x00e5ff,
    label: 'cryo-mothership',
  });

  return {
    id: 'cryo',
    name: 'CRYO GLACIER SPIRE',
    subtitle: 'SECTOR 04-B // SUB-ZERO CRYOSPHERE',
    root,
    colliders,
    solidHitMeshes,
    spawnPoint: new THREE.Vector3(0, getWalkableHeight(0, 36), 36),
    spawnYaw: 0,
    worldRadius: 56,
    gravity: -24.0,
    fogColor: 0x26546e,
    fogDensity: 0.0095,
    skyColor: 0x16364d,
    sunColor: 0xdff6ff,
    hemiSky: 0x99e6ff,
    hemiGround: 0x264860,
    extractionPortal,
    returnPortal: null,
    interactables: [],
    getWalkableHeight,
    getCeilingHeight: () => Infinity,
    update(dt, elapsed) {
      aurora.rotation.z = Math.sin(elapsed * 0.35) * 0.14;
      auroraMat.opacity = 0.22 + Math.sin(elapsed * 1.8) * 0.07;
      extractionPortal.vortexMat.opacity = 0.44 + Math.sin(elapsed * 4.5) * 0.14;
      extractionPortal.padRing.scale.setScalar(1 + Math.sin(elapsed * 3.0) * 0.06);
    },
  };
}

function buildVoidZone(textures) {
  const root = new THREE.Group();
  root.name = 'zone-void';
  root.visible = false;
  const colliders = [];
  const solidHitMeshes = [];

  const platMat = new THREE.MeshStandardMaterial({
    map: textures.glyphWallColor || textures.monolithColor || null,
    normalMap: textures.glyphWallNormal || null,
    color: 0x5c3d82,
    metalness: 0.72,
    roughness: 0.3,
  });
  const walkMat = new THREE.MeshStandardMaterial({
    color: 0xb85cff,
    emissive: 0x8b2eff,
    emissiveIntensity: 1.0,
    transparent: true,
    opacity: 0.76,
    roughness: 0.15,
  });

  // Floating islands + bridges
  const platforms = [
    { minX: -12, maxX: 12, minZ: 20, maxZ: 42, y: 0 }, // South spawn deck
    { minX: -24, maxX: 24, minZ: -20, maxZ: 12, y: 0.6 }, // Central arena
    { minX: -4, maxX: 4, minZ: 11, maxZ: 21, y: 0.3 }, // South bridge
    { minX: -4, maxX: 4, minZ: -32, maxZ: -19, y: 1.0 }, // North bridge
    { minX: -14, maxX: 14, minZ: -52, maxZ: -30, y: 1.4 }, // Extraction citadel
    { minX: -36, maxX: -22, minZ: -14, maxZ: 6, y: 1.8 }, // West flank island
    { minX: 22, maxX: 36, minZ: -14, maxZ: 6, y: 1.8 }, // East flank island
  ];

  platforms.forEach((p, idx) => {
    const w = p.maxX - p.minX;
    const d = p.maxZ - p.minZ;
    const cx = (p.minX + p.maxX) * 0.5;
    const cz = (p.minZ + p.maxZ) * 0.5;
    const isBridge = idx === 2 || idx === 3;
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(w, isBridge ? 0.35 : 2.4, d),
      isBridge ? walkMat : platMat
    );
    mesh.position.set(cx, p.y - (isBridge ? 0.18 : 1.2), cz);
    mesh.receiveShadow = true;
    root.add(mesh);
    solidHitMeshes.push(mesh);
  });

  // Void cover pillars on central arena
  const pillarCoords = [
    { x: -12, z: 2 },
    { x: 12, z: 2 },
    { x: -12, z: -12 },
    { x: 12, z: -12 },
  ];
  pillarCoords.forEach((pc, idx) => {
    const pil = new THREE.Mesh(new THREE.BoxGeometry(2.4, 3.2, 2.4), platMat);
    pil.position.set(pc.x, 0.6 + 1.6, pc.z);
    root.add(pil);
    solidHitMeshes.push(pil);
    addCollider(colliders, {
      id: `void-pil-${idx}`,
      type: 'cover',
      minX: pc.x - 1.25,
      maxX: pc.x + 1.25,
      minY: 0,
      maxY: 4.0,
      minZ: pc.z - 1.25,
      maxZ: pc.z + 1.25,
    });
  });

  // Rotating giant cosmic rings in the Void sky
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xd48aff,
    transparent: true,
    opacity: 0.48,
    blending: THREE.AdditiveBlending,
  });
  const bigRingA = new THREE.Mesh(new THREE.TorusGeometry(46, 0.45, 8, 64), ringMat);
  bigRingA.position.set(0, 14, -10);
  bigRingA.rotation.x = Math.PI * 0.32;
  root.add(bigRingA);

  const bigRingB = new THREE.Mesh(new THREE.TorusGeometry(34, 0.35, 8, 56), ringMat);
  bigRingB.position.set(0, 14, -10);
  bigRingB.rotation.y = Math.PI * 0.4;
  root.add(bigRingB);

  // Starfield abyss particles
  const starGeo = new THREE.BufferGeometry();
  const starCount = 450;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    starPos[i * 3] = (Math.random() - 0.5) * 260;
    starPos[i * 3 + 1] = (Math.random() - 0.5) * 160;
    starPos[i * 3 + 2] = (Math.random() - 0.5) * 260;
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xe8ccff, size: 0.65 }));
  root.add(stars);

  const getWalkableHeight = (x, z) => {
    let best = -28;
    for (const p of platforms) {
      if (x >= p.minX && x <= p.maxX && z >= p.minZ && z <= p.maxZ) {
        if (p.y > best) best = p.y;
      }
    }
    return best;
  };

  const extractionPortal = buildPortalPad(root, colliders, solidHitMeshes, {
    x: 0,
    y: 1.4,
    z: -42,
    colorHex: 0x00e5ff,
    label: 'void-mothership',
  });

  return {
    id: 'void',
    name: 'AETHER VOID CITADEL',
    subtitle: 'SECTOR 04-C // LOW-GRAVITY ANOMALY',
    root,
    colliders,
    solidHitMeshes,
    spawnPoint: new THREE.Vector3(0, 0, 34),
    spawnYaw: 0,
    worldRadius: 56,
    gravity: -13.5, // Low-gravity jumps!
    fogColor: 0x1b1033,
    fogDensity: 0.008,
    skyColor: 0x0b051a,
    sunColor: 0xd9a8ff,
    hemiSky: 0xb680ff,
    hemiGround: 0x200d38,
    extractionPortal,
    returnPortal: null,
    interactables: [],
    getWalkableHeight,
    getCeilingHeight: () => Infinity,
    update(dt, elapsed) {
      bigRingA.rotation.z = elapsed * 0.18;
      bigRingB.rotation.x = -elapsed * 0.24;
      extractionPortal.vortexMat.opacity = 0.44 + Math.sin(elapsed * 4.5) * 0.14;
      extractionPortal.padRing.scale.setScalar(1 + Math.sin(elapsed * 3.0) * 0.06);
    },
  };
}

/**
 * Builds an articulated humanoid AI robot ("CLAUDE" or "GEMINI") inside the Mothership.
 */
function buildShipAIRobot({
  id,
  name,
  role,
  primaryHex,
  accentHex,
  glowHexStr,
  homePos,
  patrolTarget,
  celebratePos,
  dialogueLines,
  congratulationLine,
}) {
  const root = new THREE.Group();
  root.position.copy(homePos);

  const primaryMat = new THREE.MeshStandardMaterial({
    color: primaryHex,
    metalness: 0.68,
    roughness: 0.28,
  });
  const chassisMat = new THREE.MeshStandardMaterial({
    color: 0x2a333d,
    metalness: 0.78,
    roughness: 0.3,
  });
  const glowMat = new THREE.MeshStandardMaterial({
    color: accentHex,
    emissive: accentHex,
    emissiveIntensity: 1.9,
    roughness: 0.15,
  });

  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  // Legs
  const leftLeg = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.78, 0.2), chassisMat);
  leftLeg.position.set(-0.18, 0.39, 0);
  const rightLeg = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.78, 0.2), chassisMat);
  rightLeg.position.set(0.18, 0.39, 0);
  bodyPivot.add(leftLeg, rightLeg);

  // Torso & glowing AI core emblem
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.66, 0.36), primaryMat);
  torso.position.set(0, 1.12, 0);
  bodyPivot.add(torso);

  const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.12, 0), glowMat);
  core.position.set(0, 1.15, 0.19);
  bodyPivot.add(core);

  // Head + visor optics
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 1.62, 0);
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.3, 0.34), primaryMat);
  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.1, 0.06), glowMat);
  visor.position.set(0, 0.02, 0.17);
  headPivot.add(head, visor);
  bodyPivot.add(headPivot);

  // Articulated arms for typing / scanning
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-0.38, 1.38, 0);
  const leftArmMesh = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.56, 0.16), chassisMat);
  leftArmMesh.position.set(0, -0.25, 0.12);
  leftArmMesh.rotation.x = -0.65;
  leftArmPivot.add(leftArmMesh);
  bodyPivot.add(leftArmPivot);

  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0.38, 1.38, 0);
  const rightArmMesh = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.56, 0.16), chassisMat);
  rightArmMesh.position.set(0, -0.25, 0.12);
  rightArmMesh.rotation.x = -0.65;
  rightArmPivot.add(rightArmMesh);
  bodyPivot.add(rightArmPivot);

  // Holographic overhead nameplate
  const nameplate = makeNameplateSprite(name, role, glowHexStr);
  nameplate.position.set(0, 2.35, 0);
  root.add(nameplate);

  let dialogueIdx = 0;
  let celebrating = false;

  return {
    id,
    name,
    role,
    accentHexStr: glowHexStr,
    root,
    homePos: homePos.clone(),
    patrolTarget: patrolTarget.clone(),
    celebratePos: (celebratePos || patrolTarget).clone(),
    phase: id === 'robot-claude' ? 0 : 2.4,
    setCelebrationMode(val) {
      celebrating = Boolean(val);
    },
    getCongratulationLine() {
      return congratulationLine || `${name}: Mission complete, Spartan!`;
    },
    getNextDialogue() {
      const line = dialogueLines[dialogueIdx % dialogueLines.length];
      dialogueIdx += 1;
      return line;
    },
    update(dt, elapsed) {
      if (celebrating) {
        // Walk to center-front welcome line facing the arriving Spartan (+Z) and wave arms in celebration
        const dxC = this.celebratePos.x - root.position.x;
        const dzC = this.celebratePos.z - root.position.z;
        const distC = Math.hypot(dxC, dzC);
        root.position.lerp(this.celebratePos, Math.min(1, dt * 3.0));
        if (distC > 0.15) {
          root.rotation.y = Math.atan2(dxC, dzC);
          const stride = Math.sin(elapsed * 7.5) * 0.4;
          leftLeg.rotation.x = stride;
          rightLeg.rotation.x = -stride;
        } else {
          root.rotation.y = THREE.MathUtils.lerp(root.rotation.y, 0, dt * 5);
          leftLeg.rotation.x = 0;
          rightLeg.rotation.x = 0;
        }
        // Cheerful raised-arm wave & pulsing core
        leftArmPivot.rotation.x = -2.2 + Math.sin(elapsed * 8.0 + this.phase) * 0.45;
        rightArmPivot.rotation.x = -2.2 + Math.cos(elapsed * 8.0 + this.phase) * 0.45;
        headPivot.rotation.y = Math.sin(elapsed * 2.2) * 0.2;
        core.rotation.y = elapsed * 4.0;
        glowMat.emissiveIntensity = 2.6 + Math.sin(elapsed * 6.0) * 0.6;
        return;
      }

      glowMat.emissiveIntensity = 1.9;
      // Smoothly cycle between working at terminal & inspecting the Bridge table
      const cycle = (Math.sin(elapsed * 0.28 + this.phase) + 1) * 0.5;
      const moveWeight = Math.max(0, Math.min(1, (cycle - 0.35) / 0.3));
      const targetPos = new THREE.Vector3().lerpVectors(this.homePos, this.patrolTarget, moveWeight);

      const dx = targetPos.x - root.position.x;
      const dz = targetPos.z - root.position.z;
      const moving = Math.hypot(dx, dz) > 0.08;
      root.position.lerp(targetPos, Math.min(1, dt * 2.2));

      if (moving) {
        const targetYaw = Math.atan2(dx, dz);
        root.rotation.y = targetYaw;
        const stride = Math.sin(elapsed * 6.5) * 0.38;
        leftLeg.rotation.x = stride;
        rightLeg.rotation.x = -stride;
      } else {
        // Face console/bridge and animate typing/scanning hands
        root.rotation.y = THREE.MathUtils.lerp(root.rotation.y, moveWeight > 0.5 ? 0 : Math.PI, dt * 4);
        leftLeg.rotation.x = 0;
        rightLeg.rotation.x = 0;
      }

      leftArmPivot.rotation.x = Math.sin(elapsed * 9.0 + this.phase) * 0.24;
      rightArmPivot.rotation.x = Math.cos(elapsed * 9.0 + this.phase) * 0.24;
      headPivot.rotation.y = Math.sin(elapsed * 1.4 + this.phase) * 0.28;
      core.rotation.y = elapsed * 2.2;
    },
  };
}

function buildMothershipZone(textures) {
  const root = new THREE.Group();
  root.name = 'zone-mothership';
  root.visible = false;
  const colliders = [];
  const solidHitMeshes = [];

  const FLOOR_Y = 0;
  const CEILING_Y = 9.5;
  const MIN_X = -24;
  const MAX_X = 24;
  const MIN_Z = -30;
  const MAX_Z = 22;

  const hullMat = new THREE.MeshStandardMaterial({
    map: textures.monolithColor || null,
    normalMap: textures.monolithNormal || null,
    color: 0xaabccc,
    metalness: 0.72,
    roughness: 0.28,
  });
  const darkHullMat = new THREE.MeshStandardMaterial({
    color: 0x222c36,
    metalness: 0.78,
    roughness: 0.32,
  });
  const floorMat = new THREE.MeshStandardMaterial({
    map: textures.chamberFloorColor || textures.monolithColor || null,
    color: 0xb8ccd8,
    metalness: 0.55,
    roughness: 0.35,
  });
  const cyanMat = new THREE.MeshStandardMaterial({
    color: 0x00e5ff,
    emissive: 0x00e5ff,
    emissiveIntensity: 1.5,
  });
  const amberMat = new THREE.MeshStandardMaterial({
    color: 0xffb300,
    emissive: 0xffb300,
    emissiveIntensity: 1.5,
  });

  // Main Starship Deck Floor & Ceiling
  const deckW = MAX_X - MIN_X;
  const deckD = MAX_Z - MIN_Z;
  const centerZ = (MIN_Z + MAX_Z) * 0.5;

  const floor = new THREE.Mesh(new THREE.BoxGeometry(deckW + 2, 0.6, deckD + 2), floorMat);
  floor.position.set(0, -0.3, centerZ);
  floor.receiveShadow = true;
  root.add(floor);
  solidHitMeshes.push(floor);

  const ceiling = new THREE.Mesh(new THREE.BoxGeometry(deckW + 2, 0.6, deckD + 2), darkHullMat);
  ceiling.position.set(0, CEILING_Y + 0.3, centerZ);
  root.add(ceiling);
  solidHitMeshes.push(ceiling);

  // Structural Overhead Hull Ribs + Ceiling Strip Lights
  for (let z = -24; z <= 18; z += 8) {
    const rib = new THREE.Mesh(new THREE.BoxGeometry(deckW, 0.6, 0.8), hullMat);
    rib.position.set(0, CEILING_Y - 0.3, z);
    root.add(rib);

    const lightStrip = new THREE.Mesh(new THREE.BoxGeometry(deckW * 0.72, 0.12, 0.25), cyanMat);
    lightStrip.position.set(0, CEILING_Y - 0.62, z);
    root.add(lightStrip);
  }

  // Outer Hull Walls (West, East, South, plus North Bridge window wall)
  const walls = [
    { id: 'ship-w', x: MIN_X - 0.5, z: centerZ, w: 1, d: deckD },
    { id: 'ship-e', x: MAX_X + 0.5, z: centerZ, w: 1, d: deckD },
    { id: 'ship-s', x: 0, z: MAX_Z + 0.5, w: deckW, d: 1 },
    { id: 'ship-n-low', x: 0, z: MIN_Z - 0.5, w: deckW, d: 1, h: 2.2, y: 1.1 },
    { id: 'ship-n-top', x: 0, z: MIN_Z - 0.5, w: deckW, d: 1, h: 2.5, y: 8.25 },
  ];
  walls.forEach((w) => {
    const h = w.h || CEILING_Y;
    const y = w.y || h * 0.5;
    const m = new THREE.Mesh(new THREE.BoxGeometry(w.w, h, w.d), hullMat);
    m.position.set(w.x, y, w.z);
    root.add(m);
    solidHitMeshes.push(m);
  });
  // Perimeter colliders
  addCollider(colliders, { id: 'ship-col-w', type: 'wall', minX: MIN_X - 1.2, maxX: MIN_X, minY: 0, maxY: CEILING_Y, minZ: MIN_Z, maxZ: MAX_Z });
  addCollider(colliders, { id: 'ship-col-e', type: 'wall', minX: MAX_X, maxX: MAX_X + 1.2, minY: 0, maxY: CEILING_Y, minZ: MIN_Z, maxZ: MAX_Z });
  addCollider(colliders, { id: 'ship-col-s', type: 'wall', minX: MIN_X, maxX: MAX_X, minY: 0, maxY: CEILING_Y, minZ: MAX_Z, maxZ: MAX_Z + 1.2 });
  addCollider(colliders, { id: 'ship-col-n', type: 'wall', minX: MIN_X, maxX: MAX_X, minY: 0, maxY: CEILING_Y, minZ: MIN_Z - 1.2, maxZ: MIN_Z });

  // Bridge Panoramic Space Viewport + Floating Orbital Ring-World outside
  const glassMat = new THREE.MeshBasicMaterial({
    color: 0x164466,
    transparent: true,
    opacity: 0.22,
  });
  const viewport = new THREE.Mesh(new THREE.PlaneGeometry(deckW - 2, 5.2), glassMat);
  viewport.position.set(0, 4.7, MIN_Z - 0.1);
  root.add(viewport);

  const spaceBackdrop = new THREE.Group();
  spaceBackdrop.position.set(0, 6, -95);
  root.add(spaceBackdrop);

  const haloOuter = new THREE.Mesh(
    new THREE.TorusGeometry(42, 3.6, 12, 64),
    new THREE.MeshBasicMaterial({ color: 0x5cd8ff })
  );
  haloOuter.rotation.x = Math.PI * 0.34;
  haloOuter.rotation.y = 0.25;
  spaceBackdrop.add(haloOuter);

  const spaceStarsGeo = new THREE.BufferGeometry();
  const sArr = new Float32Array(300 * 3);
  for (let i = 0; i < 300; i++) {
    sArr[i * 3] = (Math.random() - 0.5) * 180;
    sArr[i * 3 + 1] = (Math.random() - 0.5) * 90;
    sArr[i * 3 + 2] = -15 - Math.random() * 60;
  }
  spaceStarsGeo.setAttribute('position', new THREE.BufferAttribute(sArr, 3));
  spaceBackdrop.add(new THREE.Points(spaceStarsGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.65 })));

  // Center Holographic Tactical Table (x: 0, z: -16)
  const tacBase = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3.0, 1.0, 8), darkHullMat);
  tacBase.position.set(0, 0.5, -16);
  root.add(tacBase);
  solidHitMeshes.push(tacBase);
  addCollider(colliders, { id: 'ship-tactable', type: 'prop', minX: -2.7, maxX: 2.7, minY: 0, maxY: 2.5, minZ: -18.7, maxZ: -13.3 });

  const holoRing = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.06, 8, 36), cyanMat);
  holoRing.position.set(0, 2.0, -16);
  holoRing.rotation.x = Math.PI * 0.38;
  root.add(holoRing);

  const holoCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), amberMat);
  holoCore.position.set(0, 2.0, -16);
  root.add(holoCore);

  // West AI Architecture Bay (CLAUDE's workstation & server racks)
  const westConsole = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.1, 4.4), darkHullMat);
  westConsole.position.set(-15, 0.55, -10);
  root.add(westConsole);
  addCollider(colliders, { id: 'ship-w-console', type: 'prop', minX: -16.4, maxX: -13.6, minY: 0, maxY: 2.5, minZ: -12.4, maxZ: -7.6 });

  const claudeHolo = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, 1.8),
    new THREE.MeshBasicMaterial({ color: 0xff9a44, transparent: true, opacity: 0.45, side: THREE.DoubleSide })
  );
  claudeHolo.position.set(-14.2, 2.2, -10);
  claudeHolo.rotation.y = Math.PI / 2;
  root.add(claudeHolo);

  // East Multimodal Warp-Core Lab (GEMINI's workstation & pulsing Warp Core)
  const eastConsole = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.1, 4.4), darkHullMat);
  eastConsole.position.set(15, 0.55, -10);
  root.add(eastConsole);
  addCollider(colliders, { id: 'ship-e-console', type: 'prop', minX: 13.6, maxX: 16.4, minY: 0, maxY: 2.5, minZ: -12.4, maxZ: -7.6 });

  const warpCoreRing = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.14, 10, 32), cyanMat);
  warpCoreRing.position.set(18.5, 4.2, -10);
  root.add(warpCoreRing);

  const warpCoreBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.42, CEILING_Y, 16),
    new THREE.MeshBasicMaterial({ color: 0x6ef6ff, transparent: true, opacity: 0.65, blending: THREE.AdditiveBlending })
  );
  warpCoreBeam.position.set(18.5, CEILING_Y * 0.5, -10);
  root.add(warpCoreBeam);

  // Server Racks lining corridors
  for (let z = -6; z <= 10; z += 6) {
    for (const sx of [-20.5, 20.5]) {
      const rack = new THREE.Mesh(new THREE.BoxGeometry(1.6, 3.8, 2.6), darkHullMat);
      rack.position.set(sx, 1.9, z);
      root.add(rack);
      const led = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.8, 0.2), sx < 0 ? amberMat : cyanMat);
      led.position.set(sx + (sx < 0 ? 0.85 : -0.85), 2.0, z);
      root.add(led);
    }
  }

  // Interior Starship Lighting
  const bridgeLight = new THREE.PointLight(0x88eeff, 12, 42, 1.1);
  bridgeLight.position.set(0, 7.2, -14);
  root.add(bridgeLight);

  const bayLightS = new THREE.PointLight(0x00e5ff, 10, 34, 1.2);
  bayLightS.position.set(0, 7.0, 10);
  root.add(bayLightS);

  const claudeLight = new THREE.PointLight(0xffaa55, 8, 22, 1.3);
  claudeLight.position.set(-12, 5.0, -10);
  root.add(claudeLight);

  // Working AI Robots: CLAUDE & GEMINI
  const claudeRobot = buildShipAIRobot({
    id: 'robot-claude',
    name: 'CLAUDE',
    role: 'ARCHITECT AI',
    primaryHex: 0xd97745,
    accentHex: 0xffb300,
    glowHexStr: '#ffb300',
    homePos: new THREE.Vector3(-12.6, 0, -10),
    patrolTarget: new THREE.Vector3(-4.2, 0, -15),
    celebratePos: new THREE.Vector3(-2.6, 0, 1.5),
    dialogueLines: [
      'CLAUDE: Refactoring Slipspace navigation heuristics across all three Ringworld sectors.',
      'CLAUDE: Caldera, Cryo, and Void telemetry synced cleanly — zero anomalous regressions.',
      'CLAUDE: Step onto the South Teleporter Pad whenever you are ready to redeploy to the Valley.',
    ],
    congratulationLine:
      'CLAUDE: Outstanding work, Spartan! All 6 beacons are online and every portal battlefield is cleared. Welcome home!',
  });
  root.add(claudeRobot.root);

  const geminiRobot = buildShipAIRobot({
    id: 'robot-gemini',
    name: 'GEMINI',
    role: 'MULTIMODAL AI',
    primaryHex: 0xc2d8ee,
    accentHex: 0x00e5ff,
    glowHexStr: '#00e5ff',
    homePos: new THREE.Vector3(12.6, 0, -10),
    patrolTarget: new THREE.Vector3(4.2, 0, -15),
    celebratePos: new THREE.Vector3(2.6, 0, 1.5),
    dialogueLines: [
      'GEMINI: Warp Core harmonics stabilized at 99.4%. Analyzing Forerunner glyph resonance.',
      'GEMINI: Cryo Spire & Void Citadel portal frequencies are locked into our tactical array.',
      'GEMINI: Claude and I have mapped all six Ringworld beacons for your next sortie!',
    ],
    congratulationLine:
      'GEMINI: Congratulations! Caldera, Cryo Spire, and Void Citadel are 100% secured — Ringworld Vanguard mission complete!',
  });
  root.add(geminiRobot.root);

  // 2 Hovering Maintenance Helper Drones
  const helperDrones = [];
  for (let i = 0; i < 2; i++) {
    const dGroup = new THREE.Group();
    const body = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 1), hullMat);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 8), i === 0 ? cyanMat : amberMat);
    eye.position.z = 0.28;
    dGroup.add(body, eye);
    root.add(dGroup);
    helperDrones.push({ group: dGroup, offset: i * Math.PI, radiusX: 11 + i * 3, zCenter: -2 + i * 6 });
  }

  // South Orbital Teleporter Pad (returns player to Ringworld Valley)
  const returnPortal = buildPortalPad(root, colliders, solidHitMeshes, {
    x: 0,
    y: 0,
    z: 16.5,
    colorHex: 0x00e5ff,
    label: 'mothership-return',
  });

  const interactables = [claudeRobot, geminiRobot];

  return {
    id: 'mothership',
    name: 'UNSC-AETHER MOTHERSHIP',
    subtitle: 'ORBITAL COMMAND // CLAUDE & GEMINI AI DECK',
    root,
    colliders,
    solidHitMeshes,
    spawnPoint: new THREE.Vector3(0, 0, 8),
    spawnYaw: 0,
    worldRadius: 23,
    gravity: -24.0,
    fogColor: 0x0b1622,
    fogDensity: 0.005,
    skyColor: 0x040910,
    sunColor: 0xb8e8ff,
    hemiSky: 0x8ceeff,
    hemiGround: 0x1a2634,
    extractionPortal: null,
    returnPortal,
    interactables,
    setCelebrationMode(val) {
      claudeRobot.setCelebrationMode(val);
      geminiRobot.setCelebrationMode(val);
    },
    getWalkableHeight: () => FLOOR_Y,
    getCeilingHeight: (x, z) =>
      x >= MIN_X && x <= MAX_X && z >= MIN_Z && z <= MAX_Z ? CEILING_Y : Infinity,
    update(dt, elapsed) {
      holoRing.rotation.z = elapsed * 0.7;
      holoCore.rotation.y = elapsed * 1.2;
      warpCoreRing.rotation.y = elapsed * 1.1;
      warpCoreRing.rotation.x = Math.sin(elapsed * 0.9) * 0.4;
      haloOuter.rotation.z = elapsed * 0.06;

      claudeRobot.update(dt, elapsed);
      geminiRobot.update(dt, elapsed);

      for (const hd of helperDrones) {
        const t = elapsed * 0.8 + hd.offset;
        hd.group.position.set(
          Math.cos(t) * hd.radiusX,
          3.4 + Math.sin(elapsed * 2.5 + hd.offset) * 0.35,
          hd.zCenter + Math.sin(t) * 6.5
        );
        hd.group.rotation.y = -t;
      }

      returnPortal.vortexMat.opacity = 0.48 + Math.sin(elapsed * 4.5) * 0.14;
      returnPortal.padRing.scale.setScalar(1 + Math.sin(elapsed * 3.0) * 0.06);
    },
  };
}

/**
 * Zone 5: Deep Space Exterior Cutscene ('outro_space')
 * Renders the UNSC-AETHER Mothership blasting away from the Ringworld into Slipspace.
 */
function buildOutroSpaceZone(textures) {
  const root = new THREE.Group();
  root.visible = false;

  // Starfield dome (1100 stars with varied spectral tints)
  const starCount = 1100;
  const starPos = new Float32Array(starCount * 3);
  const starCol = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const u = ((i * 73 + 19) % 997) / 997;
    const v = ((i * 151 + 43) % 991) / 991;
    const theta = u * Math.PI * 2;
    const phi = Math.acos(2 * v - 1);
    const r = 135 + ((i * 37) % 110);
    starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    starPos[i * 3 + 1] = r * Math.cos(phi);
    starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

    const tint = i % 5;
    if (tint === 0) {
      starCol[i * 3] = 0.65; starCol[i * 3 + 1] = 0.9; starCol[i * 3 + 2] = 1.0;
    } else if (tint === 1) {
      starCol[i * 3] = 1.0; starCol[i * 3 + 1] = 0.88; starCol[i * 3 + 2] = 0.68;
    } else {
      starCol[i * 3] = 0.94; starCol[i * 3 + 1] = 0.97; starCol[i * 3 + 2] = 1.0;
    }
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(starCol, 3));
  const starField = new THREE.Points(
    starGeo,
    new THREE.PointsMaterial({
      size: 0.9,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      sizeAttenuation: true,
    })
  );
  root.add(starField);

  // Distant sunlit Ringworld band arcing behind the departing ship
  const ringGroup = new THREE.Group();
  ringGroup.position.set(-14, -26, 48);
  ringGroup.rotation.set(Math.PI * 0.36, 0.24, -0.32);

  const ringBand = new THREE.Mesh(
    new THREE.TorusGeometry(62, 3.4, 18, 96),
    new THREE.MeshStandardMaterial({
      color: 0x2b5d52,
      emissive: 0x0d3644,
      emissiveIntensity: 0.65,
      roughness: 0.5,
      metalness: 0.35,
    })
  );
  ringGroup.add(ringBand);

  const ringRim = new THREE.Mesh(
    new THREE.TorusGeometry(62, 3.85, 12, 96),
    new THREE.MeshBasicMaterial({
      color: 0x00e5ff,
      transparent: true,
      opacity: 0.16,
      wireframe: false,
    })
  );
  ringGroup.add(ringRim);
  root.add(ringGroup);

  // Procedural UNSC-AETHER Cruiser Exterior (pointing toward -Z)
  const shipGroup = new THREE.Group();
  root.add(shipGroup);

  const hullMat = new THREE.MeshStandardMaterial({
    map: textures?.forerunnerMetal || null,
    normalMap: textures?.forerunnerMetalNormal || null,
    color: 0x8ea0b5,
    metalness: 0.78,
    roughness: 0.3,
  });
  const darkAlloyMat = new THREE.MeshStandardMaterial({
    color: 0x1e2836,
    metalness: 0.85,
    roughness: 0.28,
  });
  const cyanEmissive = new THREE.MeshStandardMaterial({
    color: 0x00e5ff,
    emissive: 0x00e5ff,
    emissiveIntensity: 2.2,
    roughness: 0.2,
  });
  const amberEmissive = new THREE.MeshStandardMaterial({
    color: 0xffb300,
    emissive: 0xffb300,
    emissiveIntensity: 1.4,
    roughness: 0.25,
  });

  // Main spine hull
  const mainHull = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.5, 18.5), hullMat);
  shipGroup.add(mainHull);

  // Dorsal spine & recessed hangar deck strip
  const dorsalSpine = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.1, 14.2), darkAlloyMat);
  dorsalSpine.position.set(0, 1.55, 0.4);
  shipGroup.add(dorsalSpine);

  const ventralKeel = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.0, 13.0), darkAlloyMat);
  ventralKeel.position.set(0, -1.45, 0.8);
  shipGroup.add(ventralKeel);

  // Twin forward MAC cannon prongs (-Z bow)
  for (const side of [-1, 1]) {
    const prong = new THREE.Mesh(new THREE.BoxGeometry(1.35, 1.35, 9.2), hullMat);
    prong.position.set(side * 1.45, 0.15, -10.4);
    shipGroup.add(prong);

    const prongTip = new THREE.Mesh(new THREE.ConeGeometry(0.75, 2.6, 4), darkAlloyMat);
    prongTip.rotation.x = -Math.PI / 2;
    prongTip.rotation.z = Math.PI / 4;
    prongTip.position.set(side * 1.45, 0.15, -16.1);
    shipGroup.add(prongTip);

    const bowGlow = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.24, 7.6), cyanEmissive);
    bowGlow.position.set(side * 1.45, 0.9, -9.8);
    shipGroup.add(bowGlow);
  }

  // Bridge command tower & illuminated viewport band
  const bridgeNeck = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.6, 3.6), hullMat);
  bridgeNeck.position.set(0, 2.55, 2.6);
  shipGroup.add(bridgeNeck);

  const bridgeHead = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.95, 2.7), darkAlloyMat);
  bridgeHead.position.set(0, 3.55, 2.2);
  shipGroup.add(bridgeHead);

  const bridgeWindow = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.22, 0.18), amberEmissive);
  bridgeWindow.position.set(0, 3.55, 0.82);
  shipGroup.add(bridgeWindow);

  // Side engine nacelles + 4 blazing cyan ion thrusters
  const thrusterOffsets = [
    [-4.1, 0.55, 8.6],
    [4.1, 0.55, 8.6],
    [-1.4, -0.35, 9.5],
    [1.4, -0.35, 9.5],
  ];
  for (const side of [-1, 1]) {
    const wing = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.9, 7.4), hullMat);
    wing.position.set(side * 3.1, 0.2, 4.4);
    shipGroup.add(wing);

    const nacelle = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.85, 8.8), darkAlloyMat);
    nacelle.position.set(side * 4.1, 0.55, 4.5);
    shipGroup.add(nacelle);
  }

  const flameCones = [];
  const thrusterNozzleMat = new THREE.MeshBasicMaterial({
    color: 0xb8f8ff,
    transparent: true,
    opacity: 0.92,
  });
  const flameOuterMat = new THREE.MeshBasicMaterial({
    color: 0x00e5ff,
    transparent: true,
    opacity: 0.65,
  });

  for (const [tx, ty, tz] of thrusterOffsets) {
    const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.8, 1.1, 14), darkAlloyMat);
    bell.rotation.x = Math.PI / 2;
    bell.position.set(tx, ty, tz - 0.35);
    shipGroup.add(bell);

    const coreGlow = new THREE.Mesh(new THREE.SphereGeometry(0.58, 12, 12), thrusterNozzleMat);
    coreGlow.position.set(tx, ty, tz + 0.15);
    shipGroup.add(coreGlow);

    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.72, 5.4, 14), flameOuterMat);
    cone.rotation.x = Math.PI / 2;
    cone.position.set(tx, ty, tz + 2.7);
    shipGroup.add(cone);
    flameCones.push(cone);
  }

  const engineLight = new THREE.PointLight(0x00e5ff, 9, 60);
  engineLight.position.set(0, 0.3, 12.2);
  shipGroup.add(engineLight);

  // Ion wake particle pool drifting aft in space
  const wakeCount = 48;
  const wakeParticles = [];
  const wakeGeo = new THREE.BoxGeometry(0.16, 0.16, 1.8);
  const wakeMat = new THREE.MeshBasicMaterial({
    color: 0x4df0ff,
    transparent: true,
    opacity: 0.72,
  });
  for (let i = 0; i < wakeCount; i++) {
    const m = new THREE.Mesh(wakeGeo, wakeMat.clone());
    root.add(m);
    wakeParticles.push({
      mesh: m,
      life: (i / wakeCount),
      thrusterIdx: i % thrusterOffsets.length,
      spreadX: ((i * 17) % 11 - 5) * 0.06,
      spreadY: ((i * 23) % 11 - 5) * 0.06,
    });
  }

  // Slipspace rupture flash ring ahead of ship at warp climax
  const warpRingMat = new THREE.MeshBasicMaterial({
    color: 0x9ef7ff,
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
  });
  const warpRing = new THREE.Mesh(new THREE.TorusGeometry(6.5, 0.65, 16, 48), warpRingMat);
  warpRing.visible = false;
  root.add(warpRing);

  let cutsceneTime = 0;

  function resetWake() {
    for (let i = 0; i < wakeParticles.length; i++) {
      const wp = wakeParticles[i];
      wp.life = i / wakeParticles.length;
      const [tx, ty, tz] = thrusterOffsets[wp.thrusterIdx];
      wp.mesh.position.set(
        shipGroup.position.x + tx + wp.spreadX,
        shipGroup.position.y + ty + wp.spreadY,
        shipGroup.position.z + tz + 2.0 + wp.life * 16
      );
      wp.mesh.material.opacity = 0.7 * (1 - wp.life);
    }
  }

  function resetCutscene() {
    cutsceneTime = 0;
    shipGroup.position.set(0, 1.5, 4);
    shipGroup.rotation.set(0.03, 0, -0.02);
    warpRing.visible = false;
    warpRing.scale.setScalar(0.2);
    warpRingMat.opacity = 0;
    resetWake();
  }

  resetCutscene();

  return {
    id: 'outro_space',
    name: 'ORBITAL DEPARTURE',
    subtitle: 'UNSC-AETHER // SLIPSPACE TRANSIT',
    root,
    colliders: [],
    solidHitMeshes: [],
    spawnPoint: new THREE.Vector3(0, 0, 0),
    spawnYaw: 0,
    worldRadius: 240,
    gravity: 0,
    fogColor: 0x02060f,
    fogDensity: 0.001,
    skyColor: 0x02050c,
    sunColor: 0xdff4ff,
    hemiSky: 0x66ccff,
    hemiGround: 0x0c1424,
    extractionPortal: null,
    returnPortal: null,
    interactables: [],
    getWalkableHeight: () => 0,
    getCeilingHeight: () => Infinity,
    resetCutscene,
    getCutsceneTime: () => cutsceneTime,
    getShipPosition: () => shipGroup.position.clone(),
    update(dt, elapsed, camera) {
      cutsceneTime += dt;

      // Forward (-Z) cruise accelerating into Slipspace
      const speed = 3.5 + Math.pow(cutsceneTime, 1.65) * 2.2;
      shipGroup.position.z -= speed * dt;
      shipGroup.position.y = 1.5 + cutsceneTime * 0.72 + Math.sin(cutsceneTime * 1.3) * 0.14;
      shipGroup.rotation.z = -0.05 * Math.sin(cutsceneTime * 0.65);
      shipGroup.rotation.x = 0.03 + Math.min(0.07, cutsceneTime * 0.012);

      // Thruster flare pulse
      const thrustScale = 0.95 + Math.min(1.6, cutsceneTime * 0.25) + Math.sin(elapsed * 28) * 0.14;
      for (const cone of flameCones) {
        cone.scale.set(1 + Math.sin(elapsed * 22) * 0.08, thrustScale, 1 + Math.cos(elapsed * 22) * 0.08);
      }
      engineLight.intensity = 8 + Math.min(10, cutsceneTime * 1.8) + Math.sin(elapsed * 24) * 1.5;

      // Stream wake particles backward (+Z)
      for (const wp of wakeParticles) {
        wp.life += dt * 1.45;
        if (wp.life >= 1) {
          wp.life -= 1;
          const [tx, ty, tz] = thrusterOffsets[wp.thrusterIdx];
          wp.mesh.position.set(
            shipGroup.position.x + tx + wp.spreadX,
            shipGroup.position.y + ty + wp.spreadY,
            shipGroup.position.z + tz + 1.5
          );
        } else {
          wp.mesh.position.z += (14 + speed * 0.35) * dt;
        }
        wp.mesh.material.opacity = Math.max(0, 0.72 * (1 - wp.life));
      }

      // Slipspace warp flash ring at 5.0s..6.4s
      if (cutsceneTime >= 4.9) {
        const wT = Math.min(1.5, cutsceneTime - 4.9);
        warpRing.visible = true;
        warpRing.position.set(shipGroup.position.x, shipGroup.position.y, shipGroup.position.z - 12);
        warpRing.scale.setScalar(0.35 + wT * 2.4);
        warpRingMat.opacity = Math.max(0, Math.sin(Math.min(1, wT / 1.3) * Math.PI) * 0.95);
        warpRing.rotation.z = elapsed * 2.2;
      }

      // Slow drifting orbital chase camera watching the stern engines roar past
      if (camera) {
        camera.position.set(
          15.5 - cutsceneTime * 0.55,
          5.2 + cutsceneTime * 0.32,
          15.5 - cutsceneTime * 1.6
        );
        camera.lookAt(shipGroup.position.x, shipGroup.position.y + 0.4, shipGroup.position.z - 2.5);
      }

      starField.rotation.y = elapsed * 0.004;
      ringGroup.rotation.z = -0.32 + Math.sin(elapsed * 0.05) * 0.02;
    },
  };
}

/**
 * Creates all explorable zones plus the deep-space departure cutscene zone.
 */
export function createExtraZones(scene, textures) {
  const caldera = buildCalderaZone(textures);
  const cryo = buildCryoZone(textures);
  const voidZone = buildVoidZone(textures);
  const mothership = buildMothershipZone(textures);
  const outroSpace = buildOutroSpaceZone(textures);

  const zones = { caldera, cryo, void: voidZone, mothership, outro_space: outroSpace };
  for (const z of Object.values(zones)) {
    scene.add(z.root);
  }
  return zones;
}
