import * as THREE from 'three';
import { PLAYER_SPAWN } from '../config.js';

const HIP_OFFSET = { right: 0.85, up: 1.95, back: 3.8, fov: 60 };
const ADS_OFFSET = { right: 0.58, up: 1.82, back: 1.95, fov: 40 };
const VEHICLE_OFFSET = { right: 0.0, up: 3.1, back: 7.4, fov: 68 };

const MIN_PITCH = -0.65;
const MAX_PITCH = 0.72;
const MOUSE_SENSITIVITY = 0.0022;
const KEY_TURN_SPEED = 1.85;

const MAG_SIZE = 32;
const INITIAL_RESERVE = 128;
const RELOAD_DURATION = 1.5;
const BURST_ROUNDS = 3;
const BURST_SHOT_INTERVAL = 0.072;
const BURST_COOLDOWN = 0.22;

const PLASMA_CHARGE_TIME = 0.45;
const PLASMA_OVERCHARGE_THRESHOLD = 0.4;

/**
 * Shortest-arc angular interpolation for chase camera alignment.
 */
function lerpAngle(a, b, t) {
  let diff = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return a + diff * t;
}

/**
 * Create the 3rd-person over-the-shoulder / vehicle chase camera rig, input bindings,
 * 3-round burst MA5-RV assault rifle, and overcharging Type-25 Plasma Pistol.
 */
