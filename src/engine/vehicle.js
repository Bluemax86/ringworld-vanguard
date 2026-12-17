import * as THREE from 'three';
import { WARTHOG_SPAWN, WORLD_RADIUS } from '../config.js';

const MAX_FORWARD_SPEED = 24.0;
const MAX_REVERSE_SPEED = 10.0;
const ACCEL_RATE = 28.0;
const BRAKE_RATE = 36.0;
const COAST_DRAG = 11.0;
const STEER_RATE = 2.15;
const VEHICLE_RADIUS = 1.42;
const ENTER_RADIUS = 4.6;

/**
 * Builds the procedural 3-seater M12 Warthog-style scout buggy and handles
 * off-road driving physics, 4-wheel suspension pitch/roll, and collision sliding.
 */
export function createWarthog(scene, textures, colliders, getWalkableHeight) {
  const group = new THREE.Group();
  group.name = 'warthog-buggy';
  scene.add(group);

  // Materials
  const oliveArmorMat = new THREE.MeshStandardMaterial({
    map: textures.armorColor || null,
    color: 0x5f704c,
    metalness: 0.48,
    roughness: 0.44,
  });
  const darkMetalMat = new THREE.MeshStandardMaterial({
    color: 0x20272e,
    metalness: 0.72,
    roughness: 0.36,
  });
  const gunmetalMat = new THREE.MeshStandardMaterial({
    color: 0x35404a,
    metalness: 0.65,
    roughness: 0.38,
  });
  const rubberMat = new THREE.MeshStandardMaterial({
    color: 0x16191d,
    metalness: 0.1,
    roughness: 0.88,
  });
  const rimMat = new THREE.MeshStandardMaterial({
    color: 0x6c7a56,
    metalness: 0.62,
    roughness: 0.34,
  });
  const seatMat = new THREE.MeshStandardMaterial({
    color: 0x1b2025,
    metalness: 0.2,
    roughness: 0.72,
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x66c8e8,
    metalness: 0.85,
    roughness: 0.12,
    transparent: true,
    opacity: 0.44,
  });
  const headlightMat = new THREE.MeshStandardMaterial({
    color: 0xe6fbff,
    emissive: 0xbef6ff,
    emissiveIntensity: 2.0,
    roughness: 0.1,
  });
  const taillightMat = new THREE.MeshStandardMaterial({
    color: 0xff3b2f,
    emissive: 0xff2218,
    emissiveIntensity: 1.5,
    roughness: 0.2,
  });
  const cyanDashMat = new THREE.MeshStandardMaterial({
    color: 0x00e5ff,
    emissive: 0x00e5ff,
    emissiveIntensity: 1.4,
    roughness: 0.2,
  });

  function part(geo, mat, castShadow = true) {
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = castShadow;
    m.receiveShadow = true;
    return m;
  }

  // Chassis body pivot (tilts for suspension pitch/roll)
  const chassisTilt = new THREE.Group();
  group.add(chassisTilt);

  // Lower Skidplate & Frame
  const frameBase = part(new THREE.BoxGeometry(1.75, 0.28, 4.15), darkMetalMat);
  frameBase.position.set(0, 0.54, 0);
  chassisTilt.add(frameBase);

  // Main Cab Tub Floor & Side Skirts
  const cabFloor = part(new THREE.BoxGeometry(1.88, 0.14, 2.3), darkMetalMat);
  cabFloor.position.set(0, 0.68, 0.05);
  chassisTilt.add(cabFloor);

  for (const side of [-1, 1]) {
    const sideSkirt = part(new THREE.BoxGeometry(0.18, 0.42, 2.45), oliveArmorMat);
    sideSkirt.position.set(side * 0.92, 0.86, 0.15);
    chassisTilt.add(sideSkirt);
  }

  // Faceted Armored Front Hood
  const hoodMain = part(new THREE.BoxGeometry(1.62, 0.36, 1.42), oliveArmorMat);
  hoodMain.position.set(0, 1.0, -1.42);
  hoodMain.rotation.x = 0.12;
  chassisTilt.add(hoodMain);

  const noseBevel = part(new THREE.BoxGeometry(1.42, 0.32, 0.52), oliveArmorMat);
  noseBevel.position.set(0, 0.86, -2.14);
  noseBevel.rotation.x = 0.36;
  chassisTilt.add(noseBevel);

  // Heavy Front Bullbar Bumper & Tow Hooks
  const bullbarCenter = part(new THREE.BoxGeometry(1.72, 0.24, 0.24), gunmetalMat);
  bullbarCenter.position.set(0, 0.72, -2.38);
  chassisTilt.add(bullbarCenter);

  for (const side of [-1, 1]) {
    const barUpright = part(new THREE.BoxGeometry(0.12, 0.46, 0.14), gunmetalMat);
    barUpright.position.set(side * 0.56, 0.94, -2.38);
    barUpright.rotation.x = -0.22;
    chassisTilt.add(barUpright);

    const hook = part(new THREE.TorusGeometry(0.08, 0.025, 6, 12), gunmetalMat, false);
    hook.position.set(side * 0.42, 0.62, -2.48);
    chassisTilt.add(hook);

    // Headlights
    const headlight = part(new THREE.BoxGeometry(0.24, 0.13, 0.08), headlightMat, false);
    headlight.position.set(side * 0.54, 0.92, -2.26);
    chassisTilt.add(headlight);

    // Flared Wheel Fenders (Front & Rear)
    const fFender = part(new THREE.BoxGeometry(0.42, 0.14, 1.05), oliveArmorMat);
    fFender.position.set(side * 1.04, 1.15, -1.55);
    fFender.rotation.z = side * -0.14;
    chassisTilt.add(fFender);

    const rFender = part(new THREE.BoxGeometry(0.44, 0.14, 1.15), oliveArmorMat);
    rFender.position.set(side * 1.06, 1.18, 1.5);
    rFender.rotation.z = side * -0.14;
    chassisTilt.add(rFender);

    // Taillights
    const taillight = part(new THREE.BoxGeometry(0.24, 0.12, 0.08), taillightMat, false);
    taillight.position.set(side * 0.66, 0.96, 2.22);
    chassisTilt.add(taillight);
  }

  // Windshield Frame & Translucent Armored Glass
  const dash = part(new THREE.BoxGeometry(1.64, 0.34, 0.36), darkMetalMat);
  dash.position.set(0, 1.14, -0.78);
  chassisTilt.add(dash);

  const dashScreen = part(new THREE.BoxGeometry(0.55, 0.12, 0.04), cyanDashMat, false);
  dashScreen.position.set(-0.42, 1.24, -0.6);
  dashScreen.rotation.x = -0.35;
  chassisTilt.add(dashScreen);

  const steeringWheelGroup = new THREE.Group();
  steeringWheelGroup.position.set(-0.46, 1.16, -0.54);
  steeringWheelGroup.rotation.x = 0.48;
  const wheelRim = part(new THREE.TorusGeometry(0.16, 0.025, 8, 18), gunmetalMat, false);
  const wheelSpoke = part(new THREE.BoxGeometry(0.28, 0.03, 0.02), gunmetalMat, false);
  steeringWheelGroup.add(wheelRim, wheelSpoke);
  chassisTilt.add(steeringWheelGroup);

  const windshield = part(new THREE.BoxGeometry(1.56, 0.56, 0.05), glassMat, false);
  windshield.position.set(0, 1.52, -0.68);
  windshield.rotation.x = 0.45;
  chassisTilt.add(windshield);

  // Tubular Roll Cage
  for (const side of [-1, 1]) {
    const aPillar = part(new THREE.CylinderGeometry(0.045, 0.045, 0.95, 8), gunmetalMat);
    aPillar.position.set(side * 0.82, 1.54, -0.62);
    aPillar.rotation.x = 0.45;
    chassisTilt.add(aPillar);

    const roofRail = part(new THREE.CylinderGeometry(0.045, 0.045, 1.5, 8), gunmetalMat);
    roofRail.rotation.x = Math.PI / 2;
    roofRail.position.set(side * 0.82, 1.92, 0.25);
    chassisTilt.add(roofRail);

    const bPillar = part(new THREE.CylinderGeometry(0.045, 0.045, 0.98, 8), gunmetalMat);
    bPillar.position.set(side * 0.82, 1.48, 0.96);
    bPillar.rotation.x = -0.15;
    chassisTilt.add(bPillar);
  }
  const roofCross = part(new THREE.CylinderGeometry(0.045, 0.045, 1.72, 8), gunmetalMat);
  roofCross.rotation.z = Math.PI / 2;
  roofCross.position.set(0, 1.92, -0.2);
  chassisTilt.add(roofCross);

  const roofCrossRear = roofCross.clone();
  roofCrossRear.position.z = 0.92;
  chassisTilt.add(roofCrossRear);

  // Seats 1 & 2: Driver (Left) + Passenger (Right)
  for (const side of [-1, 1]) {
    const seatBase = part(new THREE.BoxGeometry(0.52, 0.14, 0.52), seatMat);
    seatBase.position.set(side * 0.45, 0.78, -0.02);
    chassisTilt.add(seatBase);

    const seatBack = part(new THREE.BoxGeometry(0.5, 0.68, 0.14), seatMat);
    seatBack.position.set(side * 0.45, 1.12, 0.22);
    seatBack.rotation.x = -0.16;
    chassisTilt.add(seatBack);
  }

  // Driver seat anchor transform for seated Spartan player
  const driverSeatNode = new THREE.Object3D();
  driverSeatNode.position.set(-0.45, 0.58, -0.04);
  chassisTilt.add(driverSeatNode);

  // Seat 3: Rear Elevated Gunner Deck + Procedural 3-Barrel Rotary Chain-Gun Turret
  const rearDeck = part(new THREE.BoxGeometry(1.76, 0.46, 1.65), oliveArmorMat);
  rearDeck.position.set(0, 0.92, 1.38);
  chassisTilt.add(rearDeck);

  const turretRing = part(new THREE.CylinderGeometry(0.52, 0.58, 0.14, 14), darkMetalMat);
  turretRing.position.set(0, 1.2, 1.35);
  chassisTilt.add(turretRing);

  const turretGroup = new THREE.Group();
  turretGroup.position.set(0, 1.28, 1.35);
  chassisTilt.add(turretGroup);

  const turretPost = part(new THREE.CylinderGeometry(0.11, 0.14, 0.95, 10), gunmetalMat);
  turretPost.position.set(0, 0.46, 0);
  turretGroup.add(turretPost);

  // Gunner stand footplate
  const gunnerPlate = part(new THREE.BoxGeometry(0.75, 0.08, 0.55), darkMetalMat);
  gunnerPlate.position.set(0, -0.02, 0.42);
  turretGroup.add(gunnerPlate);

  const turretCradle = new THREE.Group();
  turretCradle.position.set(0, 0.95, 0);
  turretGroup.add(turretCradle);

  const turretBody = part(new THREE.BoxGeometry(0.28, 0.26, 0.68), gunmetalMat);
  turretBody.position.set(0, 0, -0.05);
  turretCradle.add(turretBody);

  const ammoDrum = part(new THREE.CylinderGeometry(0.18, 0.18, 0.24, 12), oliveArmorMat);
  ammoDrum.rotation.z = Math.PI / 2;
  ammoDrum.position.set(0.24, -0.06, 0);
  turretCradle.add(ammoDrum);

  // Armored V-Shaped Gun Shield
  const gunShield = part(new THREE.BoxGeometry(0.76, 0.48, 0.06), oliveArmorMat);
  gunShield.position.set(0, 0.08, -0.34);
  gunShield.rotation.x = 0.18;
  turretCradle.add(gunShield);

  // 3 Rotary Gatling Barrels
  const barrelCluster = new THREE.Group();
  barrelCluster.position.set(0, 0.02, -0.78);
  turretCradle.add(barrelCluster);
  for (let b = 0; b < 3; b++) {
    const a = (b * Math.PI * 2) / 3;
    const barrel = part(new THREE.CylinderGeometry(0.032, 0.032, 1.05, 8), darkMetalMat);
    barrel.rotation.x = Math.PI / 2;
    barrel.position.set(Math.cos(a) * 0.065, Math.sin(a) * 0.065, 0);
    barrelCluster.add(barrel);
  }
  const barrelCollar = part(new THREE.CylinderGeometry(0.11, 0.11, 0.08, 10), gunmetalMat);
  barrelCollar.rotation.x = Math.PI / 2;
  barrelCollar.position.z = -0.36;
  barrelCluster.add(barrelCollar);

  // 4 Articulated Off-Road Suspension Wheels
  const wheelCoords = [
    { x: -1.16, z: -1.55, isFront: true },
    { x: 1.16, z: -1.55, isFront: true },
    { x: -1.18, z: 1.5, isFront: false },
    { x: 1.18, z: 1.5, isFront: false },
  ];

  const wheels = wheelCoords.map((wc) => {
    const steerPivot = new THREE.Group();
    steerPivot.position.set(wc.x, 0.56, wc.z);
    group.add(steerPivot);

    // Suspension wishbone strut
    const strut = part(new THREE.BoxGeometry(0.48, 0.1, 0.14), gunmetalMat);
    strut.position.set(wc.x < 0 ? 0.24 : -0.24, 0.08, 0);
    strut.rotation.z = wc.x < 0 ? -0.22 : 0.22;
    steerPivot.add(strut);

    const spinPivot = new THREE.Group();
    steerPivot.add(spinPivot);

    const tire = part(new THREE.CylinderGeometry(0.56, 0.56, 0.44, 18), rubberMat);
    tire.rotation.z = Math.PI / 2;
    spinPivot.add(tire);

    const rim = part(new THREE.CylinderGeometry(0.32, 0.32, 0.46, 10), rimMat);
    rim.rotation.z = Math.PI / 2;
    spinPivot.add(rim);

    const hub = part(new THREE.CylinderGeometry(0.13, 0.13, 0.49, 8), darkMetalMat, false);
    hub.rotation.z = Math.PI / 2;
    spinPivot.add(hub);

    return { steerPivot, spinPivot, isFront: wc.isFront, localX: wc.x, localZ: wc.z };
  });

  // Physics State
  const position = new THREE.Vector3(
    WARTHOG_SPAWN.x,
    getWalkableHeight(WARTHOG_SPAWN.x, WARTHOG_SPAWN.z),
    WARTHOG_SPAWN.z
  );
  let yaw = WARTHOG_SPAWN.yaw;
  let forwardSpeed = 0;
  let steerAngle = 0;
  let occupied = false;
  let verticalVel = 0;
  const velocity = new THREE.Vector3();

  group.position.copy(position);
  group.rotation.y = yaw;

  function resolveVehicleCollisions(pos) {
    const vBottom = pos.y + 0.35;
    const vTop = pos.y + 2.1;

    for (const c of colliders) {
      if (vTop <= c.minY || vBottom >= c.maxY) continue;
      const closestX = Math.max(c.minX, Math.min(pos.x, c.maxX));
      const closestZ = Math.max(c.minZ, Math.min(pos.z, c.maxZ));
      const dx = pos.x - closestX;
      const dz = pos.z - closestZ;
      const distSq = dx * dx + dz * dz;

      if (distSq < VEHICLE_RADIUS * VEHICLE_RADIUS) {
        const dist = Math.sqrt(distSq);
        if (dist > 0.0001) {
          const nx = dx / dist;
          const nz = dz / dist;
          pos.x += nx * (VEHICLE_RADIUS - dist);
          pos.z += nz * (VEHICLE_RADIUS - dist);
          // Dampen speed on head-on bump
          forwardSpeed *= 0.68;
        } else {
          pos.x += VEHICLE_RADIUS;
          forwardSpeed = 0;
        }
      }
    }

    const radial = Math.hypot(pos.x, pos.z);
    if (radial > WORLD_RADIUS - 1.5) {
      const s = (WORLD_RADIUS - 1.5) / radial;
      pos.x *= s;
      pos.z *= s;
      forwardSpeed *= 0.5;
    }
  }

  function sampleWheelTerrainY(lx, lz, sinY, cosY, refY) {
    const wx = position.x + lx * cosY + lz * sinY;
    const wz = position.z - lx * sinY + lz * cosY;
    return getWalkableHeight(wx, wz, refY + 1.6);
  }

  function alignToTerrain(dt) {
    const sinY = Math.sin(yaw);
    const cosY = Math.cos(yaw);

    const hFL = sampleWheelTerrainY(-1.1, -1.5, sinY, cosY, position.y);
    const hFR = sampleWheelTerrainY(1.1, -1.5, sinY, cosY, position.y);
    const hRL = sampleWheelTerrainY(-1.1, 1.5, sinY, cosY, position.y);
    const hRR = sampleWheelTerrainY(1.1, 1.5, sinY, cosY, position.y);

    const avgY = (hFL + hFR + hRL + hRR) * 0.25;
    if (position.y > avgY + 0.12) {
      verticalVel -= 22 * dt;
      position.y = Math.max(avgY, position.y + verticalVel * dt);
    } else {
      verticalVel = 0;
      position.y = THREE.MathUtils.lerp(position.y, avgY, Math.min(1, dt * 16));
    }

    const frontY = (hFL + hFR) * 0.5;
    const rearY = (hRL + hRR) * 0.5;
    const leftY = (hFL + hRL) * 0.5;
    const rightY = (hFR + hRR) * 0.5;

    const targetPitch = Math.atan2(frontY - rearY, 3.0);
    const targetRoll = Math.atan2(leftY - rightY, 2.2);

    chassisTilt.rotation.x = THREE.MathUtils.lerp(chassisTilt.rotation.x, targetPitch, Math.min(1, dt * 10));
    chassisTilt.rotation.z = THREE.MathUtils.lerp(chassisTilt.rotation.z, targetRoll, Math.min(1, dt * 10));
  }

  function resetToSpawn() {
    position.set(
      WARTHOG_SPAWN.x,
      getWalkableHeight(WARTHOG_SPAWN.x, WARTHOG_SPAWN.z),
      WARTHOG_SPAWN.z
    );
    yaw = WARTHOG_SPAWN.yaw;
    forwardSpeed = 0;
    steerAngle = 0;
    verticalVel = 0;
    occupied = false;
    velocity.set(0, 0, 0);
    chassisTilt.rotation.set(0, 0, 0);
    group.position.copy(position);
    group.rotation.y = yaw;
  }

  function update(dt, elapsed, driveInput = {}) {
    const throttle = (driveInput.forward ? 1 : 0) - (driveInput.backward ? 1 : 0);
    const steerInput = (driveInput.left ? 1 : 0) - (driveInput.right ? 1 : 0);
    const handbrake = Boolean(driveInput.handbrake);

    if (occupied) {
      if (throttle > 0) {
        forwardSpeed = Math.min(MAX_FORWARD_SPEED, forwardSpeed + ACCEL_RATE * dt);
      } else if (throttle < 0) {
        if (forwardSpeed > 0.5) {
          forwardSpeed = Math.max(0, forwardSpeed - BRAKE_RATE * dt);
        } else {
          forwardSpeed = Math.max(-MAX_REVERSE_SPEED, forwardSpeed - ACCEL_RATE * 0.72 * dt);
        }
      } else {
        const drag = COAST_DRAG * dt;
        if (Math.abs(forwardSpeed) <= drag) forwardSpeed = 0;
        else forwardSpeed -= Math.sign(forwardSpeed) * drag;
      }

      if (handbrake) {
        forwardSpeed *= Math.max(0, 1 - dt * 2.4);
      }

      const targetSteer = steerInput * 0.48;
      steerAngle = THREE.MathUtils.lerp(steerAngle, targetSteer, Math.min(1, dt * 11));

      // Turn proportional to speed (with handbrake drift bonus)
      const speedFactor = Math.min(1, Math.abs(forwardSpeed) / 4.5);
      const turnDir = forwardSpeed >= -0.1 ? 1 : -1;
      const driftBoost = handbrake && Math.abs(forwardSpeed) > 5 ? 1.45 : 1.0;
      yaw += steerInput * STEER_RATE * speedFactor * turnDir * driftBoost * dt;
    } else {
      // Unoccupied friction coast
      const drag = COAST_DRAG * 1.8 * dt;
      if (Math.abs(forwardSpeed) <= drag) forwardSpeed = 0;
      else forwardSpeed -= Math.sign(forwardSpeed) * drag;
      steerAngle = THREE.MathUtils.lerp(steerAngle, 0, Math.min(1, dt * 6));
    }

    const sinY = Math.sin(yaw);
    const cosY = Math.cos(yaw);
    velocity.set(-sinY * forwardSpeed, 0, -cosY * forwardSpeed);

    position.x += velocity.x * dt;
    position.z += velocity.z * dt;
    resolveVehicleCollisions(position);
    alignToTerrain(dt);

    group.position.copy(position);
    group.rotation.y = yaw;

    // Visual wheel steering, wheel spin, steering wheel & subtle turret scan
    const wheelOmega = (forwardSpeed / 0.56) * dt;
    for (const w of wheels) {
      if (w.isFront) {
        w.steerPivot.rotation.y = steerAngle;
      }
      w.spinPivot.rotation.x -= wheelOmega;
    }
    steeringWheelGroup.rotation.z = steerAngle * 1.8;
    turretGroup.rotation.y = occupied ? Math.sin(elapsed * 0.7) * 0.12 : Math.sin(elapsed * 0.45) * 0.25;
  }

  function getDriverSeatWorldTransform() {
    group.updateMatrixWorld(true);
    return {
      position: driverSeatNode.getWorldPosition(new THREE.Vector3()),
      quaternion: group.getWorldQuaternion(new THREE.Quaternion()),
    };
  }

  function getExitPosition() {
    // Exit on driver's left side (-X local), fallback to right (+X) if blocked
    const sinY = Math.sin(yaw);
    const cosY = Math.cos(yaw);
    const candidates = [-2.25, 2.25];
    for (const sideX of candidates) {
      const ex = position.x + cosY * sideX;
      const ez = position.z - sinY * sideX;
      const ey = getWalkableHeight(ex, ez, position.y + 1.5);
      let blocked = false;
      for (const c of colliders) {
        if (
          ex >= c.minX - 0.5 &&
          ex <= c.maxX + 0.5 &&
          ez >= c.minZ - 0.5 &&
          ez <= c.maxZ + 0.5 &&
          ey + 1.5 > c.minY &&
          ey + 0.2 < c.maxY
        ) {
          blocked = true;
          break;
        }
      }
      if (!blocked) {
        return new THREE.Vector3(ex, ey, ez);
      }
    }
    return new THREE.Vector3(position.x, position.y + 0.5, position.z - 2.4);
  }

  return {
    group,
    update,
    resetToSpawn,
    getPosition() {
      return position.clone();
    },
    getVelocity() {
      return velocity.clone();
    },
    getSpeed() {
      return Math.abs(forwardSpeed);
    },
    getYaw() {
      return yaw;
    },
    isOccupied() {
      return occupied;
    },
    setOccupied(val) {
      occupied = Boolean(val);
    },
    getDriverSeatWorldTransform,
    getExitPosition,
    getDistanceTo(playerPos) {
      if (!playerPos) return Infinity;
      return Math.hypot(playerPos.x - position.x, playerPos.z - position.z);
    },
    canEnter(playerPos) {
      if (occupied || !playerPos) return false;
      return (
        Math.hypot(playerPos.x - position.x, playerPos.z - position.z) <= ENTER_RADIUS &&
        Math.abs(playerPos.y - position.y) < 3.5
      );
    },
  };
}
