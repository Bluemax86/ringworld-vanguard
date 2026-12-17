import * as THREE from 'three';
import { PLAYER_SPAWN, WORLD_RADIUS } from '../config.js';
import { loadGameAssets } from './assets.js';
import { createEnvironment } from './environment.js';
import { createExtraZones } from './zones.js';
import { createPlayer } from './player.js';
import { createWarthog } from './vehicle.js';
import { createCameraAndWeaponSystem } from './cameraAndWeapons.js';

/**
 * Initialize the Three.js Ringworld Vanguard engine with multi-zone support
 * (Ringworld Valley, Caldera, Cryo Spire, Void Citadel, and UNSC-Aether Mothership).
 */
export function initEngine(container, callbacks = {}) {
  const width = container?.clientWidth || window.innerWidth || 1280;
  const height = container?.clientHeight || window.innerHeight || 720;

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  if (container) {
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 900);

  const { textures, assetReport } = loadGameAssets();
  const env = createEnvironment(scene, textures);
  const extraZones = createExtraZones(scene, textures);

  // Shared mutable collision/hit arrays swapped in-place whenever the active zone changes
  const activeColliders = [...env.colliders];
  const activeSolidMeshes = [...env.solidHitMeshes];
  let activeZoneId = 'valley';

  const valleyZoneInfo = {
    id: 'valley',
    name: 'RINGWORLD VALLEY',
    subtitle: 'SECTOR 04 // MONOLITH BASIN',
    gravity: -24.0,
    worldRadius: WORLD_RADIUS,
    fogColor: 0x3a6482,
    fogDensity: 0.0038,
    skyColor: null,
    sunColor: 0xfff1d6,
    hemiSky: 0x8ec8ff,
    hemiGround: 0x263829,
    extractionPortal: null,
    returnPortal: null,
    interactables: [],
    getWalkableHeight: env.getWalkableHeight,
    getCeilingHeight: env.getCeilingHeight,
  };

  function getActiveZone() {
    return activeZoneId === 'valley' ? valleyZoneInfo : extraZones[activeZoneId];
  }

  function getWalkableHeight(x, z, currentY = Infinity) {
    return getActiveZone().getWalkableHeight(x, z, currentY);
  }

  function getCeilingHeight(x, z, currentY = Infinity) {
    return getActiveZone().getCeilingHeight(x, z, currentY);
  }

  const player = createPlayer(scene, textures, activeColliders, getWalkableHeight, {
    getGravity: () => getActiveZone().gravity,
    getWorldRadius: () => getActiveZone().worldRadius,
  });

  const vehicle = createWarthog(scene, textures, activeColliders, getWalkableHeight);

  const camWeapon = createCameraAndWeaponSystem({
    scene,
    camera,
    domElement: renderer.domElement,
    player,
    vehicle,
    colliders: activeColliders,
    solidHitMeshes: activeSolidMeshes,
    getWalkableHeight,
    getCeilingHeight,
    callbacks,
  });

  function switchZone(targetZoneId, customSpawn = null) {
    const nextZone = targetZoneId === 'valley' ? valleyZoneInfo : extraZones[targetZoneId];
    if (!nextZone) return false;

    activeZoneId = targetZoneId;

    // Toggle visible scene roots
    env.valleyRoot.visible = activeZoneId === 'valley';
    vehicle.group.visible = activeZoneId === 'valley';
    env.skyMesh.visible = activeZoneId === 'valley';

    for (const [id, z] of Object.entries(extraZones)) {
      z.root.visible = id === activeZoneId;
    }

    player.group.visible = activeZoneId !== 'outro_space';
    if (activeZoneId === 'outro_space') {
      extraZones.outro_space.resetCutscene?.();
    }

    // Mutate active colliders and raycast hit meshes in-place
    activeColliders.length = 0;
    activeSolidMeshes.length = 0;
    if (activeZoneId === 'valley') {
      activeColliders.push(...env.colliders);
      activeSolidMeshes.push(...env.solidHitMeshes);
    } else {
      activeColliders.push(...nextZone.colliders);
      activeSolidMeshes.push(...nextZone.solidHitMeshes);
    }

    // Update lighting, fog & sky backdrop for the zone atmosphere
    scene.fog = new THREE.FogExp2(nextZone.fogColor, nextZone.fogDensity);
    scene.background = nextZone.skyColor !== null ? new THREE.Color(nextZone.skyColor) : null;
    env.lights.sunLight.color.setHex(nextZone.sunColor);
    env.lights.hemiLight.color.setHex(nextZone.hemiSky);
    env.lights.hemiLight.groundColor.setHex(nextZone.hemiGround);
    env.lights.sunLight.castShadow = activeZoneId !== 'mothership';

    // Dismount Warthog cleanly & place player at zone entry point
    const spawnPos =
      customSpawn ||
      (activeZoneId === 'valley'
        ? new THREE.Vector3(
            PLAYER_SPAWN.x,
            env.getWalkableHeight(PLAYER_SPAWN.x, PLAYER_SPAWN.z),
            PLAYER_SPAWN.z
          )
        : nextZone.spawnPoint.clone());
    const spawnYaw = activeZoneId === 'valley' ? PLAYER_SPAWN.yaw : nextZone.spawnYaw;

    player.teleportTo(spawnPos, spawnYaw);
    camWeapon.cameraController.setYawPitch(spawnYaw, -0.04);
    callbacks.onZoneChange?.(nextZone);
    return true;
  }

  const zoneManager = {
    switchZone,
    getActiveZoneId: () => activeZoneId,
    getActiveZone,
    getZoneById: (id) => (id === 'valley' ? valleyZoneInfo : extraZones[id] || null),
    getZoneList: () => ['valley', ...Object.keys(extraZones)],
  };

  function handleResize() {
    const w = container?.clientWidth || window.innerWidth;
    const h = container?.clientHeight || window.innerHeight;
    if (w <= 0 || h <= 0) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }
  window.addEventListener('resize', handleResize);

  // Initial pose sync before first frame
  camWeapon.update(0.016, 0);

  function update(dt, elapsed) {
    if (activeZoneId === 'outro_space') {
      extraZones.outro_space.update(dt, elapsed, camera);
      renderer.render(scene, camera);
      return;
    }
    if (activeZoneId === 'valley') {
      env.update(dt, elapsed);
    } else {
      extraZones[activeZoneId].update(dt, elapsed);
    }
    camWeapon.update(dt, elapsed);
    renderer.render(scene, camera);
  }

  return {
    scene,
    camera,
    renderer,
    player,
    vehicle,
    weapon: camWeapon.weapon,
    cameraController: camWeapon.cameraController,
    colliders: activeColliders,
    portalControllers: env.portalControllers,
    gateController: env.gateController,
    sanctumDoorController: env.sanctumDoorController,
    zoneManager,
    getWalkableHeight,
    getCeilingHeight,
    assetReport,
    update,
  };
}