export function createCameraAndWeaponSystem({
  scene,
  camera,
  domElement,
  player,
  vehicle = null,
  colliders = [],
  solidHitMeshes = [],
  getWalkableHeight,
  getCeilingHeight = () => Infinity,
  callbacks = {},
}) {
  // Camera state
  let yaw = PLAYER_SPAWN.yaw;
  let pitch = -0.04;
  let adsLerp = 0;
  let isRightMouseDown = false;
  let currentBackDist = HIP_OFFSET.back;
  let cameraRecoilPitch = 0;

  // Input state
  const keys = new Set();
  let isLeftMouseDown = false;
  let jumpRequested = false;

  // Weapon state
  let activeWeapon = 'rifle'; // 'rifle' | 'plasma_pistol' | 'flame_sword'
  let ammoInMag = MAG_SIZE;
  let reserveAmmo = INITIAL_RESERVE;
  let isReloading = false;
  let reloadTimer = 0;
  let burstShotsRemaining = 0;
  let burstShotTimer = 0;
  let burstCooldownTimer = 0;
  let recoilBloom = 0;
  let plasmaBattery = 100;
  let plasmaCharge = 0;
  let isChargingPlasma = false;
  let swordCooldown = 0;
  let swordComboIndex = 0;
  let swordTargetInRange = false;
  let enemyHitTargets = [];
  let enemyLockTargetsProvider = null;

  // Raycasters
  const aimRaycaster = new THREE.Raycaster();
  const camRaycaster = new THREE.Raycaster();
  const centerNDC = new THREE.Vector2(0, 0);

  // Visual FX Pools / Active lists
  const activeTracers = [];
  const activeSparks = [];
  const activePlasmaBolts = [];
  const activeEmpRings = [];
  const activeSwordArcs = [];

  // Reusable muzzle flash mesh + light
  const muzzleFlashGeo = new THREE.OctahedronGeometry(0.11, 0);
  const muzzleFlashMat = new THREE.MeshBasicMaterial({
    color: 0xffe28a,
    transparent: true,
    opacity: 0.95,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const muzzleFlashMesh = new THREE.Mesh(muzzleFlashGeo, muzzleFlashMat);
  muzzleFlashMesh.visible = false;
  scene.add(muzzleFlashMesh);

  const muzzleLight = new THREE.PointLight(0xffcf66, 0, 8);
  scene.add(muzzleLight);
  let muzzleFlashTimer = 0;

  const tracerMat = new THREE.MeshBasicMaterial({
    color: 0x7ef6ff,
    transparent: true,
    opacity: 0.95,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const tracerCoreMat = new THREE.MeshBasicMaterial({
    color: 0xffd97d,
    transparent: true,
    opacity: 0.95,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const sparkGeo = new THREE.BoxGeometry(0.055, 0.055, 0.055);
  const plasmaBoltGeo = new THREE.SphereGeometry(1, 10, 10);
  const empRingGeo = new THREE.RingGeometry(0.35, 0.65, 24);
  const swordArcGeo = new THREE.TorusGeometry(1.45, 0.075, 6, 18, Math.PI * 0.72);

  function getWeaponState() {
    return {
      activeWeapon,
      ammoInMag,
      magSize: MAG_SIZE,
      reserveAmmo,
      isReloading,
      reloadProgress: isReloading ? Math.min(1, reloadTimer / RELOAD_DURATION) : 0,
      plasmaBattery: Math.round(plasmaBattery),
      plasmaCharge: Number(plasmaCharge.toFixed(3)),
      isOvercharged: plasmaCharge >= PLASMA_OVERCHARGE_THRESHOLD,
      swordTargetInRange,
      isADS: isRightMouseDown && !player.isDead?.() && !vehicle?.isOccupied?.() && activeWeapon !== 'flame_sword',
      recoilBloom: Number(recoilBloom.toFixed(3)),
    };
  }

  function emitWeaponState() {
    callbacks.onWeaponStateChange?.(getWeaponState());
  }

  function switchWeapon(nextWeapon) {
    let normalized = 'rifle';
    if (nextWeapon === 'plasma_pistol') normalized = 'plasma_pistol';
    else if (nextWeapon === 'flame_sword') normalized = 'flame_sword';
    if (normalized === activeWeapon) return;
    activeWeapon = normalized;
    isReloading = false;
    reloadTimer = 0;
    burstShotsRemaining = 0;
    isChargingPlasma = false;
    plasmaCharge = 0;
    player.setPlasmaChargeVisual?.(0);
    player.setActiveWeapon?.(activeWeapon);
    callbacks.onWeaponSwitch?.(activeWeapon);
    emitWeaponState();
  }

  function startReload() {
    if (player.isDead?.() || vehicle?.isOccupied?.()) return;
    if (activeWeapon === 'plasma_pistol') {
      // Quick vent heat / recharge pulse
      if (plasmaBattery < 100) {
        plasmaBattery = Math.min(100, plasmaBattery + 35);
        callbacks.onReloadStart?.();
        emitWeaponState();
      }
      return;
    }
    if (isReloading) return;
    if (ammoInMag >= MAG_SIZE || reserveAmmo <= 0) return;

    isReloading = true;
    reloadTimer = 0;
    burstShotsRemaining = 0;
    callbacks.onReloadStart?.();
    emitWeaponState();
  }

  function resetAmmo() {
    ammoInMag = MAG_SIZE;
    reserveAmmo = INITIAL_RESERVE;
    plasmaBattery = 100;
    plasmaCharge = 0;
    isChargingPlasma = false;
    player.setPlasmaChargeVisual?.(0);
    isReloading = false;
    reloadTimer = 0;
    burstShotsRemaining = 0;
    burstShotTimer = 0;
    burstCooldownTimer = 0;
    recoilBloom = 0;
    emitWeaponState();
  }

  function spawnTracer(startPos, endPos) {
    const dir = new THREE.Vector3().subVectors(endPos, startPos);
    const totalDist = dir.length();
    if (totalDist < 0.05) return;
    dir.normalize();

    const segLen = Math.min(totalDist, 4.5);
    const geo = new THREE.CylinderGeometry(0.018, 0.024, segLen, 6);
    geo.rotateX(Math.PI / 2);

    const mesh = new THREE.Mesh(geo, Math.random() > 0.35 ? tracerMat : tracerCoreMat);
    mesh.position.copy(startPos).addScaledVector(dir, Math.min(totalDist * 0.35, 1.5));
    mesh.lookAt(endPos);
    scene.add(mesh);

    activeTracers.push({
      mesh,
      dir,
      speed: 220,
      distRemaining: Math.max(0.1, totalDist - Math.min(totalDist * 0.35, 1.5)),
      life: 0.14,
      maxLife: 0.14,
    });
  }

  function spawnSparks(point, isEnemy) {
    const count = isEnemy ? 7 : 5;
    for (let i = 0; i < count; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: isEnemy ? 0x00e5ff : 0xffcc55,
        transparent: true,
        opacity: 1,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const spark = new THREE.Mesh(sparkGeo, mat);
      spark.position.copy(point);
      scene.add(spark);

      const vel = new THREE.Vector3(
        (Math.random() - 0.5) * 6.5,
        Math.random() * 4.5 + 1.0,
        (Math.random() - 0.5) * 6.5
      );
      activeSparks.push({
        mesh: spark,
        vel,
        life: 0.22 + Math.random() * 0.12,
        maxLife: 0.34,
      });
    }
  }

  function findEnemyId(object) {
    let curr = object;
    while (curr) {
      if (curr.userData && curr.userData.enemyId) {
        return curr.userData.enemyId;
      }
      curr = curr.parent;
    }
    return null;
  }

  function fireSingleRound() {
    if (ammoInMag <= 0) {
      burstShotsRemaining = 0;
      startReload();
      return;
    }

    ammoInMag -= 1;
    player.triggerRecoil?.();
    recoilBloom = Math.min(1, recoilBloom + 0.24);
    cameraRecoilPitch = Math.min(0.035, cameraRecoilPitch + (isRightMouseDown ? 0.005 : 0.009));

    // Raycast from camera center (0, 0) against enemy hit targets + solid environment
    camera.updateMatrixWorld(true);
    aimRaycaster.setFromCamera(centerNDC, camera);

    const targets = [...enemyHitTargets, ...solidHitMeshes];
    const hits = aimRaycaster.intersectObjects(targets, true);

    const playerAim = player.getAimOrigin();
    const camForward = new THREE.Vector3();
    camera.getWorldDirection(camForward);

    let chosenHit = null;
    for (const hit of hits) {
      // Ignore hits behind the player plane (e.g. close behind camera)
      const toHit = new THREE.Vector3().subVectors(hit.point, playerAim);
      if (toHit.dot(camForward) > 0.35) {
        chosenHit = hit;
        break;
      }
    }

    const muzzlePos = player.getMuzzlePosition();
    const targetPoint = chosenHit
      ? chosenHit.point.clone()
      : aimRaycaster.ray.origin.clone().addScaledVector(aimRaycaster.ray.direction, 160);

    let enemyHit = null;
    if (chosenHit) {
      const enemyId = findEnemyId(chosenHit.object);
      if (enemyId) {
        enemyHit = {
          object: chosenHit.object,
          point: chosenHit.point.clone(),
          distance: chosenHit.distance,
          enemyId,
        };
      }
      spawnSparks(targetPoint, Boolean(enemyId));
    }

    // Muzzle flash & tracer FX
    muzzleFlashMesh.position.copy(muzzlePos);
    muzzleFlashMesh.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
    muzzleFlashMesh.scale.setScalar(0.85 + Math.random() * 0.5);
    muzzleFlashMesh.visible = true;
    muzzleLight.position.copy(muzzlePos);
    muzzleLight.intensity = 3.5;
    muzzleFlashTimer = 0.05;

    spawnTracer(muzzlePos, targetPoint);

    callbacks.onPlayerFire?.({
      weapon: 'rifle',
      overcharged: false,
      phase: 'fire',
      origin: muzzlePos,
      targetPoint,
      enemyHit,
    });
    emitWeaponState();

    if (ammoInMag === 0 && reserveAmmo > 0) {
      burstShotsRemaining = 0;
      startReload();
    }
  }

  function spawnEmpRing(pos) {
    const mat = new THREE.MeshBasicMaterial({
      color: 0x22ffbb,
      transparent: true,
      opacity: 0.95,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const ring = new THREE.Mesh(empRingGeo, mat);
    ring.position.copy(pos);
    ring.rotation.x = Math.PI / 2;
    scene.add(ring);
    activeEmpRings.push({ mesh: ring, mat, life: 0, maxLife: 0.38 });
  }

  function pickHomingTarget(camOrigin, camDir) {
    const targets = enemyLockTargetsProvider?.() || [];
    let best = null;
    let bestScore = -Infinity;

    for (const t of targets) {
      const toEnemy = new THREE.Vector3().subVectors(t.position, camOrigin);
      const dist = toEnemy.length();
      if (dist > 80 || dist < 1.0) continue;
      const dot = toEnemy.normalize().dot(camDir);
      if (dot < 0.72) continue;

      // Strongly prefer enemies right under the reticle and prioritize shielded Elites
      const score = dot * 10 + (t.hasShield ? 1.5 : 0) - dist * 0.025;
      if (score > bestScore) {
        bestScore = score;
        best = t;
      }
    }
    return best;
  }

  function firePlasmaBolt(overcharged) {
    const cost = overcharged ? 18 : 3;
    if (plasmaBattery < cost) return;

    plasmaBattery = Math.max(0, plasmaBattery - cost);
    player.triggerRecoil?.();
    recoilBloom = Math.min(1, recoilBloom + (overcharged ? 0.45 : 0.16));
    cameraRecoilPitch = Math.min(0.035, cameraRecoilPitch + (overcharged ? 0.014 : 0.004));

    camera.updateMatrixWorld(true);
    aimRaycaster.setFromCamera(centerNDC, camera);
    const camOrigin = aimRaycaster.ray.origin.clone();
    const camDir = aimRaycaster.ray.direction.clone().normalize();

    const hits = aimRaycaster.intersectObjects([...enemyHitTargets, ...solidHitMeshes], true);
    const targetPoint =
      hits.length > 0
        ? hits[0].point.clone()
        : camOrigin.clone().addScaledVector(camDir, 120);

    const muzzlePos = player.getMuzzlePosition();
    const boltDir = new THREE.Vector3().subVectors(targetPoint, muzzlePos).normalize();
    const speed = overcharged ? 34 : 52;

    const lockedTarget = overcharged ? pickHomingTarget(camOrigin, camDir) : null;

    const coreMat = new THREE.MeshBasicMaterial({
      color: overcharged ? 0x6bffd4 : 0x22ffaa,
    });
    const auraMat = new THREE.MeshBasicMaterial({
      color: overcharged ? 0x00ffaa : 0x00e5ff,
      transparent: true,
      opacity: overcharged ? 0.72 : 0.45,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const boltGroup = new THREE.Group();
    boltGroup.position.copy(muzzlePos);

    const coreMesh = new THREE.Mesh(plasmaBoltGeo, coreMat);
    coreMesh.scale.setScalar(overcharged ? 0.22 : 0.095);
    const auraMesh = new THREE.Mesh(plasmaBoltGeo, auraMat);
    auraMesh.scale.setScalar(overcharged ? 0.44 : 0.19);
    boltGroup.add(coreMesh, auraMesh);
    scene.add(boltGroup);

    muzzleFlashMesh.position.copy(muzzlePos);
    muzzleFlashMesh.scale.setScalar(overcharged ? 1.45 : 0.8);
    muzzleFlashMesh.visible = true;
    muzzleLight.position.copy(muzzlePos);
    muzzleLight.intensity = overcharged ? 5.0 : 2.2;
    muzzleFlashTimer = 0.07;

    activePlasmaBolts.push({
      mesh: boltGroup,
      coreMat,
      auraMat,
      origin: muzzlePos.clone(),
      pos: boltGroup.position,
      vel: boltDir.multiplyScalar(speed),
      speed,
      overcharged,
      targetId: lockedTarget?.id || null,
      life: 0,
      maxLife: overcharged ? 3.2 : 2.0,
    });

    callbacks.onPlayerFire?.({
      weapon: 'plasma_pistol',
      overcharged,
      phase: 'fire',
      origin: muzzlePos,
      targetPoint,
      enemyHit: null,
    });
    emitWeaponState();
  }

  function spawnFireSparks(point, count = 12) {
    for (let i = 0; i < count; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0xff5a00 : 0xffcc22,
        transparent: true,
        opacity: 1,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const spark = new THREE.Mesh(sparkGeo, mat);
      spark.position.copy(point);
      scene.add(spark);
      activeSparks.push({
        mesh: spark,
        vel: new THREE.Vector3(
          (Math.random() - 0.5) * 8.5,
          Math.random() * 6.0 + 1.5,
          (Math.random() - 0.5) * 8.5
        ),
        life: 0.28 + Math.random() * 0.16,
        maxLife: 0.44,
      });
    }
  }

  function findSwordLungeTarget(playerPos, forwardDir) {
    const targets = enemyLockTargetsProvider?.() || [];
    let best = null;
    let bestDist = 5.4;
    for (const t of targets) {
      const toT = new THREE.Vector3().subVectors(t.position, playerPos);
      toT.y = 0;
      const dist = toT.length();
      if (dist > bestDist || dist < 0.2) continue;
      const dot = toT.normalize().dot(new THREE.Vector3(forwardDir.x, 0, forwardDir.z).normalize());
      if (dot > 0.68) {
        bestDist = dist;
        best = t;
      }
    }
    return best;
  }

  function performSwordSlash() {
    if (swordCooldown > 0) return;
    swordCooldown = 0.42;

    const combo = swordComboIndex;
    swordComboIndex = (swordComboIndex + 1) % 2;
    player.triggerSwordSlash?.(combo);
    recoilBloom = Math.min(1, recoilBloom + 0.42);

    const playerPos = player.getPosition();
    const playerAim = player.getAimOrigin();
    const fwd = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw)).normalize();

    // Close-combat lunge toward enemy in front
    const lungeTarget = findSwordLungeTarget(playerPos, fwd);
    if (lungeTarget) {
      const lungeDir = new THREE.Vector3(
        lungeTarget.position.x - playerPos.x,
        0,
        lungeTarget.position.z - playerPos.z
      );
      const d = lungeDir.length();
      if (d > 1.3) {
        lungeDir.normalize();
        player.applyLungeImpulse?.(lungeDir.x, lungeDir.z, 17.5);
      }
    }

    // Blazing fire slash arc FX
    const arcMat = new THREE.MeshBasicMaterial({
      color: combo === 0 ? 0xff6a00 : 0xffaa00,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const arcMesh = new THREE.Mesh(swordArcGeo, arcMat);
    arcMesh.position.copy(playerAim).addScaledVector(fwd, 0.85);
    arcMesh.rotation.y = yaw + Math.PI * 0.14;
    arcMesh.rotation.x = Math.PI * 0.5 + (combo === 0 ? 0.35 : -0.35);
    arcMesh.rotation.z = combo === 0 ? -0.45 : 0.45;
    scene.add(arcMesh);
    activeSwordArcs.push({ mesh: arcMesh, mat: arcMat, life: 0, maxLife: 0.24 });
    spawnFireSparks(playerAim.clone().addScaledVector(fwd, 1.45), 10);

    // Cleave hit detection (3.9m range in front cone or < 1.9m point-blank)
    const targets = enemyLockTargetsProvider?.() || [];
    const swordHits = [];
    for (const t of targets) {
      const toT = new THREE.Vector3().subVectors(t.position, playerAim);
      const dist = toT.length();
      if (dist > 3.95) continue;
      const horizDir = new THREE.Vector3(toT.x, 0, toT.z);
      const hLen = horizDir.length();
      const dot = hLen > 0.01 ? horizDir.divideScalar(hLen).dot(fwd) : 1;
      if (dist <= 1.9 || dot >= 0.32) {
        swordHits.push({ enemyId: t.id, point: t.position.clone() });
        spawnFireSparks(t.position, 14);
      }
    }

    callbacks.onPlayerFire?.({
      weapon: 'flame_sword',
      overcharged: false,
      phase: 'fire',
      origin: playerAim,
      targetPoint: playerAim.clone().addScaledVector(fwd, 2.5),
      swordHits,
      enemyHit: swordHits[0] || null,
    });
    emitWeaponState();
  }

  function tryStartBurst() {
    if (player.isDead?.() || vehicle?.isOccupied?.()) return;
    if (activeWeapon === 'flame_sword') {
      performSwordSlash();
      return;
    }
    if (activeWeapon === 'plasma_pistol') {
      if (plasmaBattery >= 3) {
        isChargingPlasma = true;
      }
      return;
    }
    if (isReloading) return;
    if (burstShotsRemaining > 0 || burstCooldownTimer > 0) return;

    if (ammoInMag <= 0) {
      startReload();
      return;
    }

    burstShotsRemaining = Math.min(BURST_ROUNDS, ammoInMag);
    burstShotTimer = 0;
    fireSingleRound();
    burstShotsRemaining -= 1;
    burstShotTimer = BURST_SHOT_INTERVAL;
    if (burstShotsRemaining === 0) {
      burstCooldownTimer = BURST_COOLDOWN;
    }
  }

  // Event Listeners
  function onKeyDown(e) {
    if (player.isDead?.()) {
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        callbacks.onRespawnPressed?.();
      }
      return;
    }

    keys.add(e.code);

    if (e.code === 'Space' && !e.repeat) {
      jumpRequested = true;
    }
    if (e.code === 'Digit1' && !e.repeat) {
      switchWeapon('rifle');
    }
    if (e.code === 'Digit2' && !e.repeat) {
      switchWeapon('plasma_pistol');
    }
    if (e.code === 'Digit3' && !e.repeat) {
      switchWeapon('flame_sword');
    }
    if ((e.code === 'KeyG' || e.code === 'KeyQ') && !e.repeat) {
      callbacks.onThrowGrenadePressed?.();
    }
    if (e.code === 'KeyR' && !e.repeat) {
      startReload();
    }
    if (e.code === 'KeyE' && !e.repeat) {
      callbacks.onInteractPressed?.();
    }
  }

  function onKeyUp(e) {
    keys.delete(e.code);
  }

  function onMouseMove(e) {
    if (player.isDead?.()) return;
    const isLocked = document.pointerLockElement === domElement;
    if (!isLocked) return;

    yaw -= e.movementX * MOUSE_SENSITIVITY;
    pitch = THREE.MathUtils.clamp(
      pitch - e.movementY * MOUSE_SENSITIVITY,
      MIN_PITCH,
      MAX_PITCH
    );
  }

  function onMouseDown(e) {
    if (player.isDead?.()) return;
    if (document.pointerLockElement !== domElement && e.target !== domElement) return;
    if (e.button === 0) {
      isLeftMouseDown = true;
      tryStartBurst();
    } else if (e.button === 2) {
      isRightMouseDown = true;
      emitWeaponState();
    }
  }

  function onMouseUp(e) {
    if (e.button === 0) {
      isLeftMouseDown = false;
      if (activeWeapon === 'plasma_pistol' && isChargingPlasma) {
        const overcharged = plasmaCharge >= PLASMA_OVERCHARGE_THRESHOLD && plasmaBattery >= 15;
        isChargingPlasma = false;
        plasmaCharge = 0;
        player.setPlasmaChargeVisual?.(0);
        if (!player.isDead?.() && !vehicle?.isOccupied?.()) {
          firePlasmaBolt(overcharged);
        } else {
          emitWeaponState();
        }
      }
    } else if (e.button === 2) {
      isRightMouseDown = false;
      emitWeaponState();
    }
  }

  function onCanvasClick() {
    if (document.pointerLockElement !== domElement) {
      domElement.requestPointerLock?.();
    }
  }

  function onContextMenu(e) {
    e.preventDefault();
  }

  function onBlur() {
    keys.clear();
    isLeftMouseDown = false;
    isRightMouseDown = false;
  }

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('mousemove', onMouseMove);
  window.addEventListener('mousedown', onMouseDown);
  window.addEventListener('mouseup', onMouseUp);
  window.addEventListener('blur', onBlur);
  domElement.addEventListener('click', onCanvasClick);
  domElement.addEventListener('contextmenu', onContextMenu);

  // Initial weapon state push
  emitWeaponState();

  function updateEffects(dt) {
    if (muzzleFlashTimer > 0) {
      muzzleFlashTimer -= dt;
      if (muzzleFlashTimer <= 0) {
        muzzleFlashMesh.visible = false;
        muzzleLight.intensity = 0;
      }
    }

    for (let i = activeTracers.length - 1; i >= 0; i--) {
      const t = activeTracers[i];
      t.life -= dt;
      const moveStep = Math.min(t.distRemaining, t.speed * dt);
      t.mesh.position.addScaledVector(t.dir, moveStep);
      t.distRemaining -= moveStep;
      t.mesh.material.opacity = Math.max(0, t.life / t.maxLife);

      if (t.life <= 0 || t.distRemaining <= 0.05) {
        scene.remove(t.mesh);
        t.mesh.geometry.dispose();
        activeTracers.splice(i, 1);
      }
    }

    for (let i = activeSparks.length - 1; i >= 0; i--) {
      const s = activeSparks[i];
      s.life -= dt;
      s.vel.y -= 18 * dt;
      s.mesh.position.addScaledVector(s.vel, dt);
      s.mesh.material.opacity = Math.max(0, s.life / s.maxLife);
      if (s.life <= 0) {
        scene.remove(s.mesh);
        s.mesh.material.dispose();
        activeSparks.splice(i, 1);
      }
    }

    // Update homing Plasma Pistol bolts
    const aliveTargets = enemyLockTargetsProvider?.() || [];
    for (let i = activePlasmaBolts.length - 1; i >= 0; i--) {
      const b = activePlasmaBolts[i];
      b.life += dt;

      // Homing guidance toward locked enemy (or nearest alive enemy in front)
      if (b.overcharged) {
        let target = aliveTargets.find((t) => t.id === b.targetId);
        if (!target && aliveTargets.length > 0) {
          let bestD = 16;
          for (const cand of aliveTargets) {
            const d = cand.position.distanceTo(b.pos);
            if (d < bestD) {
              bestD = d;
              target = cand;
            }
          }
        }
        if (target) {
          const desired = new THREE.Vector3().subVectors(target.position, b.pos).normalize();
          const current = b.vel.clone().normalize();
          current.lerp(desired, Math.min(1, dt * 7.5)).normalize();
          b.vel.copy(current.multiplyScalar(b.speed));
        }
      }

      const step = b.vel.clone().multiplyScalar(dt);
      const nextPos = b.pos.clone().add(step);

      // Check proximity hit on alive enemies
      const hitRadius = b.overcharged ? 1.38 : 0.92;
      let hitEnemy = null;
      for (const t of aliveTargets) {
        if (nextPos.distanceTo(t.position) <= hitRadius) {
          hitEnemy = t;
          break;
        }
      }

      // Check level colliders / walkable floor
      let hitWorld = false;
      if (!hitEnemy) {
        const floorY = getWalkableHeight(nextPos.x, nextPos.z, b.pos.y + 0.8);
        if (nextPos.y <= floorY + 0.1) {
          hitWorld = true;
        } else {
          for (const c of colliders) {
            if (
              nextPos.x >= c.minX - 0.18 &&
              nextPos.x <= c.maxX + 0.18 &&
              nextPos.y >= c.minY - 0.18 &&
              nextPos.y <= c.maxY + 0.18 &&
              nextPos.z >= c.minZ - 0.18 &&
              nextPos.z <= c.maxZ + 0.18
            ) {
              hitWorld = true;
              break;
            }
          }
        }
      }

      b.pos.copy(nextPos);
      b.mesh.scale.setScalar(1 + Math.sin(b.life * 28) * 0.12);

      if (hitEnemy || hitWorld || b.life >= b.maxLife) {
        if (hitEnemy) {
          spawnSparks(b.pos, true);
          if (b.overcharged) spawnEmpRing(b.pos);
          callbacks.onPlayerFire?.({
            weapon: 'plasma_pistol',
            overcharged: b.overcharged,
            phase: 'impact',
            origin: b.origin,
            targetPoint: b.pos.clone(),
            enemyHit: {
              enemyId: hitEnemy.id,
              point: b.pos.clone(),
            },
          });
        } else if (hitWorld) {
          spawnSparks(b.pos, true);
          if (b.overcharged) spawnEmpRing(b.pos);
        }

        scene.remove(b.mesh);
        b.coreMat.dispose();
        b.auraMat.dispose();
        activePlasmaBolts.splice(i, 1);
      }
    }

    for (let i = activeEmpRings.length - 1; i >= 0; i--) {
      const r = activeEmpRings[i];
      r.life += dt;
      const t = r.life / r.maxLife;
      r.mesh.scale.setScalar(1 + t * 5.2);
      r.mat.opacity = Math.max(0, 0.95 * (1 - t));
      if (r.life >= r.maxLife) {
        scene.remove(r.mesh);
        r.mat.dispose();
        activeEmpRings.splice(i, 1);
      }
    }

    for (let i = activeSwordArcs.length - 1; i >= 0; i--) {
      const a = activeSwordArcs[i];
      a.life += dt;
      const t = a.life / a.maxLife;
      a.mesh.scale.setScalar(0.85 + t * 0.65);
      a.mat.opacity = Math.max(0, 0.92 * (1 - t));
      if (a.life >= a.maxLife) {
        scene.remove(a.mesh);
        a.mat.dispose();
        activeSwordArcs.splice(i, 1);
      }
    }
  }

  function updateCamera(dt) {
    const inVehicle = Boolean(vehicle?.isOccupied?.());
    const targetAds =
      isRightMouseDown && !player.isDead?.() && !inVehicle && activeWeapon !== 'flame_sword' ? 1 : 0;
    adsLerp = THREE.MathUtils.lerp(adsLerp, targetAds, Math.min(1, dt * 12));

    let offsetRight = THREE.MathUtils.lerp(HIP_OFFSET.right, ADS_OFFSET.right, adsLerp);
    let offsetUp = THREE.MathUtils.lerp(HIP_OFFSET.up, ADS_OFFSET.up, adsLerp);
    let desiredBack = THREE.MathUtils.lerp(HIP_OFFSET.back, ADS_OFFSET.back, adsLerp);
    let targetFov = THREE.MathUtils.lerp(HIP_OFFSET.fov, ADS_OFFSET.fov, adsLerp);

    if (inVehicle) {
      offsetRight = VEHICLE_OFFSET.right;
      offsetUp = VEHICLE_OFFSET.up;
      desiredBack = VEHICLE_OFFSET.back;
      targetFov = VEHICLE_OFFSET.fov;
      // Gently trail behind Warthog heading when driving
      if (vehicle.getSpeed() > 2.0 && !keys.has('ArrowLeft') && !keys.has('ArrowRight')) {
        yaw = lerpAngle(yaw, vehicle.getYaw(), Math.min(1, dt * 2.2));
      }
    }

    if (Math.abs(camera.fov - targetFov) > 0.02) {
      camera.fov = targetFov;
      camera.updateProjectionMatrix();
    }

    const effectivePitch = THREE.MathUtils.clamp(
      pitch + cameraRecoilPitch,
      MIN_PITCH,
      MAX_PITCH + 0.05
    );

    const sinY = Math.sin(yaw);
    const cosY = Math.cos(yaw);
    const cosP = Math.cos(effectivePitch);
    const sinP = Math.sin(effectivePitch);

    const rightVec = new THREE.Vector3(cosY, 0, -sinY);
    const aimDir = new THREE.Vector3(-sinY * cosP, sinP, -cosY * cosP).normalize();

    const playerPos = player.getPosition();
    const pivot = new THREE.Vector3(
      playerPos.x + rightVec.x * offsetRight,
      playerPos.y + offsetUp,
      playerPos.z + rightVec.z * offsetRight
    );

    // Prevent camera from clipping into colliders, terrain, or subterranean ceiling
    let safeBack = desiredBack;
    const backDir = aimDir.clone().negate();

    if (solidHitMeshes.length > 0 && !inVehicle) {
      camRaycaster.set(pivot, backDir);
      camRaycaster.far = desiredBack + 0.35;
      const hits = camRaycaster.intersectObjects(solidHitMeshes, true);
      if (hits.length > 0 && hits[0].distance < safeBack + 0.28) {
        safeBack = Math.max(0.65, hits[0].distance - 0.3);
      }
    }

    // Also verify against AABB colliders directly
    for (const c of colliders) {
      const steps = 4;
      for (let s = 1; s <= steps; s++) {
        const d = (safeBack * s) / steps;
        const tx = pivot.x + backDir.x * d;
        const ty = pivot.y + backDir.y * d;
        const tz = pivot.z + backDir.z * d;
        if (
          tx >= c.minX - 0.22 &&
          tx <= c.maxX + 0.22 &&
          ty >= c.minY - 0.22 &&
          ty <= c.maxY + 0.22 &&
          tz >= c.minZ - 0.22 &&
          tz <= c.maxZ + 0.22
        ) {
          safeBack = Math.max(0.65, (safeBack * (s - 1)) / steps);
          break;
        }
      }
    }

    // Clamp above terrain / bridge / subterranean floor
    for (let s = 1; s <= 4; s++) {
      const d = (safeBack * s) / 4;
      const tx = pivot.x + backDir.x * d;
      const ty = pivot.y + backDir.y * d;
      const tz = pivot.z + backDir.z * d;
      const minFloor = getWalkableHeight(tx, tz, pivot.y) + 0.38;
      if (ty < minFloor && backDir.y < -0.05) {
        const maxD = (pivot.y - minFloor) / Math.max(0.05, -backDir.y);
        safeBack = Math.max(0.65, Math.min(safeBack, maxD));
      }
    }

    const pullRate = safeBack < currentBackDist ? 24 : 10;
    currentBackDist = THREE.MathUtils.lerp(currentBackDist, safeBack, Math.min(1, dt * pullRate));

    const camPos = pivot.clone().addScaledVector(backDir, currentBackDist);
    const groundClamp = getWalkableHeight(camPos.x, camPos.z, pivot.y) + 0.35;
    if (camPos.y < groundClamp) {
      camPos.y = groundClamp;
    }
    const ceilingClamp = getCeilingHeight(camPos.x, camPos.z, pivot.y) - 0.35;
    if (camPos.y > ceilingClamp) {
      camPos.y = ceilingClamp;
    }

    camera.position.copy(camPos);
    const lookTarget = pivot.clone().addScaledVector(aimDir, 30);
    camera.lookAt(lookTarget);
  }

  function update(dt, elapsed) {
    const dead = Boolean(player.isDead?.());
    const inVehicle = Boolean(vehicle?.isOccupied?.());

    // Keyboard turning fallback (Arrow keys)
    if (!dead) {
      if (keys.has('ArrowLeft')) yaw += KEY_TURN_SPEED * dt;
      if (keys.has('ArrowRight')) yaw -= KEY_TURN_SPEED * dt;
      if (keys.has('ArrowUp')) {
        pitch = THREE.MathUtils.clamp(pitch + KEY_TURN_SPEED * 0.7 * dt, MIN_PITCH, MAX_PITCH);
      }
      if (keys.has('ArrowDown')) {
        pitch = THREE.MathUtils.clamp(pitch - KEY_TURN_SPEED * 0.7 * dt, MIN_PITCH, MAX_PITCH);
      }
    }

    // Decay recoil bloom, camera recoil kick & sword cooldown
    const hadBloom = recoilBloom > 0;
    recoilBloom = Math.max(0, recoilBloom - dt * 2.4);
    cameraRecoilPitch = Math.max(0, cameraRecoilPitch - dt * 0.14);
    if (swordCooldown > 0) {
      swordCooldown = Math.max(0, swordCooldown - dt);
    }

    // Track lunge target availability for Flaming Sword reticle indicator
    let nextSwordTarget = false;
    if (activeWeapon === 'flame_sword' && !dead && !inVehicle) {
      const fwd = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw)).normalize();
      nextSwordTarget = Boolean(findSwordLungeTarget(player.getPosition(), fwd));
    }
    const swordTargetChanged = nextSwordTarget !== swordTargetInRange;
    swordTargetInRange = nextSwordTarget;

    if ((hadBloom || swordTargetChanged) && !isReloading) {
      emitWeaponState();
    }

    // Plasma Pistol charging & passive battery recharge
    if (activeWeapon === 'plasma_pistol' && !dead && !inVehicle) {
      if (isChargingPlasma && isLeftMouseDown && plasmaBattery >= 3) {
        plasmaCharge = Math.min(1, plasmaCharge + dt / PLASMA_CHARGE_TIME);
        player.setPlasmaChargeVisual?.(plasmaCharge);
        emitWeaponState();
      } else if (!isChargingPlasma && plasmaBattery < 100) {
        plasmaBattery = Math.min(100, plasmaBattery + dt * 7.5);
      }
    } else {
      if (isChargingPlasma) {
        isChargingPlasma = false;
        plasmaCharge = 0;
        player.setPlasmaChargeVisual?.(0);
      }
      if (plasmaBattery < 100) {
        plasmaBattery = Math.min(100, plasmaBattery + dt * 9.0);
      }
    }

    // Rifle reload progress
    if (activeWeapon === 'rifle' && isReloading && !dead && !inVehicle) {
      reloadTimer += dt;
      if (reloadTimer >= RELOAD_DURATION) {
        const needed = MAG_SIZE - ammoInMag;
        const loaded = Math.min(needed, reserveAmmo);
        ammoInMag += loaded;
        reserveAmmo -= loaded;
        isReloading = false;
        reloadTimer = 0;
      }
      emitWeaponState();
    }

    // Rifle burst fire progression
    if (activeWeapon === 'rifle' && !dead && !inVehicle && !isReloading) {
      if (burstCooldownTimer > 0) {
        burstCooldownTimer = Math.max(0, burstCooldownTimer - dt);
      }
      if (burstShotsRemaining > 0) {
        burstShotTimer -= dt;
        if (burstShotTimer <= 0) {
          fireSingleRound();
          burstShotsRemaining -= 1;
          burstShotTimer = BURST_SHOT_INTERVAL;
          if (burstShotsRemaining === 0) {
            burstCooldownTimer = BURST_COOLDOWN;
          }
        }
      } else if (isLeftMouseDown && burstCooldownTimer <= 0) {
        tryStartBurst();
      }
    }

    // Vehicle driving update
    if (vehicle) {
      if (inVehicle && !dead) {
        vehicle.update(dt, elapsed, {
          forward: keys.has('KeyW'),
          backward: keys.has('KeyS'),
          left: keys.has('KeyA'),
          right: keys.has('KeyD'),
          handbrake: keys.has('Space'),
        });
      } else {
        vehicle.update(dt, elapsed, {});
      }
    }

    // Update player movement & articulated pose
    const inputState = {
      forward: keys.has('KeyW'),
      backward: keys.has('KeyS'),
      left: keys.has('KeyA'),
      right: keys.has('KeyD'),
      sprint: keys.has('ShiftLeft') || keys.has('ShiftRight'),
      jump: jumpRequested,
      yaw,
      pitch,
      ads: isRightMouseDown && !dead && !inVehicle,
    };
    jumpRequested = false;

    player.update(dt, elapsed, inputState);
    updateCamera(dt);
    updateEffects(dt);
  }

  return {
    update,
    cameraController: {
      getYaw() {
        return yaw;
      },
      getPitch() {
        return pitch;
      },
      setYawPitch(nextYaw, nextPitch = -0.04) {
        yaw = nextYaw;
        pitch = THREE.MathUtils.clamp(nextPitch, MIN_PITCH, MAX_PITCH);
      },
      isADS() {
        return isRightMouseDown && !player.isDead?.() && !vehicle?.isOccupied?.() && activeWeapon !== 'flame_sword';
      },
      getAimRay() {
        camera.updateMatrixWorld(true);
        aimRaycaster.setFromCamera(centerNDC, camera);
        return {
          origin: player.getAimOrigin(),
          direction: aimRaycaster.ray.direction.clone().normalize(),
        };
      },
      isPointerLocked() {
        return document.pointerLockElement === domElement;
      },
      requestPointerLock() {
        domElement.requestPointerLock?.();
      },
    },
    weapon: {
      getState: getWeaponState,
      switchWeapon,
      setEnemyHitTargets(meshes) {
        enemyHitTargets = Array.isArray(meshes) ? meshes : [];
      },
      setEnemyLockTargetsProvider(fn) {
        enemyLockTargetsProvider = typeof fn === 'function' ? fn : null;
      },
      resetAmmo,
    },
  };
}
