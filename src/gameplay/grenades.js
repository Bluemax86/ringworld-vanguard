import * as THREE from 'three';
import { GRENADE_PICKUPS } from '../config.js';
import { sfx } from '../audio/sfx.js';

const AUTO_LOOT_RADIUS = 1.65;
const INTERACT_LOOT_RADIUS = 3.6;
const MAX_GRENADES = 8;
const INITIAL_GRENADES = 2;
const FUSE_DURATION = 1.55;
const BLAST_RADIUS = 7.5;
const MAX_BLAST_DAMAGE = 130;

/**
 * Manages lootable grenade pickups across the battlefield & inside the subterranean alien base,
 * plus thrown grenade bounce physics and explosive splash detonations.
 */
export function createGrenadesSystem(engine, { onEnemyBlast, onLootToast } = {}) {
  const { scene, colliders, getWalkableHeight, getCeilingHeight = () => Infinity } = engine;

  const rootGroup = new THREE.Group();
  rootGroup.name = 'GrenadesSystem';
  scene.add(rootGroup);

  const canisterMat = new THREE.MeshStandardMaterial({
    color: 0x2c3844,
    metalness: 0.78,
    roughness: 0.28,
  });
  const glowBandMat = new THREE.MeshStandardMaterial({
    color: 0x00e5ff,
    emissive: 0x00e5ff,
    emissiveIntensity: 1.7,
    roughness: 0.18,
  });
  const amberBandMat = new THREE.MeshStandardMaterial({
    color: 0xffb300,
    emissive: 0xffb300,
    emissiveIntensity: 1.6,
    roughness: 0.2,
  });

  function buildGrenadeClusterMesh() {
    const cluster = new THREE.Group();

    for (const offset of [
      { x: -0.14, z: 0.06, ry: 0.35 },
      { x: 0.14, z: -0.06, ry: -0.4 },
    ]) {
      const g = new THREE.Group();
      g.position.set(offset.x, 0, offset.z);
      g.rotation.y = offset.ry;
      g.rotation.z = 0.22;

      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.28, 8), canisterMat);
      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.08, 8), glowBandMat);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 0.06, 8), amberBandMat);
      cap.position.y = 0.16;

      g.add(body, band, cap);
      cluster.add(g);
    }

    return cluster;
  }

  let activeZoneId = 'valley';

  const pickups = GRENADE_PICKUPS.map((cfg, idx) => {
    const zone = cfg.zone || 'valley';
    const refY = cfg.underground ? -2.0 : Infinity;
    const groundY = zone === 'valley' ? getWalkableHeight(cfg.x, cfg.z, refY) : 0;

    const group = new THREE.Group();
    group.position.set(cfg.x, groundY, cfg.z);
    group.visible = zone === activeZoneId;
    rootGroup.add(group);

    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x00e5ff,
      transparent: true,
      opacity: 0.58,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.78, 24), ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.08;
    group.add(ring);

    const cluster = buildGrenadeClusterMesh();
    cluster.position.y = 0.52;
    group.add(cluster);

    return {
      id: cfg.id,
      zone: cfg.zone || 'valley',
      x: cfg.x,
      y: groundY,
      z: cfg.z,
      underground: Boolean(cfg.underground),
      amount: cfg.amount || 2,
      collected: false,
      phase: idx * 0.9,
      group,
      cluster,
      ringMat,
    };
  });

  function setActiveZone(zoneId) {
    activeZoneId = zoneId || 'valley';
    for (const g of activeThrown) {
      rootGroup.remove(g.mesh);
      g.mat.dispose();
    }
    activeThrown.length = 0;

    for (const p of pickups) {
      const inZone = p.zone === activeZoneId;
      p.group.visible = inZone && !p.collected;
      if (inZone && !p.collected) {
        const refY = p.underground ? -2.0 : Infinity;
        p.y = getWalkableHeight(p.x, p.z, refY);
        p.group.position.y = p.y;
      }
    }
  }

  let grenades = INITIAL_GRENADES;
  let throwCooldown = 0;

  const activeThrown = [];
  const blastFx = [];

  const thrownBodyGeo = new THREE.SphereGeometry(0.14, 10, 10);
  const sparkGeo = new THREE.BoxGeometry(0.12, 0.12, 0.12);

  function spawnBlastFx(pos) {
    const shockMat = new THREE.MeshBasicMaterial({
      color: 0x00e5ff,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const shockSphere = new THREE.Mesh(new THREE.SphereGeometry(0.65, 16, 12), shockMat);
    shockSphere.position.copy(pos);
    rootGroup.add(shockSphere);

    const innerMat = new THREE.MeshBasicMaterial({
      color: 0xffb300,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const innerSphere = new THREE.Mesh(new THREE.SphereGeometry(0.45, 14, 10), innerMat);
    innerSphere.position.copy(pos);
    rootGroup.add(innerSphere);

    const light = new THREE.PointLight(0x44eeff, 12, 18, 1.5);
    light.position.copy(pos);
    rootGroup.add(light);

    blastFx.push({
      type: 'sphere',
      mesh: shockSphere,
      mat: shockMat,
      light,
      life: 0,
      maxLife: 0.38,
      expandRate: 15,
    });
    blastFx.push({
      type: 'sphere',
      mesh: innerSphere,
      mat: innerMat,
      life: 0,
      maxLife: 0.26,
      expandRate: 12,
    });

    for (let i = 0; i < 24; i++) {
      const sMat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0x00e5ff : 0xffaa22,
        transparent: true,
        opacity: 1,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const spark = new THREE.Mesh(sparkGeo, sMat);
      spark.position.copy(pos);
      rootGroup.add(spark);

      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI * 0.7;
      const spd = 6 + Math.random() * 11;
      blastFx.push({
        type: 'spark',
        mesh: spark,
        mat: sMat,
        vel: new THREE.Vector3(
          Math.sin(phi) * Math.cos(theta) * spd,
          Math.cos(phi) * spd + 2.5,
          Math.sin(phi) * Math.sin(theta) * spd
        ),
        life: 0,
        maxLife: 0.35 + Math.random() * 0.25,
      });
    }
  }

  function collectPickup(pickup) {
    if (pickup.collected || grenades >= MAX_GRENADES) return false;
    pickup.collected = true;
    pickup.group.visible = false;
    const prev = grenades;
    grenades = Math.min(MAX_GRENADES, grenades + pickup.amount);
    const gained = grenades - prev;
    sfx.playGrenadePickup();
    onLootToast?.(`+${gained} GRENADE${gained > 1 ? 'S' : ''} LOOTED`);
    return true;
  }

  function getNearbyPickup(playerPos) {
    if (!playerPos) return null;
    let best = null;
    let bestDist = Infinity;
    for (const p of pickups) {
      if (p.collected || p.zone !== activeZoneId) continue;
      if (Math.abs(playerPos.y - p.y) > 3.2) continue;
      const d = Math.hypot(playerPos.x - p.x, playerPos.z - p.z);
      if (d <= INTERACT_LOOT_RADIUS && d < bestDist) {
        bestDist = d;
        best = { id: p.id, amount: p.amount, distance: d, pickup: p };
      }
    }
    return best;
  }

  function tryLootNearby(playerPos) {
    const near = getNearbyPickup(playerPos);
    if (!near) return false;
    if (grenades >= MAX_GRENADES) {
      onLootToast?.('GRENADES FULL');
      return false;
    }
    return collectPickup(near.pickup);
  }

  function throwGrenade(origin, direction) {
    if (grenades <= 0 || throwCooldown > 0) return false;
    grenades -= 1;
    throwCooldown = 0.45;

    const dir = direction.clone().normalize();
    const spawnPos = origin.clone().addScaledVector(dir, 0.75);
    spawnPos.y += 0.15;

    const orbMat = new THREE.MeshStandardMaterial({
      color: 0x00e5ff,
      emissive: 0x00e5ff,
      emissiveIntensity: 2.0,
      roughness: 0.2,
    });
    const orb = new THREE.Mesh(thrownBodyGeo, orbMat);
    orb.position.copy(spawnPos);
    rootGroup.add(orb);

    const vel = dir.multiplyScalar(21.0);
    vel.y += 5.2;

    activeThrown.push({
      mesh: orb,
      mat: orbMat,
      pos: orb.position,
      vel,
      fuse: FUSE_DURATION,
      bounceCount: 0,
    });

    sfx.playGrenadeThrow();
    return true;
  }

  function detonateGrenade(g) {
    const blastPos = g.pos.clone();
    spawnBlastFx(blastPos);
    sfx.playGrenadeExplosion();
    onEnemyBlast?.(blastPos, MAX_BLAST_DAMAGE, BLAST_RADIUS);
    rootGroup.remove(g.mesh);
    g.mat.dispose();
  }

  function update(dt, elapsed, playerPos, isDead, aliveEnemyTargets = []) {
    if (throwCooldown > 0) {
      throwCooldown = Math.max(0, throwCooldown - dt);
    }

    // Animate floor grenade pickups & auto-loot on walk-over
    for (const p of pickups) {
      if (p.collected || p.zone !== activeZoneId) continue;
      p.cluster.position.y = 0.52 + Math.sin(elapsed * 2.6 + p.phase) * 0.1;
      p.cluster.rotation.y += dt * 1.6;
      p.ringMat.opacity = 0.45 + 0.2 * Math.sin(elapsed * 3.5 + p.phase);

      if (!isDead && playerPos && grenades < MAX_GRENADES) {
        if (
          Math.abs(playerPos.y - p.y) < 2.6 &&
          Math.hypot(playerPos.x - p.x, playerPos.z - p.z) <= AUTO_LOOT_RADIUS
        ) {
          collectPickup(p);
        }
      }
    }

    // Update thrown grenades (gravity, bounces, enemy proximity fuse)
    for (let i = activeThrown.length - 1; i >= 0; i--) {
      const g = activeThrown[i];
      g.fuse -= dt;
      g.vel.y -= 22.0 * dt;

      const nextPos = g.pos.clone().addScaledVector(g.vel, dt);

      // Floor & ceiling bounce
      const floorY = getWalkableHeight(nextPos.x, nextPos.z, g.pos.y + 0.8) + 0.15;
      if (nextPos.y <= floorY && g.vel.y < 0) {
        nextPos.y = floorY;
        g.vel.y = -g.vel.y * 0.48;
        g.vel.x *= 0.78;
        g.vel.z *= 0.78;
        if (Math.abs(g.vel.y) > 1.8) sfx.playGrenadeBounce();
      }

      const ceilY = getCeilingHeight(nextPos.x, nextPos.z, g.pos.y) - 0.18;
      if (nextPos.y >= ceilY && g.vel.y > 0) {
        nextPos.y = ceilY;
        g.vel.y = -g.vel.y * 0.45;
      }

      // Collider bounces (walls, monoliths, closed alien base blast door)
      if (colliders) {
        for (const c of colliders) {
          if (
            nextPos.x >= c.minX - 0.16 &&
            nextPos.x <= c.maxX + 0.16 &&
            nextPos.y >= c.minY - 0.16 &&
            nextPos.y <= c.maxY + 0.16 &&
            nextPos.z >= c.minZ - 0.16 &&
            nextPos.z <= c.maxZ + 0.16
          ) {
            const dxMin = Math.abs(nextPos.x - c.minX);
            const dxMax = Math.abs(c.maxX - nextPos.x);
            const dzMin = Math.abs(nextPos.z - c.minZ);
            const dzMax = Math.abs(c.maxZ - nextPos.z);
            const minPen = Math.min(dxMin, dxMax, dzMin, dzMax);
            if (minPen === dxMin) {
              nextPos.x = c.minX - 0.18;
              g.vel.x = -Math.abs(g.vel.x) * 0.5;
            } else if (minPen === dxMax) {
              nextPos.x = c.maxX + 0.18;
              g.vel.x = Math.abs(g.vel.x) * 0.5;
            } else if (minPen === dzMin) {
              nextPos.z = c.minZ - 0.18;
              g.vel.z = -Math.abs(g.vel.z) * 0.5;
            } else {
              nextPos.z = c.maxZ + 0.18;
              g.vel.z = Math.abs(g.vel.z) * 0.5;
            }
            if (g.bounceCount < 3) {
              sfx.playGrenadeBounce();
              g.bounceCount += 1;
            }
            break;
          }
        }
      }

      g.pos.copy(nextPos);
      g.mesh.rotation.x += dt * 10;
      g.mesh.rotation.z += dt * 7;

      // Impact fuse on direct enemy proximity
      let hitEnemy = false;
      for (const t of aliveEnemyTargets) {
        if (g.pos.distanceTo(t.position) <= 1.15) {
          hitEnemy = true;
          break;
        }
      }

      if (hitEnemy || g.fuse <= 0) {
        activeThrown.splice(i, 1);
        detonateGrenade(g);
      }
    }

    // Update explosion shockwave & sparks
    for (let i = blastFx.length - 1; i >= 0; i--) {
      const fx = blastFx[i];
      fx.life += dt;
      const t = fx.life / fx.maxLife;
      if (t >= 1) {
        rootGroup.remove(fx.mesh);
        if (fx.light) rootGroup.remove(fx.light);
        fx.mat.dispose();
        blastFx.splice(i, 1);
        continue;
      }
      if (fx.type === 'sphere') {
        const s = 1 + fx.life * fx.expandRate;
        fx.mesh.scale.setScalar(s);
        fx.mat.opacity = Math.max(0, 0.9 * (1 - t));
        if (fx.light) fx.light.intensity = Math.max(0, 12 * (1 - t));
      } else {
        fx.vel.y -= 18 * dt;
        fx.mesh.position.addScaledVector(fx.vel, dt);
        fx.mat.opacity = Math.max(0, 1 - t);
      }
    }
  }

  function resetAll() {
    grenades = INITIAL_GRENADES;
    throwCooldown = 0;

    for (const g of activeThrown) {
      rootGroup.remove(g.mesh);
      g.mat.dispose();
    }
    activeThrown.length = 0;

    for (const fx of blastFx) {
      rootGroup.remove(fx.mesh);
      if (fx.light) rootGroup.remove(fx.light);
      fx.mat.dispose();
    }
    blastFx.length = 0;

    for (const p of pickups) {
      p.collected = false;
      p.group.visible = p.zone === activeZoneId;
    }
  }

  function getState() {
    return {
      count: grenades,
      max: MAX_GRENADES,
      remainingPickups: pickups.filter((p) => !p.collected).length,
      totalPickups: pickups.length,
      activeThrown: activeThrown.length,
    };
  }

  return {
    update,
    setActiveZone,
    tryLootNearby,
    getNearbyPickup,
    throwGrenade,
    resetAll,
    getState,
  };
}
