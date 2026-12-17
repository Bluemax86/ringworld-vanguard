import { sfx } from '../audio/sfx.js';

/**
 * Creates the player vitals & shield/health combat controller.
 */
export function createCombatSystem(engine) {
  const state = {
    maxShield: 100,
    shield: 100,
    regenDelay: 4.0,
    regenRate: 28,
    maxHealth: 100,
    health: 100,
    isDead: false,
    invulnerable: true,
    isRecharging: false,
    timeSinceHit: 99,
    damageFlash: 0,
    shieldBreakFlash: 0,
    lowShieldBeepTimer: 0,
    wasBelowLowThreshold: false,
  };

  function setInvulnerable(val) {
    state.invulnerable = Boolean(val);
  }

  function takeDamage(amount) {
    if (state.isDead || state.invulnerable || amount <= 0) return;

    const prevShield = state.shield;
    state.timeSinceHit = 0;
    state.isRecharging = false;
    state.damageFlash = Math.min(1, state.damageFlash + Math.min(0.95, amount / 24));

    let remaining = amount;

    if (state.shield > 0) {
      const absorbed = Math.min(state.shield, remaining);
      state.shield -= absorbed;
      remaining -= absorbed;
      sfx.playShieldHit();

      if (prevShield > 0 && state.shield <= 0) {
        state.shieldBreakFlash = 1.0;
      }

      if (state.shield < 28 && !state.wasBelowLowThreshold) {
        state.wasBelowLowThreshold = true;
        state.lowShieldBeepTimer = 0.75;
        sfx.playLowShieldBeep();
      }
    } else {
      // Unshielded flesh hit still plays an impact crunch + warning
      sfx.playShieldHit();
    }

    if (remaining > 0) {
      state.health = Math.max(0, state.health - remaining);
      if (state.health <= 0) {
        state.health = 0;
        state.isDead = true;
        state.isRecharging = false;
        engine.player.setInVehicle?.(null);
        engine.player.setDead(true);
      }
    }
  }

  function update(dt) {
    state.damageFlash = Math.max(0, state.damageFlash - dt * 2.6);
    state.shieldBreakFlash = Math.max(0, state.shieldBreakFlash - dt * 2.2);

    if (state.isDead) return;

    state.timeSinceHit += dt;

    // Periodic Halo-style low shield beep while critically low & not recharging
    if (state.shield < 28 && !state.isRecharging) {
      state.lowShieldBeepTimer -= dt;
      if (state.lowShieldBeepTimer <= 0) {
        state.lowShieldBeepTimer = 0.85;
        sfx.playLowShieldBeep();
      }
    } else if (state.shield >= 28) {
      state.wasBelowLowThreshold = false;
    }

    // Shield recharge after regenDelay
    if (state.shield < state.maxShield && state.timeSinceHit >= state.regenDelay) {
      if (!state.isRecharging) {
        state.isRecharging = true;
        sfx.playShieldRecharge();
      }
      state.shield = Math.min(state.maxShield, state.shield + state.regenRate * dt);
      if (state.shield >= state.maxShield) {
        state.shield = state.maxShield;
        state.isRecharging = false;
        state.wasBelowLowThreshold = false;
      }
    }
  }

  function respawn() {
    engine.player.setInVehicle?.(null);
    engine.player.resetToSpawn();
    state.shield = state.maxShield;
    state.health = state.maxHealth;
    state.isDead = false;
    state.isRecharging = false;
    state.timeSinceHit = 99;
    state.damageFlash = 0;
    state.shieldBreakFlash = 0;
    state.lowShieldBeepTimer = 0;
    state.wasBelowLowThreshold = false;
    engine.weapon.resetAmmo();
    engine.player.setDead(false);
  }

  function getState() {
    return {
      maxShield: state.maxShield,
      shield: state.shield,
      maxHealth: state.maxHealth,
      health: state.health,
      isDead: state.isDead,
      invulnerable: state.invulnerable,
      isRecharging: state.isRecharging,
      damageFlash: state.damageFlash,
      shieldBreakFlash: state.shieldBreakFlash,
    };
  }

  return {
    setInvulnerable,
    takeDamage,
    update,
    respawn,
    getState,
  };
}
