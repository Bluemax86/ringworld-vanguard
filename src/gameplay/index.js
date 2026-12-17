import { sfx } from '../audio/sfx.js';
import { createCombatSystem } from './combat.js';
import { createObjectivesSystem } from './objectives.js';
import { createEnemiesSystem } from './enemies.js';
import { createGrenadesSystem } from './grenades.js';
import { createHud } from '../ui/hud.js';

const RIFLE_DAMAGE_PER_ROUND = 25;
const SWORD_SLASH_DAMAGE = 110;

/**
 * Initializes all gameplay, enemy AI, 6-beacon/3-portal objectives, Mothership robots,
 * grenades, audio, and HUD systems.
 */
export function initGameplay(engine, hudContainer) {
  const combat = createCombatSystem(engine);
  const objectives = createObjectivesSystem(engine);
  const enemies = createEnemiesSystem(engine, (damage, meta) => {
    combat.takeDamage(damage);
    const st = combat.getState();
    if (meta?.cryoSlow && !st.invulnerable && !st.isDead) {
      engine.player.applyCryoSlow?.(2.2);
    }
  });

  let hudRef = null;
  let isDeployed = false;
  let warpCooldown = 0;
  let finaleStage = 0; // 0: idle, 1: arrived on mothership, 2: Claude spoke, 3: Gemini spoke, 4: game ended
  let finaleTimer = 0;
  let missionComplete = false;

  const grenades = createGrenadesSystem(engine, {
    onEnemyBlast: (blastPos, maxDamage, radius) => {
      const res = enemies.applyBlastDamage(blastPos, maxDamage, radius);
      if (res.hit) {
        sfx.playHitmarker(res.killed);
        hudRef?.triggerHitmarker(res.killed);
      }
    },
    onLootToast: (text) => {
      hudRef?.showToast?.(text);
    },
  });

  engine.weapon?.setEnemyLockTargetsProvider?.(() => enemies.getAliveTargetCenters());

  let latestWeaponState = engine.weapon?.getState?.() || {
    activeWeapon: 'rifle',
    ammoInMag: 32,
    magSize: 32,
    reserveAmmo: 128,
    plasmaBattery: 100,
    plasmaCharge: 0,
    isOvercharged: false,
    swordTargetInRange: false,
    isReloading: false,
    reloadProgress: 0,
  };

  const handleDeploy = () => {
    isDeployed = true;
    combat.setInvulnerable(false);
  };

  const handleRespawn = () => {
    if (combat.getState().isDead) {
      const currentZoneId = engine.zoneManager?.getActiveZoneId?.() || 'valley';
      combat.respawn();
      if (currentZoneId !== 'valley') {
        engine.zoneManager.switchZone(currentZoneId);
      }
    }
  };

  const handlePlayAgain = () => {
    finaleStage = 0;
    finaleTimer = 0;
    missionComplete = false;
    engine.zoneManager?.getZoneById?.('mothership')?.setCelebrationMode?.(false);
    combat.respawn();
    engine.zoneManager?.switchZone?.('valley');
    engine.vehicle?.resetToSpawn?.();
    engine.sanctumDoorController?.reset?.();
    objectives.resetAll();
    enemies.resetAll();
    grenades.resetAll();
  };

  const hud = createHud(hudContainer, engine, {
    onDeploy: handleDeploy,
    onRespawn: handleRespawn,
    onPlayAgain: handlePlayAgain,
  });
  hudRef = hud;

  function isAllTasksFinished(objectivesState) {
    const beaconsDone = objectivesState.activeBeacons >= objectivesState.totalBeacons;
    const arenasCleared = ['caldera', 'cryo', 'void'].every(
      (z) => enemies.getZoneEnemyCounts(z).alive === 0
    );
    return beaconsDone && arenasCleared;
  }

  function onZoneChange(zoneInfo) {
    const zoneId = zoneInfo?.id || 'valley';
    warpCooldown = 1.6;
    enemies.setActiveZone(zoneId);
    objectives.setActiveZone(zoneId);
    grenades.setActiveZone(zoneId);
    if (zoneId !== 'outro_space') {
      sfx.playPortalWarp();
      hud.triggerWarpFlash?.(zoneInfo?.name || zoneId.toUpperCase());
    }
    hud.hideRobotDialog?.();

    if (zoneId === 'mothership') {
      const objSt = objectives.getState(engine.player.getPosition());
      if (isAllTasksFinished(objSt) && finaleStage === 0) {
        finaleStage = 1;
        finaleTimer = 0;
        zoneInfo?.setCelebrationMode?.(true);
      }
    }
  }

  function findNearbyRobot(playerPos) {
    const zone = engine.zoneManager?.getActiveZone?.();
    const list = zone?.interactables || [];
    if (!playerPos || list.length === 0) return null;
    let best = null;
    let bestDist = Infinity;
    for (const bot of list) {
      const pos = bot.root.position;
      const d = Math.hypot(playerPos.x - pos.x, playerPos.z - pos.z);
      if (d <= 4.5 && d < bestDist) {
        bestDist = d;
        best = bot;
      }
    }
    return best;
  }

  function onPlayerFire(hitInfo) {
    const weaponType = hitInfo?.weapon || 'rifle';
    const phase = hitInfo?.phase || 'fire';

    if (weaponType === 'flame_sword') {
      sfx.playSwordSwing();
      hud.triggerRecoilBloom();
      const hits = hitInfo?.swordHits || [];
      let anyHit = false;
      let anyKill = false;
      for (const h of hits) {
        const res = enemies.applyDamage(h.enemyId, SWORD_SLASH_DAMAGE, h.point, {
          ignite: true,
        });
        if (res.hit) anyHit = true;
        if (res.killed) anyKill = true;
      }
      if (anyHit) {
        sfx.playSwordHit();
        sfx.playHitmarker(anyKill);
        hud.triggerHitmarker(anyKill);
      }
      return;
    }

    const isPlasma = weaponType === 'plasma_pistol';
    if (phase === 'fire') {
      if (isPlasma) {
        if (hitInfo.overcharged) sfx.playPlasmaOverchargeFire();
        else sfx.playPlasmaShot();
      } else {
        sfx.playRifleShot();
      }
      hud.triggerRecoilBloom();
    }

    const enemyHit = hitInfo?.enemyHit;
    if (enemyHit) {
      const enemyId = enemyHit.enemyId ?? enemyHit.object?.userData?.enemyId;
      const hitPoint = enemyHit.point ?? hitInfo?.targetPoint;
      if (enemyId) {
        const damage = isPlasma ? (hitInfo.overcharged ? 20 : 16) : RIFLE_DAMAGE_PER_ROUND;
        const result = enemies.applyDamage(enemyId, damage, hitPoint, {
          stripShields: Boolean(isPlasma && hitInfo.overcharged),
        });
        if (result.hit) {
          if (result.shieldStripped) {
            sfx.playEmpShieldStrip();
          } else {
            sfx.playHitmarker(result.killed);
          }
          hud.triggerHitmarker(result.killed || result.shieldStripped);
        }
      }
    }
  }

  function onWeaponStateChange(weaponState) {
    if (weaponState) {
      latestWeaponState = weaponState;
    }
  }

  function onWeaponSwitch() {
    sfx.playWeaponSwitch();
  }

  function onReloadStart() {
    sfx.playReload();
  }

  function onThrowGrenadePressed() {
    if (!isDeployed || combat.getState().isDead || engine.vehicle?.isOccupied?.()) return;
    const ray = engine.cameraController?.getAimRay?.();
    if (ray) {
      grenades.throwGrenade(ray.origin, ray.direction);
    }
  }

  function onInteractPressed() {
    if (!isDeployed || combat.getState().isDead) return;
    const zoneId = engine.zoneManager?.getActiveZoneId?.() || 'valley';
    const zone = engine.zoneManager?.getActiveZone?.();

    if (zoneId === 'valley' && engine.vehicle?.isOccupied?.()) {
      engine.player.setInVehicle?.(null);
      sfx.playVehicleEnterExit();
      return;
    }

    const playerPos = engine.player.getPosition();

    // Mothership AI Robot dialogue & Return Teleporter
    if (zoneId === 'mothership') {
      const bot = findNearbyRobot(playerPos);
      if (bot) {
        const allDone = isAllTasksFinished(objectives.getState(playerPos));
        const line = allDone ? bot.getCongratulationLine() : bot.getNextDialogue();
        sfx.playRobotChirp(bot.id === 'robot-gemini' ? 'gemini' : 'claude');
        hud.showRobotDialog?.({
          speaker: bot.name,
          role: bot.role,
          accent: bot.accentHexStr,
          text: line,
        });
        return;
      }
      if (zone?.returnPortal) {
        const dRet = Math.hypot(
          playerPos.x - zone.returnPortal.position.x,
          playerPos.z - zone.returnPortal.position.z
        );
        if (dRet <= 5.2) {
          engine.zoneManager.switchZone('valley');
          return;
        }
      }
    }

    // Extraction portal to Mothership inside Battlefields
    if (zone?.extractionPortal && warpCooldown <= 0) {
      const dExt = Math.hypot(
        playerPos.x - zone.extractionPortal.position.x,
        playerPos.z - zone.extractionPortal.position.z
      );
      if (dExt <= 5.2) {
        engine.zoneManager.switchZone('mothership');
        return;
      }
    }

    if (objectives.handleInteractPressed(playerPos)) {
      return;
    }
    if (grenades.tryLootNearby(playerPos)) {
      return;
    }
    if (zoneId === 'valley' && engine.sanctumDoorController?.canInteract?.(playerPos)) {
      const closed = engine.sanctumDoorController.toggle();
      sfx.playBlastDoor(closed);
      hud.showToast?.(closed ? 'ALIEN BASE DOOR SEALED' : 'ALIEN BASE DOOR OPENED');
      return;
    }
    if (zoneId === 'valley' && engine.vehicle?.canEnter?.(playerPos)) {
      engine.player.setInVehicle?.(engine.vehicle);
      sfx.playVehicleEnterExit();
    }
  }

  function onRespawnPressed() {
    handleRespawn();
  }

  function getVehicleState(playerPos, zoneId) {
    const vehicle = engine.vehicle;
    if (!vehicle || zoneId !== 'valley') {
      return { occupied: false, canEnter: false, speedKmh: 0, speedRatio: 0, distance: 999 };
    }
    const occupied = Boolean(vehicle.isOccupied());
    const speedMs = vehicle.getSpeed();
    return {
      occupied,
      canEnter: vehicle.canEnter(playerPos),
      speedKmh: Math.round(speedMs * 3.6),
      speedRatio: Math.min(1, speedMs / 24),
      distance: Number(vehicle.getDistanceTo(playerPos).toFixed(1)),
    };
  }

  function update(dt, elapsed) {
    if (warpCooldown > 0) warpCooldown = Math.max(0, warpCooldown - dt);

    const playerPos = engine.player.getPosition();
    const playerAimPos = engine.player.getAimOrigin();
    const zoneId = engine.zoneManager?.getActiveZoneId?.() || 'valley';
    const zone = engine.zoneManager?.getActiveZone?.();

    combat.update(dt);
    const combatState = combat.getState();
    const inactiveForWorld = !isDeployed || combatState.isDead;

    objectives.update(dt, elapsed, playerPos, inactiveForWorld);
    const objectivesState = objectives.getState(playerPos);
    const allTasksFinished = isAllTasksFinished(objectivesState);

    enemies.update(
      dt,
      elapsed,
      playerPos,
      playerAimPos,
      inactiveForWorld || missionComplete
    );

    grenades.update(
      dt,
      elapsed,
      playerPos,
      inactiveForWorld || missionComplete,
      enemies.getAliveTargetCenters()
    );

    // Mothership Finale & Exterior Space Fly-Away sequence once all 6 beacons & 3 battlefields are completed
    if (allTasksFinished && !missionComplete && !inactiveForWorld) {
      if (zoneId === 'mothership') {
        if (finaleStage === 0) {
          finaleStage = 1;
          finaleTimer = 0;
          zone?.setCelebrationMode?.(true);
        }
        finaleTimer += dt;
        const bots = zone?.interactables || [];
        const claudeBot = bots.find((b) => b.id === 'robot-claude');
        const geminiBot = bots.find((b) => b.id === 'robot-gemini');

        if (finaleStage === 1 && finaleTimer >= 0.8) {
          finaleStage = 2;
          sfx.playRobotChirp('claude');
          sfx.playGateUnlock();
          if (claudeBot) {
            hud.showRobotDialog?.({
              speaker: claudeBot.name,
              role: claudeBot.role,
              accent: claudeBot.accentHexStr,
              text: claudeBot.getCongratulationLine(),
            });
          }
        } else if (finaleStage === 2 && finaleTimer >= 4.4) {
          finaleStage = 3;
          sfx.playRobotChirp('gemini');
          if (geminiBot) {
            hud.showRobotDialog?.({
              speaker: geminiBot.name,
              role: geminiBot.role,
              accent: geminiBot.accentHexStr,
              text: geminiBot.getCongratulationLine(),
            });
          }
        } else if (finaleStage === 3 && finaleTimer >= 7.8) {
          finaleStage = 4;
          hud.hideRobotDialog?.();
          sfx.playShipDeparture();
          engine.zoneManager.switchZone('outro_space');
        }
      } else if (zoneId === 'outro_space' && finaleStage === 4) {
        if ((zone?.getCutsceneTime?.() || 0) >= 5.2) {
          finaleStage = 5;
          missionComplete = true;
        }
      }
    }

    // Automatic portal transitions when walking into unlocked portals
    let customPrompt = null;
    if (!inactiveForWorld && warpCooldown <= 0) {
      if (zoneId === 'valley') {
        const portalTarget = objectives.checkPortalTrigger(playerPos);
        if (portalTarget) {
          engine.zoneManager.switchZone(portalTarget);
          return;
        }
      } else if (zone?.extractionPortal) {
        const dExt = Math.hypot(
          playerPos.x - zone.extractionPortal.position.x,
          playerPos.z - zone.extractionPortal.position.z
        );
        const counts = enemies.getZoneEnemyCounts(zoneId);
        if (dExt <= 3.8 && counts.alive === 0) {
          engine.zoneManager.switchZone('mothership');
          return;
        }
        if (dExt <= 5.2) {
          customPrompt = 'WARP TO MOTHERSHIP';
        }
      } else if (zoneId === 'mothership') {
        const nearBot = findNearbyRobot(playerPos);
        if (nearBot) {
          customPrompt = `TALK TO ${nearBot.name}`;
        } else if (zone?.returnPortal) {
          const dRet = Math.hypot(
            playerPos.x - zone.returnPortal.position.x,
            playerPos.z - zone.returnPortal.position.z
          );
          if (dRet <= 3.4) {
            engine.zoneManager.switchZone('valley');
            return;
          }
          if (dRet <= 5.2) {
            customPrompt = 'RETURN TO RINGWORLD VALLEY';
          }
        }
      }
    }

    if (engine.weapon?.getState) {
      latestWeaponState = engine.weapon.getState();
    }

    const vehicleState = getVehicleState(playerPos, zoneId);
    sfx.updateEngineHum(vehicleState.occupied && !combatState.isDead, vehicleState.speedRatio);

    const doorNear = zoneId === 'valley' && (engine.sanctumDoorController?.canInteract?.(playerPos) || false);
    const doorClosed = Boolean(engine.sanctumDoorController?.isClosed?.());
    const nearbyGrenade = grenades.getNearbyPickup(playerPos);
    const zoneEnemyCounts = enemies.getZoneEnemyCounts(zoneId);

    const activeZoneIdNow = engine.zoneManager?.getActiveZoneId?.() || zoneId;
    const activeZoneNow = engine.zoneManager?.getActiveZone?.() || zone;

    hud.update(dt, {
      combatState,
      objectivesState,
      weaponState: latestWeaponState,
      vehicleState,
      grenadeState: grenades.getState(),
      nearbyGrenade,
      doorPrompt: doorNear ? { closed: doorClosed } : null,
      customPrompt,
      zoneInfo: {
        id: activeZoneIdNow,
        name: activeZoneNow?.name || 'RINGWORLD VALLEY',
        subtitle: activeZoneNow?.subtitle || '',
        enemyAlive: zoneEnemyCounts.alive,
        enemyTotal: zoneEnemyCounts.total,
        allTasksFinished,
        finaleActive: finaleStage > 0 && !missionComplete,
        isCutscene: activeZoneIdNow === 'outro_space',
        missionComplete,
      },
      cryoSlowed: Boolean(engine.player?.isCryoSlowed?.()),
      isADS: engine.cameraController?.isADS?.() || false,
    });
  }

  function getState() {
    const playerPos = engine.player?.getPosition?.();
    const zoneId = engine.zoneManager?.getActiveZoneId?.() || 'valley';
    const zone = engine.zoneManager?.getActiveZone?.();
    const objSt = objectives.getState(playerPos);
    return {
      deployed: isDeployed,
      allTasksFinished: isAllTasksFinished(objSt),
      missionComplete,
      finaleStage,
      zone: {
        id: zoneId,
        name: zone?.name || 'RINGWORLD VALLEY',
      },
      combat: combat.getState(),
      objectives: objSt,
      enemies: enemies.getState(),
      vehicle: getVehicleState(playerPos, zoneId),
      grenades: grenades.getState(),
    };
  }

  return {
    onPlayerFire,
    onWeaponStateChange,
    onWeaponSwitch,
    onReloadStart,
    onThrowGrenadePressed,
    onZoneChange,
    onInteractPressed,
    onRespawnPressed,
    update,
    getState,
  };
}
