import { ASSET_PATHS } from '../config.js';
import { sfx } from '../audio/sfx.js';
import './hud.css';

const SHIELD_SEGMENTS = 10;
const HEALTH_SEGMENTS = 8;

/**
 * Mounts and updates the translucent cyan/amber Spartan visor HUD inside hudContainer.
 */
export function createHud(hudContainer, engine, { onDeploy, onRespawn, onPlayAgain }) {
  hudContainer.innerHTML = '';

  const root = document.createElement('div');
  root.className = 'hud-shell';

  root.innerHTML = `
    <div class="hud-visor-frame"></div>
    <div class="hud-damage-vignette" data-el="vignette"></div>
    <div class="hud-cryo-vignette" data-el="cryoVignette"></div>
    <div class="hud-warp-flash" data-el="warpFlash">
      <div class="hud-warp-label" data-el="warpLabel">SLIPSPACE TRANSIT</div>
    </div>
    <div class="hud-cutscene-caption" data-el="cutsceneCaption">UNSC-AETHER // DEPARTING RINGWORLD ORBIT</div>

    <!-- Top-Center Shield & Health -->
    <div class="hud-vitals" data-el="vitals">
      <img src="${ASSET_PATHS.hudShieldIcon}" alt="Shield" class="hud-shield-icon" />
      <div class="hud-vitals-bars">
        <div class="hud-vitals-header">
          <span data-el="shieldLabel">ENERGY SHIELD</span>
          <span data-el="shieldPct">100%</span>
        </div>
        <div class="hud-shield-segments" data-el="shieldSegs"></div>
        <div class="hud-health-segments" data-el="healthSegs"></div>
      </div>
    </div>

    <!-- Top-Left Objective Tracker -->
    <div class="hud-objectives" data-el="objectivesBox">
      <div class="hud-zone-badge" data-el="zoneBadge">RINGWORLD VALLEY</div>
      <div class="hud-obj-kicker" data-el="objKicker">MISSION DIRECTIVE</div>
      <div class="hud-obj-title" data-el="objTitle">ACTIVATE MONOLITH BEACONS (0 / 6)</div>
      <div class="hud-obj-pips" data-el="objPips"></div>
      <div class="hud-portal-pills" data-el="portalPills"></div>
      <div class="hud-obj-distance">
        <span data-el="objTargetLabel">NEAREST: BEACON ALPHA</span>
        <strong data-el="objTargetDist">0m</strong>
      </div>
    </div>

    <!-- AI Robot Dialogue Box (Mothership CLAUDE & GEMINI) -->
    <div class="hud-robot-dialog" data-el="robotDialog">
      <div class="hud-robot-header">
        <strong data-el="robotSpeaker">CLAUDE</strong>
        <span data-el="robotRole">ARCHITECT AI</span>
      </div>
      <div class="hud-robot-text" data-el="robotText"></div>
    </div>

    <!-- Center Reticle & Hitmarker -->
    <div class="hud-reticle-wrap" data-el="reticleWrap">
      <div class="hud-plasma-ring" data-el="plasmaRing"></div>
      <img src="${ASSET_PATHS.hudReticle}" alt="Reticle" class="hud-reticle-img" />
    </div>
    <div class="hud-hitmarker" data-el="hitmarker">
      <span class="hud-hitmarker-tick tl"></span>
      <span class="hud-hitmarker-tick tr"></span>
      <span class="hud-hitmarker-tick bl"></span>
      <span class="hud-hitmarker-tick br"></span>
    </div>

    <!-- Center-Bottom Interaction Prompt -->
    <div class="hud-interact-prompt" data-el="interactPrompt">
      <div class="hud-interact-text" data-el="interactText">
        <span class="hud-interact-key">E</span>ACTIVATE BEACON ALPHA
      </div>
      <div class="hud-interact-bar" data-el="interactBar">
        <div class="hud-interact-bar-fill" data-el="interactBarFill"></div>
      </div>
    </div>

    <!-- Vehicle Telemetry Bar -->
    <div class="hud-vehicle-bar" data-el="vehicleBar">
      <div class="hud-vehicle-title">M12 WARTHOG SCOUT</div>
      <div class="hud-vehicle-speed"><span data-el="vehicleSpeed">0</span> <small>KM/H</small></div>
      <div class="hud-vehicle-hints">WASD DRIVE · SPACE DRIFT · [E] EXIT</div>
    </div>

    <!-- Loot / Door Toast -->
    <div class="hud-toast" data-el="toast"></div>

    <!-- Bottom-Right Weapon Panel -->
    <div class="hud-weapon" data-el="weaponPanel">
      <div class="hud-weapon-tabs">
        <span class="hud-weapon-tab is-active" data-el="tabRifle">[1] MA5-RV</span>
        <span class="hud-weapon-tab" data-el="tabPlasma">[2] PLASMA</span>
        <span class="hud-weapon-tab" data-el="tabSword">[3] FLAME SWORD</span>
      </div>
      <div class="hud-weapon-top">
        <img src="${ASSET_PATHS.hudRifleIcon}" alt="Weapon" class="hud-rifle-icon" />
        <div class="hud-ammo-readout">
          <span class="hud-ammo-mag" data-el="ammoMag">32</span>
          <span class="hud-ammo-sep" data-el="ammoSep">/</span>
          <span class="hud-ammo-reserve" data-el="ammoReserve">128</span>
        </div>
      </div>
      <div class="hud-reload-track" data-el="reloadTrack">
        <div class="hud-reload-fill" data-el="reloadFill"></div>
      </div>
      <div class="hud-weapon-footer">
        <span data-el="weaponName">MA5-RV BURST</span>
        <span data-el="weaponStatus">READY</span>
      </div>
      <div class="hud-grenade-row">
        <span>[G] GRENADES</span>
        <strong data-el="grenadeCount">2 / 8</strong>
      </div>
    </div>

    <!-- Start Deploy Banner -->
    <div class="hud-overlay is-visible" data-el="startOverlay">
      <div class="hud-banner">
        <div class="hud-banner-kicker">RINGWORLD VANGUARD // SECTOR 04</div>
        <h1 class="hud-banner-title">CLICK TO DEPLOY</h1>
        <p class="hud-banner-sub">
          Activate all 3 Forerunner Beacons to unlock the Central Monolith Gate. Drive the 3-seater Warthog, loot grenades across the valley &amp; inside the East Cliff Alien Base, and seal the blast door behind you.
        </p>
        <div class="hud-controls-grid">
          <span><strong>WASD</strong> Move/Drive · <strong>SHIFT</strong> Sprint</span>
          <span><strong>MOUSE</strong> Aim · <strong>LMB</strong> Fire / Overcharge / Slash</span>
          <span><strong>1 / 2 / 3</strong> Rifle / Plasma / Flame Sword</span>
          <span><strong>G / Q</strong> Throw Grenade · <strong>R</strong> Reload</span>
          <span><strong>E</strong> Loot / Door / Warthog / Beacon</span>
          <span><strong>RMB</strong> Zoom ADS · <strong>SPACE</strong> Jump/Drift</span>
        </div>
        <button type="button" class="hud-action-btn" data-el="deployBtn">CLICK TO DEPLOY</button>
      </div>
    </div>

    <!-- Respawn Overlay -->
    <div class="hud-overlay" data-el="respawnOverlay">
      <div class="hud-banner is-amber">
        <div class="hud-banner-kicker">ARMOR INTEGRITY CRITICAL</div>
        <h1 class="hud-banner-title">SPARTAN DOWN</h1>
        <p class="hud-banner-sub">Neural link severed. Ready for immediate orbital reinsertion at rally point.</p>
        <button type="button" class="hud-action-btn" data-el="respawnBtn">[SPACE] REDEPLOY</button>
      </div>
    </div>

    <!-- Mission Complete Overlay -->
    <div class="hud-overlay" data-el="victoryOverlay">
      <div class="hud-banner">
        <div class="hud-banner-kicker">CLAUDE &amp; GEMINI // MISSION COMMENDATION</div>
        <h1 class="hud-banner-title">RINGWORLD LIBERATED</h1>
        <p class="hud-banner-sub">
          Congratulations, Spartan! All 6 Forerunner Beacons are online, Caldera, Cryo Spire, and Void Citadel are cleared, and the Mothership AI crew salutes your victory.
        </p>
        <button type="button" class="hud-action-btn" data-el="playAgainBtn">PLAY AGAIN</button>
      </div>
    </div>
  `;

  hudContainer.appendChild(root);

  const el = (name) => root.querySelector(`[data-el="${name}"]`);

  const els = {
    vignette: el('vignette'),
    cryoVignette: el('cryoVignette'),
    warpFlash: el('warpFlash'),
    warpLabel: el('warpLabel'),
    vitals: el('vitals'),
    shieldLabel: el('shieldLabel'),
    shieldPct: el('shieldPct'),
    shieldSegs: el('shieldSegs'),
    healthSegs: el('healthSegs'),
    objectivesBox: el('objectivesBox'),
    zoneBadge: el('zoneBadge'),
    objKicker: el('objKicker'),
    objTitle: el('objTitle'),
    objPips: el('objPips'),
    portalPills: el('portalPills'),
    objTargetLabel: el('objTargetLabel'),
    objTargetDist: el('objTargetDist'),
    robotDialog: el('robotDialog'),
    robotSpeaker: el('robotSpeaker'),
    robotRole: el('robotRole'),
    robotText: el('robotText'),
    reticleWrap: el('reticleWrap'),
    plasmaRing: el('plasmaRing'),
    hitmarker: el('hitmarker'),
    interactPrompt: el('interactPrompt'),
    interactText: el('interactText'),
    interactBar: el('interactBar'),
    interactBarFill: el('interactBarFill'),
    vehicleBar: el('vehicleBar'),
    vehicleSpeed: el('vehicleSpeed'),
    toast: el('toast'),
    weaponPanel: el('weaponPanel'),
    tabRifle: el('tabRifle'),
    tabPlasma: el('tabPlasma'),
    tabSword: el('tabSword'),
    ammoMag: el('ammoMag'),
    ammoSep: el('ammoSep'),
    ammoReserve: el('ammoReserve'),
    reloadTrack: el('reloadTrack'),
    reloadFill: el('reloadFill'),
    weaponName: el('weaponName'),
    weaponStatus: el('weaponStatus'),
    grenadeCount: el('grenadeCount'),
    startOverlay: el('startOverlay'),
    deployBtn: el('deployBtn'),
    respawnOverlay: el('respawnOverlay'),
    respawnBtn: el('respawnBtn'),
    victoryOverlay: el('victoryOverlay'),
    playAgainBtn: el('playAgainBtn'),
  };

  // Build segmented shield & health DOM nodes
  const shieldFillNodes = [];
  for (let i = 0; i < SHIELD_SEGMENTS; i++) {
    const seg = document.createElement('div');
    seg.className = 'hud-shield-seg';
    const fill = document.createElement('div');
    fill.className = 'hud-shield-seg-fill';
    seg.appendChild(fill);
    els.shieldSegs.appendChild(seg);
    shieldFillNodes.push(fill);
  }

  const healthFillNodes = [];
  for (let i = 0; i < HEALTH_SEGMENTS; i++) {
    const seg = document.createElement('div');
    seg.className = 'hud-health-seg';
    const fill = document.createElement('div');
    fill.className = 'hud-health-seg-fill';
    seg.appendChild(fill);
    els.healthSegs.appendChild(seg);
    healthFillNodes.push(fill);
  }

  // Build 6 Beacon pips + 3 Portal status pills
  const beaconPipNodes = new Map();
  ['ALPHA', 'BETA', 'GAMMA', 'DELTA', 'EPSILON', 'ZETA'].forEach((label) => {
    const pip = document.createElement('div');
    pip.className = 'hud-obj-pip';
    pip.innerHTML = `<span class="hud-obj-pip-dot"></span><span>${label}</span>`;
    els.objPips.appendChild(pip);
    beaconPipNodes.set(label, pip);
  });

  const portalPillNodes = new Map();
  [
    { id: 'caldera', short: 'CALDERA' },
    { id: 'cryo', short: 'CRYO' },
    { id: 'void', short: 'VOID' },
  ].forEach((p) => {
    const pill = document.createElement('div');
    pill.className = 'hud-portal-pill';
    pill.textContent = `${p.short}: LOCKED`;
    els.portalPills.appendChild(pill);
    portalPillNodes.set(p.id, pill);
  });

  let deployed = false;
  let recoilBloom = 0;
  let hitmarkerTimer = 0;
  let hitmarkerKill = false;
  let prevVictoryVisible = false;
  let toastTimer = 0;
  let warpTimer = 0;
  let dialogTimer = 0;

  const dismissStartOverlay = (e) => {
    if (e) e.stopPropagation();
    deployed = true;
    els.startOverlay.classList.remove('is-visible');
    onDeploy?.();
    sfx.unlock();
    engine.cameraController?.requestPointerLock?.();
  };

  els.startOverlay.addEventListener('click', dismissStartOverlay);
  els.deployBtn.addEventListener('click', dismissStartOverlay);

  els.respawnBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    sfx.unlock();
    onRespawn?.();
    engine.cameraController?.requestPointerLock?.();
  });

  els.playAgainBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    sfx.unlock();
    onPlayAgain?.();
    engine.cameraController?.requestPointerLock?.();
  });

  function triggerRecoilBloom() {
    recoilBloom = Math.min(0.45, recoilBloom + 0.14);
  }

  function triggerHitmarker(isKill = false) {
    hitmarkerTimer = isKill ? 0.24 : 0.14;
    hitmarkerKill = isKill;
  }

  function showToast(text) {
    els.toast.textContent = text;
    els.toast.classList.add('is-visible');
    toastTimer = 2.1;
  }

  function triggerWarpFlash(zoneName) {
    els.warpLabel.textContent = `ENTERING ${zoneName}`;
    els.warpFlash.classList.add('is-visible');
    warpTimer = 1.25;
  }

  function showRobotDialog({ speaker, role, accent, text }) {
    els.robotSpeaker.textContent = speaker;
    els.robotRole.textContent = role;
    els.robotText.textContent = text;
    els.robotDialog.style.borderColor = accent || '#00e5ff';
    els.robotSpeaker.style.color = accent || '#00e5ff';
    els.robotDialog.classList.add('is-visible');
    dialogTimer = 6.5;
  }

  function hideRobotDialog() {
    dialogTimer = 0;
    els.robotDialog.classList.remove('is-visible');
  }

  function update(dt, { combatState, objectivesState, weaponState, vehicleState, grenadeState, nearbyGrenade, doorPrompt, customPrompt, zoneInfo, cryoSlowed, isADS }) {
    const isCutscene = Boolean(zoneInfo?.isCutscene);
    root.classList.toggle('is-cutscene', isCutscene);
    root.classList.toggle('is-victory', Boolean(zoneInfo?.missionComplete));

    // Recoil bloom & hitmarker decay
    recoilBloom = Math.max(0, recoilBloom - dt * 1.45);
    const adsScale = isADS ? 0.76 : 1.0;
    const reticleScale = adsScale + recoilBloom;
    els.reticleWrap.style.transform = `translate(-50%, -50%) scale(${reticleScale.toFixed(3)})`;

    if (toastTimer > 0) {
      toastTimer = Math.max(0, toastTimer - dt);
      if (toastTimer <= 0) els.toast.classList.remove('is-visible');
    }
    if (warpTimer > 0) {
      warpTimer = Math.max(0, warpTimer - dt);
      if (warpTimer <= 0) els.warpFlash.classList.remove('is-visible');
    }
    if (dialogTimer > 0) {
      dialogTimer = Math.max(0, dialogTimer - dt);
      if (dialogTimer <= 0) els.robotDialog.classList.remove('is-visible');
    }
    els.cryoVignette.style.opacity = cryoSlowed ? '0.68' : '0';

    const isPlasma = weaponState?.activeWeapon === 'plasma_pistol';
    const isSword = weaponState?.activeWeapon === 'flame_sword';
    const charge = Math.max(0, Math.min(1, weaponState?.plasmaCharge ?? 0));
    els.reticleWrap.classList.toggle('is-plasma', isPlasma);
    els.reticleWrap.classList.toggle('is-sword', isSword);
    els.reticleWrap.classList.toggle('is-lunge', isSword && Boolean(weaponState?.swordTargetInRange));
    els.plasmaRing.style.opacity = isPlasma && charge > 0.04 ? (0.3 + charge * 0.7).toFixed(2) : '0';
    els.plasmaRing.style.transform = `scale(${(0.75 + charge * 0.55).toFixed(2)})`;
    els.plasmaRing.classList.toggle('is-overcharged', Boolean(weaponState?.isOvercharged));

    if (hitmarkerTimer > 0) {
      hitmarkerTimer = Math.max(0, hitmarkerTimer - dt);
      els.hitmarker.classList.add('is-visible');
      els.hitmarker.classList.toggle('is-kill', hitmarkerKill);
    } else {
      els.hitmarker.classList.remove('is-visible', 'is-kill');
    }

    // Damage vignette
    const vignetteAlpha = Math.max(
      combatState.damageFlash * 0.85,
      combatState.isDead ? 0.55 : 0
    );
    els.vignette.style.opacity = vignetteAlpha.toFixed(2);

    // Shield & Health segments
    const shieldPct = Math.max(0, Math.min(1, combatState.shield / combatState.maxShield));
    const healthPct = Math.max(0, Math.min(1, combatState.health / combatState.maxHealth));

    els.shieldPct.textContent = `${Math.round(shieldPct * 100)}%`;
    els.vitals.classList.toggle('is-recharging', combatState.isRecharging);
    els.vitals.classList.toggle('is-depleted', combatState.shield <= 0 && !combatState.isRecharging);
    els.shieldLabel.textContent = combatState.isRecharging
      ? 'RECHARGING'
      : combatState.shield <= 0
        ? 'SHIELD DEPLETED'
        : 'ENERGY SHIELD';

    shieldFillNodes.forEach((fill, idx) => {
      const segStart = idx / SHIELD_SEGMENTS;
      const segEnd = (idx + 1) / SHIELD_SEGMENTS;
      const amt = Math.max(0, Math.min(1, (shieldPct - segStart) / (segEnd - segStart)));
      fill.style.transform = `scaleX(${amt.toFixed(3)})`;
    });

    const lowHealth = healthPct < 0.35;
    healthFillNodes.forEach((fill, idx) => {
      const segStart = idx / HEALTH_SEGMENTS;
      const segEnd = (idx + 1) / HEALTH_SEGMENTS;
      const amt = Math.max(0, Math.min(1, (healthPct - segStart) / (segEnd - segStart)));
      fill.style.transform = `scaleX(${amt.toFixed(3)})`;
      fill.classList.toggle('is-low', lowHealth);
    });

    // Zone-Aware Objective Tracker
    const activeZoneId = zoneInfo?.id || 'valley';
    els.zoneBadge.textContent = zoneInfo?.name || 'RINGWORLD VALLEY';
    const showValleyPips = activeZoneId === 'valley';
    els.objPips.style.display = showValleyPips ? 'grid' : 'none';
    els.portalPills.style.display = showValleyPips ? 'flex' : 'none';

    if (activeZoneId === 'mothership') {
      els.objectivesBox.classList.add('is-unlocked');
      if (zoneInfo?.missionComplete || zoneInfo?.finaleActive) {
        els.objKicker.textContent = 'MISSION COMPLETE';
        els.objTitle.textContent = 'CLAUDE & GEMINI COMMENDATION';
        els.objTargetLabel.textContent = 'AI BRIDGE CREW';
        els.objTargetDist.textContent = 'VICTORY';
      } else {
        els.objKicker.textContent = 'ORBITAL COMMAND';
        els.objTitle.textContent = 'EXPLORE MOTHERSHIP';
        els.objTargetLabel.textContent = 'AI CREW: CLAUDE & GEMINI';
        els.objTargetDist.textContent = 'SOUTH PAD -> VALLEY';
      }
    } else if (!showValleyPips) {
      const alive = zoneInfo?.enemyAlive ?? 0;
      const total = zoneInfo?.enemyTotal ?? 0;
      els.objectivesBox.classList.toggle('is-unlocked', alive === 0);
      els.objKicker.textContent = 'BATTLEFIELD SECTOR';
      els.objTitle.textContent =
        alive === 0
          ? zoneInfo?.allTasksFinished
            ? 'ALL TASKS COMPLETE — VISIT MOTHERSHIP'
            : 'EXTRACTION PORTAL ONLINE'
          : `ELIMINATE HOSTILES (${total - alive} / ${total})`;
      els.objTargetLabel.textContent = alive === 0 ? 'NORTH PORTAL' : 'HOSTILES ACTIVE';
      els.objTargetDist.textContent = alive === 0 ? 'MOTHERSHIP' : `${alive} LEFT`;
    } else {
      const activeCount = objectivesState.activeBeacons;
      const totalCount = objectivesState.totalBeacons;
      els.objectivesBox.classList.toggle('is-unlocked', (objectivesState.unlockedPortalsCount || 0) > 0);
      els.objKicker.textContent = zoneInfo?.allTasksFinished
        ? 'ALL TASKS COMPLETE'
        : (objectivesState.unlockedPortalsCount || 0) > 0
          ? 'PORTAL NETWORK ONLINE'
          : 'MISSION DIRECTIVE';
      els.objTitle.textContent = zoneInfo?.allTasksFinished
        ? 'ENTER ANY PORTAL TO MOTHERSHIP'
        : `ACTIVATE BEACONS (${activeCount} / ${totalCount})`;
      if (objectivesState.nearestObjective) {
        els.objTargetLabel.textContent = `NEAREST: ${objectivesState.nearestObjective.label}`;
        els.objTargetDist.textContent = `${Math.round(objectivesState.nearestObjective.distance)}m`;
      }
      objectivesState.beacons.forEach((b) => {
        const pip = beaconPipNodes.get(b.label);
        if (pip) pip.classList.toggle('is-active', b.active);
      });
      (objectivesState.portals || []).forEach((p) => {
        const pill = portalPillNodes.get(p.id);
        if (pill) {
          pill.classList.toggle('is-open', p.unlocked);
          const short = p.id.toUpperCase();
          pill.textContent = `${short}: ${p.unlocked ? 'OPEN' : 'LOCKED'}`;
        }
      });
    }

    // Interaction Prompt (Beacon -> Custom Mothership/Portal -> Grenade Loot -> Door -> Warthog)
    const nearby = objectivesState.nearbyBeacon;
    if (nearby && !combatState.isDead && !objectivesState.missionComplete) {
      els.interactPrompt.classList.add('is-visible');
      els.interactText.innerHTML = `<span class="hud-interact-key">E</span>ACTIVATE BEACON ${nearby.label}`;
      const showHold = nearby.holdProgress > 0.02;
      els.interactBar.classList.toggle('is-active', showHold);
      els.interactBarFill.style.width = `${Math.round(nearby.holdProgress * 100)}%`;
    } else if (customPrompt && !combatState.isDead && !objectivesState.missionComplete) {
      els.interactPrompt.classList.add('is-visible');
      els.interactText.innerHTML = `<span class="hud-interact-key">E</span>${customPrompt}`;
      els.interactBar.classList.remove('is-active');
    } else if (nearbyGrenade && !combatState.isDead && !objectivesState.missionComplete) {
      els.interactPrompt.classList.add('is-visible');
      els.interactText.innerHTML = `<span class="hud-interact-key">E</span>LOOT GRENADES (+${nearbyGrenade.amount})`;
      els.interactBar.classList.remove('is-active');
    } else if (doorPrompt && !combatState.isDead && !objectivesState.missionComplete) {
      els.interactPrompt.classList.add('is-visible');
      const actionLabel = doorPrompt.closed ? 'OPEN ALIEN BASE DOOR' : 'CLOSE ALIEN BASE DOOR';
      els.interactText.innerHTML = `<span class="hud-interact-key">E</span>${actionLabel}`;
      els.interactBar.classList.remove('is-active');
    } else if (vehicleState?.canEnter && !vehicleState.occupied && !combatState.isDead && !objectivesState.missionComplete) {
      els.interactPrompt.classList.add('is-visible');
      els.interactText.innerHTML = `<span class="hud-interact-key">E</span>DRIVE M12 WARTHOG`;
      els.interactBar.classList.remove('is-active');
    } else {
      els.interactPrompt.classList.remove('is-visible');
    }

    // Vehicle Telemetry Bar
    const inVehicle = Boolean(vehicleState?.occupied) && !combatState.isDead;
    els.vehicleBar.classList.toggle('is-visible', inVehicle);
    if (inVehicle) {
      els.vehicleSpeed.textContent = String(vehicleState.speedKmh ?? 0);
    }

    // Grenades count
    if (grenadeState) {
      els.grenadeCount.textContent = `${grenadeState.count} / ${grenadeState.max}`;
    }

    // Weapon Readout (Rifle vs Plasma Pistol vs Flame Sword)
    els.weaponPanel.classList.toggle('is-plasma', isPlasma);
    els.weaponPanel.classList.toggle('is-sword', isSword);
    els.tabRifle.classList.toggle('is-active', !isPlasma && !isSword);
    els.tabPlasma.classList.toggle('is-active', isPlasma);
    els.tabSword.classList.toggle('is-active', isSword);

    if (isSword) {
      els.ammoMag.textContent = '∞';
      els.ammoMag.classList.remove('is-low');
      els.ammoSep.textContent = '';
      els.ammoReserve.textContent = 'FIRE';
      els.weaponName.textContent = 'SOLAR FLAME SWORD';
      els.reloadTrack.classList.remove('is-reloading');
      els.weaponStatus.textContent = weaponState?.swordTargetInRange ? 'LUNGE READY' : 'IGNITED · SLASH';
    } else if (isPlasma) {
      const battery = Math.round(weaponState?.plasmaBattery ?? 100);
      const isOvercharged = Boolean(weaponState?.isOvercharged);
      els.ammoMag.textContent = String(battery);
      els.ammoMag.classList.toggle('is-low', battery <= 20);
      els.ammoSep.textContent = '';
      els.ammoReserve.textContent = '%';
      els.weaponName.textContent = 'TYPE-25 PLASMA PISTOL';
      els.reloadTrack.classList.toggle('is-reloading', charge > 0.02);
      els.reloadFill.style.width = `${Math.round(charge * 100)}%`;
      els.weaponStatus.textContent = isOvercharged
        ? 'OVERCHARGED · RELEASE'
        : charge > 0.02
          ? 'CHARGING TRACKER'
          : battery < 18
            ? 'LOW CHARGE'
            : 'HOLD LMB TO TRACK';
    } else {
      const mag =
        weaponState?.ammoInMag ??
        weaponState?.ammo ??
        weaponState?.mag ??
        weaponState?.magazine ??
        weaponState?.currentAmmo ??
        32;
      const reserve = weaponState?.reserveAmmo ?? weaponState?.reserve ?? 128;
      const isReloading = Boolean(weaponState?.isReloading ?? weaponState?.reloading);
      const reloadProgress = Math.max(0, Math.min(1, weaponState?.reloadProgress ?? 0));

      els.ammoMag.textContent = String(mag);
      els.ammoMag.classList.toggle('is-low', mag <= 8);
      els.ammoSep.textContent = '/';
      els.ammoReserve.textContent = String(reserve);
      els.weaponName.textContent = 'MA5-RV BURST';
      els.reloadTrack.classList.toggle('is-reloading', isReloading);
      els.reloadFill.style.width = `${Math.round(reloadProgress * 100)}%`;
      els.weaponStatus.textContent = isReloading ? 'RELOADING' : mag === 0 ? 'EMPTY' : 'READY';
    }

    // Overlays
    if (!deployed) {
      els.startOverlay.classList.add('is-visible');
    }
    const isComplete = Boolean(objectivesState.missionComplete || zoneInfo?.missionComplete);
    els.respawnOverlay.classList.toggle('is-visible', combatState.isDead && !isComplete);
    const showVictory = isComplete;
    els.victoryOverlay.classList.toggle('is-visible', showVictory);

    // Release pointer lock on victory so user can click PLAY AGAIN immediately
    if (showVictory && !prevVictoryVisible) {
      if (typeof document !== 'undefined' && document.pointerLockElement) {
        document.exitPointerLock?.();
      }
    }
    prevVictoryVisible = showVictory;
  }

  return {
    triggerRecoilBloom,
    triggerHitmarker,
    showToast,
    triggerWarpFlash,
    showRobotDialog,
    hideRobotDialog,
    update,
  };
}
