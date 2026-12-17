import * as THREE from 'three';
import { BEACON_POSITIONS, GATE_POSITION, PORTAL_CONFIGS, getTerrainHeight } from '../config.js';
import { sfx } from '../audio/sfx.js';

const AMBER_HEX = 0xffb300;
const CYAN_HEX = 0x00e5ff;
const INTERACT_RADIUS = 4.8;
const RING_RADIUS = 3.2;
const HOLD_DURATION = 1.2;
const PORTAL_ENTER_RADIUS = 4.5;

/**
 * Builds and updates the 6 Forerunner Beacon objectives and 3 Valley Portal unlocks.
 */
export function createObjectivesSystem(engine) {
  const { scene, gateController, portalControllers = {} } = engine;
  const portalById = new Map(PORTAL_CONFIGS.map((p) => [p.id, p]));

  const rootGroup = new THREE.Group();
  rootGroup.name = 'ForerunnerBeacons';
  scene.add(rootGroup);

  const plinthMat = new THREE.MeshStandardMaterial({
    color: 0x26323e,
    metalness: 0.78,
    roughness: 0.3,
  });

  const plinthDarkMat = new THREE.MeshStandardMaterial({
    color: 0x151d26,
    metalness: 0.72,
    roughness: 0.38,
  });

  let activeZoneId = 'valley';
  let gateUnlocked = false;
  let missionComplete = false;
  const unlockedPortals = new Set();

  const beacons = BEACON_POSITIONS.map((cfg) => {
    const groundY = getTerrainHeight(cfg.x, cfg.z);
    const portalCfg = portalById.get(cfg.portalId) || GATE_POSITION;
    const portalGroundY = getTerrainHeight(portalCfg.x, portalCfg.z);
    const targetPortalPos = new THREE.Vector3(portalCfg.x, portalGroundY + 6.2, portalCfg.z);

    const group = new THREE.Group();
    group.position.set(cfg.x, groundY, cfg.z);
    rootGroup.add(group);

    // Lower octagonal stepped plinth
    const baseStep = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.65, 0.42, 8), plinthDarkMat);
    baseStep.position.y = 0.21;
    baseStep.castShadow = true;
    baseStep.receiveShadow = true;
    group.add(baseStep);

    const midPedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 1.08, 1.15, 8), plinthMat);
    midPedestal.position.y = 0.92;
    midPedestal.castShadow = true;
    midPedestal.receiveShadow = true;
    group.add(midPedestal);

    // 4 angled Forerunner buttress fins
    for (let i = 0; i < 4; i++) {
      const angle = (i * Math.PI) / 2 + Math.PI / 4;
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.35, 0.52), plinthMat);
      fin.position.set(Math.cos(angle) * 0.92, 0.85, Math.sin(angle) * 0.92);
      fin.rotation.y = -angle;
      fin.rotation.z = 0.16;
      fin.castShadow = true;
      group.add(fin);
    }

    // Emissive trim collar on plinth
    const trimMat = new THREE.MeshStandardMaterial({
      color: AMBER_HEX,
      emissive: AMBER_HEX,
      emissiveIntensity: 1.5,
      metalness: 0.4,
      roughness: 0.2,
    });
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.05, 8, 8), trimMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 1.48;
    group.add(collar);

    // Floating octo-crystal
    const crystalMat = new THREE.MeshStandardMaterial({
      color: AMBER_HEX,
      emissive: AMBER_HEX,
      emissiveIntensity: 1.85,
      metalness: 0.35,
      roughness: 0.15,
      transparent: true,
      opacity: 0.92,
    });
    const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.58, 0), crystalMat);
    crystal.position.y = 2.55;
    crystal.scale.set(0.85, 1.35, 0.85);
    group.add(crystal);

    // Tilted rotating energy halo around crystal
    const haloMat = new THREE.MeshBasicMaterial({
      color: AMBER_HEX,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const halo = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.032, 8, 36), haloMat);
    halo.position.y = 2.55;
    halo.rotation.x = Math.PI * 0.35;
    group.add(halo);

    // Local point light
    const light = new THREE.PointLight(AMBER_HEX, 3.2, 16, 1.6);
    light.position.y = 2.75;
    group.add(light);

    // Ground holographic activation ring (3.2m radius)
    const ringMat = new THREE.MeshBasicMaterial({
      color: AMBER_HEX,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const outerRing = new THREE.Mesh(new THREE.RingGeometry(RING_RADIUS - 0.22, RING_RADIUS, 48), ringMat);
    outerRing.rotation.x = -Math.PI / 2;
    outerRing.position.y = 0.1;
    group.add(outerRing);

    const innerRingMat = new THREE.MeshBasicMaterial({
      color: AMBER_HEX,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const innerRing = new THREE.Mesh(new THREE.RingGeometry(1.7, 1.85, 48), innerRingMat);
    innerRing.rotation.x = -Math.PI / 2;
    innerRing.position.y = 0.11;
    group.add(innerRing);

    const ringWallMat = new THREE.MeshBasicMaterial({
      color: AMBER_HEX,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.14,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const ringWall = new THREE.Mesh(
      new THREE.CylinderGeometry(RING_RADIUS, RING_RADIUS, 0.5, 40, 1, true),
      ringWallMat
    );
    ringWall.position.y = 0.26;
    group.add(ringWall);

    // Tall vertical sky-beam column visible across the valley
    const beamMat = new THREE.MeshBasicMaterial({
      color: AMBER_HEX,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const skyBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.62, 90, 16, 1, true), beamMat);
    skyBeam.position.y = 47.0;
    group.add(skyBeam);

    const coreBeamMat = new THREE.MeshBasicMaterial({
      color: AMBER_HEX,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const coreBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.18, 90, 12, 1, true), coreBeamMat);
    coreBeam.position.y = 47.0;
    group.add(coreBeam);

    // Conduit energy beam from this crystal to its paired Portal (visible when active)
    const crystalWorldPos = new THREE.Vector3(cfg.x, groundY + 2.55, cfg.z);
    const conduitVec = new THREE.Vector3().subVectors(targetPortalPos, crystalWorldPos);
    const conduitLen = conduitVec.length();
    const conduitMid = new THREE.Vector3().addVectors(crystalWorldPos, targetPortalPos).multiplyScalar(0.5);

    const conduitOuterMat = new THREE.MeshBasicMaterial({
      color: CYAN_HEX,
      transparent: true,
      opacity: 0.38,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const conduitCoreMat = new THREE.MeshBasicMaterial({
      color: 0xb8f8ff,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const conduitGroup = new THREE.Group();
    conduitGroup.position.copy(conduitMid);
    conduitGroup.quaternion.setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      conduitVec.clone().normalize()
    );
    conduitGroup.visible = false;

    const conduitOuter = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.14, conduitLen, 10, 1, true),
      conduitOuterMat
    );
    const conduitCore = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.05, conduitLen, 8, 1, true),
      conduitCoreMat
    );
    conduitGroup.add(conduitOuter, conduitCore);
    rootGroup.add(conduitGroup);

    // Register compact central plinth collider so player doesn't clip through the metal pedestal
    if (Array.isArray(engine.colliders)) {
      const half = 0.88;
      engine.colliders.push({
        id: cfg.id,
        type: 'beacon-plinth',
        minX: cfg.x - half,
        maxX: cfg.x + half,
        minY: groundY - 0.5,
        maxY: groundY + 2.2,
        minZ: cfg.z - half,
        maxZ: cfg.z + half,
        center: new THREE.Vector3(cfg.x, groundY + 1.0, cfg.z),
        radius: 1.05,
      });
    }

    return {
      id: cfg.id,
      label: cfg.label,
      portalId: cfg.portalId,
      x: cfg.x,
      z: cfg.z,
      groundY,
      active: false,
      holdTimer: 0,
      holdProgress: 0,
      pulsePhase: Math.random() * Math.PI * 2,
      group,
      crystal,
      halo,
      light,
      outerRing,
      innerRing,
      ringWall,
      skyBeam,
      coreBeam,
      conduitGroup,
      conduitOuterMat,
      materials: {
        trimMat,
        crystalMat,
        haloMat,
        ringMat,
        innerRingMat,
        ringWallMat,
        beamMat,
        coreBeamMat,
      },
    };
  });

  function activateBeacon(beacon) {
    if (beacon.active) return;
    beacon.active = true;
    beacon.holdTimer = HOLD_DURATION;
    beacon.holdProgress = 1;

    // Flip visuals from Amber #FFB300 to Cyan #00E5FF
    beacon.materials.trimMat.color.setHex(CYAN_HEX);
    beacon.materials.trimMat.emissive.setHex(CYAN_HEX);
    beacon.materials.crystalMat.color.setHex(CYAN_HEX);
    beacon.materials.crystalMat.emissive.setHex(CYAN_HEX);
    beacon.materials.haloMat.color.setHex(CYAN_HEX);
    beacon.materials.ringMat.color.setHex(CYAN_HEX);
    beacon.materials.innerRingMat.color.setHex(CYAN_HEX);
    beacon.materials.ringWallMat.color.setHex(CYAN_HEX);
    beacon.materials.beamMat.color.setHex(CYAN_HEX);
    beacon.materials.beamMat.opacity = 0.3;
    beacon.materials.coreBeamMat.color.setHex(CYAN_HEX);
    beacon.materials.coreBeamMat.opacity = 0.58;
    beacon.light.color.setHex(CYAN_HEX);
    beacon.light.intensity = 4.5;
    beacon.conduitGroup.visible = true;

    sfx.playBeaconActivate();

    // Unlock any valley portal whose paired beacons are now all active
    const beaconMap = new Map(beacons.map((b) => [b.id, b.active]));
    for (const pCfg of PORTAL_CONFIGS) {
      if (unlockedPortals.has(pCfg.id)) continue;
      const ready = pCfg.requiredBeacons.every((id) => beaconMap.get(id));
      if (ready) {
        unlockedPortals.add(pCfg.id);
        portalControllers[pCfg.id]?.setUnlocked(true);
        if (pCfg.id === 'caldera') {
          gateUnlocked = true;
          gateController?.setUnlocked(true);
        }
        sfx.playGateUnlock();
      }
    }
  }

  function setActiveZone(zoneId) {
    activeZoneId = zoneId || 'valley';
    rootGroup.visible = activeZoneId === 'valley';
  }

  function handleInteractPressed(playerPos) {
    if (!playerPos || missionComplete || activeZoneId !== 'valley') return false;
    for (const beacon of beacons) {
      if (beacon.active) continue;
      const dist = Math.hypot(playerPos.x - beacon.x, playerPos.z - beacon.z);
      if (dist <= INTERACT_RADIUS && Math.abs(playerPos.y - beacon.groundY) < 6) {
        activateBeacon(beacon);
        return true;
      }
    }
    return false;
  }

  function checkPortalTrigger(playerPos) {
    if (activeZoneId !== 'valley' || !playerPos) return null;
    for (const pCfg of PORTAL_CONFIGS) {
      if (!unlockedPortals.has(pCfg.id)) continue;
      const dist = Math.hypot(playerPos.x - pCfg.x, playerPos.z - pCfg.z);
      if (dist <= PORTAL_ENTER_RADIUS) {
        return pCfg.targetZone;
      }
    }
    return null;
  }

  function update(dt, elapsed, playerPos, isDead) {
    if (activeZoneId !== 'valley') return;

    // Animate beacons & handle proximity hold-activation
    for (const beacon of beacons) {
      const bob = Math.sin(elapsed * 2.2 + beacon.pulsePhase) * 0.16;
      beacon.crystal.position.y = 2.55 + bob;
      beacon.crystal.rotation.y += dt * (beacon.active ? 2.4 : 1.1);
      beacon.halo.position.y = 2.55 + bob;
      beacon.halo.rotation.z += dt * (beacon.active ? 2.8 : 1.2);
      beacon.halo.rotation.y += dt * 0.9;

      const ringPulse = 0.55 + 0.2 * Math.sin(elapsed * 3.4 + beacon.pulsePhase);
      beacon.materials.ringMat.opacity = beacon.active ? 0.85 : ringPulse;

      if (beacon.active) {
        beacon.conduitOuterMat.opacity = 0.34 + 0.16 * Math.sin(elapsed * 5.2 + beacon.pulsePhase);
        continue;
      }

      if (!isDead && playerPos) {
        const dist = Math.hypot(playerPos.x - beacon.x, playerPos.z - beacon.z);
        if (dist <= RING_RADIUS && Math.abs(playerPos.y - beacon.groundY) < 5.5) {
          beacon.holdTimer += dt;
          beacon.holdProgress = Math.min(1, beacon.holdTimer / HOLD_DURATION);
          const s = 1 + beacon.holdProgress * 0.65;
          beacon.innerRing.scale.set(s, s, 1);
          if (beacon.holdTimer >= HOLD_DURATION) {
            activateBeacon(beacon);
          }
        } else {
          beacon.holdTimer = Math.max(0, beacon.holdTimer - dt * 1.8);
          beacon.holdProgress = beacon.holdTimer / HOLD_DURATION;
          beacon.innerRing.scale.set(1, 1, 1);
        }
      }
    }
  }

  function resetAll() {
    gateUnlocked = false;
    missionComplete = false;
    unlockedPortals.clear();
    gateController?.setUnlocked(false);
    for (const pc of Object.values(portalControllers)) {
      pc.setUnlocked(false);
    }

    for (const beacon of beacons) {
      beacon.active = false;
      beacon.holdTimer = 0;
      beacon.holdProgress = 0;
      beacon.innerRing.scale.set(1, 1, 1);
      beacon.conduitGroup.visible = false;

      beacon.materials.trimMat.color.setHex(AMBER_HEX);
      beacon.materials.trimMat.emissive.setHex(AMBER_HEX);
      beacon.materials.crystalMat.color.setHex(AMBER_HEX);
      beacon.materials.crystalMat.emissive.setHex(AMBER_HEX);
      beacon.materials.haloMat.color.setHex(AMBER_HEX);
      beacon.materials.ringMat.color.setHex(AMBER_HEX);
      beacon.materials.innerRingMat.color.setHex(AMBER_HEX);
      beacon.materials.ringWallMat.color.setHex(AMBER_HEX);
      beacon.materials.beamMat.color.setHex(AMBER_HEX);
      beacon.materials.beamMat.opacity = 0.22;
      beacon.materials.coreBeamMat.color.setHex(AMBER_HEX);
      beacon.materials.coreBeamMat.opacity = 0.42;
      beacon.light.color.setHex(AMBER_HEX);
      beacon.light.intensity = 3.2;
    }
  }

  function getState(playerPos) {
    let nearbyBeacon = null;
    let nearestObjective = null;
    let minDist = Infinity;

    if (activeZoneId === 'valley') {
      for (const beacon of beacons) {
        const dist = playerPos
          ? Math.hypot(playerPos.x - beacon.x, playerPos.z - beacon.z)
          : 999;
        if (!beacon.active) {
          if (dist <= INTERACT_RADIUS && (!nearbyBeacon || dist < nearbyBeacon.distance)) {
            nearbyBeacon = {
              id: beacon.id,
              label: beacon.label,
              distance: dist,
              holdProgress: beacon.holdProgress,
            };
          }
          if (dist < minDist) {
            minDist = dist;
            nearestObjective = { label: `BEACON ${beacon.label}`, distance: dist };
          }
        }
      }

      if (unlockedPortals.size > 0) {
        for (const pCfg of PORTAL_CONFIGS) {
          if (!unlockedPortals.has(pCfg.id)) continue;
          const pDist = playerPos ? Math.hypot(playerPos.x - pCfg.x, playerPos.z - pCfg.z) : 999;
          if (!nearestObjective || pDist < minDist) {
            minDist = pDist;
            nearestObjective = { label: pCfg.label, distance: pDist };
          }
        }
      }
    }

    return {
      activeBeacons: beacons.filter((b) => b.active).length,
      totalBeacons: beacons.length,
      beacons: beacons.map((b) => ({
        id: b.id,
        label: b.label,
        portalId: b.portalId,
        active: b.active,
        x: b.x,
        z: b.z,
        holdProgress: Number(b.holdProgress.toFixed(2)),
      })),
      portals: PORTAL_CONFIGS.map((p) => ({
        id: p.id,
        label: p.label,
        targetZone: p.targetZone,
        unlocked: unlockedPortals.has(p.id),
      })),
      gateUnlocked,
      unlockedPortalsCount: unlockedPortals.size,
      missionComplete,
      nearbyBeacon,
      nearestObjective,
    };
  }

  return {
    update,
    setActiveZone,
    checkPortalTrigger,
    handleInteractPressed,
    resetAll,
    getState,
  };
}
