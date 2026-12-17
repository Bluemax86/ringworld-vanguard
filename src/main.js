import { initEngine } from './engine/index.js';
import { initGameplay } from './gameplay/index.js';

const gameContainer = document.getElementById('game-container');
const hudContainer = document.getElementById('hud-root');

const gameplayRef = { current: null };

const engine = initEngine(gameContainer, {
  onPlayerFire: (hitInfo) => gameplayRef.current?.onPlayerFire?.(hitInfo),
  onWeaponStateChange: (weaponState) => gameplayRef.current?.onWeaponStateChange?.(weaponState),
  onWeaponSwitch: (activeWeapon) => gameplayRef.current?.onWeaponSwitch?.(activeWeapon),
  onReloadStart: () => gameplayRef.current?.onReloadStart?.(),
  onInteractPressed: () => gameplayRef.current?.onInteractPressed?.(),
  onThrowGrenadePressed: () => gameplayRef.current?.onThrowGrenadePressed?.(),
  onZoneChange: (zoneInfo) => gameplayRef.current?.onZoneChange?.(zoneInfo),
  onRespawnPressed: () => gameplayRef.current?.onRespawnPressed?.(),
});

const gameplay = initGameplay(engine, hudContainer);
gameplayRef.current = gameplay;

let lastTime = performance.now();
let elapsed = 0;

function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, Math.max(0.0001, (now - lastTime) / 1000));
  lastTime = now;
  elapsed += dt;

  gameplay.update(dt, elapsed);
  engine.update(dt, elapsed);
}

requestAnimationFrame(animate);

window.__GAME__ = {
  engine,
  gameplay,
  assets: engine.assetReport,
  getDebugState() {
    const playerPos = engine.player.getPosition();
    const weaponState = engine.weapon.getState();
    const vehiclePos = engine.vehicle?.getPosition?.();
    const gameplayState = gameplay.getState ? gameplay.getState() : {};
    return {
      player: {
        x: Number(playerPos.x.toFixed(2)),
        y: Number(playerPos.y.toFixed(2)),
        z: Number(playerPos.z.toFixed(2)),
        grounded: engine.player.isGrounded(),
        inVehicle: Boolean(engine.vehicle?.isOccupied?.()),
        yaw: Number(engine.cameraController.getYaw().toFixed(3)),
        pitch: Number(engine.cameraController.getPitch().toFixed(3)),
        ads: engine.cameraController.isADS(),
      },
      vehicle: vehiclePos
        ? {
            x: Number(vehiclePos.x.toFixed(2)),
            y: Number(vehiclePos.y.toFixed(2)),
            z: Number(vehiclePos.z.toFixed(2)),
            speed: Number((engine.vehicle.getSpeed?.() || 0).toFixed(2)),
            occupied: Boolean(engine.vehicle.isOccupied?.()),
          }
        : null,
      weapon: weaponState,
      zone: engine.zoneManager?.getActiveZoneId?.() || 'valley',
      sanctumDoorClosed: Boolean(engine.sanctumDoorController?.isClosed?.()),
      assets: {
        loaded: [...engine.assetReport.loaded],
        failed: [...engine.assetReport.failed],
      },
      ...gameplayState,
    };
  },
};
