const BASE = import.meta.env.BASE_URL;

export const ASSET_PATHS = {
  skybox: `${BASE}assets/ringworld_skybox.png`,
  terrainColor: `${BASE}assets/terrain_grass_moss.png`,
  terrainNormal: `${BASE}assets/terrain_grass_moss_normal.png`,
  monolithColor: `${BASE}assets/forerunner_metal.png`,
  monolithNormal: `${BASE}assets/forerunner_metal_normal.png`,
  armorColor: `${BASE}assets/armor_olive_drab.png`,
  glyphWallColor: `${BASE}assets/alien_glyph_wall.png`,
  glyphWallNormal: `${BASE}assets/alien_glyph_wall_normal.png`,
  chamberFloorColor: `${BASE}assets/alien_chamber_floor.png`,
  hudReticle: `${BASE}assets/hud_reticle.png`,
  hudShieldIcon: `${BASE}assets/hud_shield_icon.png`,
  hudRifleIcon: `${BASE}assets/hud_rifle_icon.png`,
};

export const WORLD_RADIUS = 195;

export const PLAYER_SPAWN = { x: 0, z: 38, yaw: 0 };

export const WARTHOG_SPAWN = { x: 8.5, z: 31, yaw: -0.38 };

export const STARTING_MONOLITH = { x: 15.5, z: 33.5 };

export const SANCTUM_CONFIG = {
  entranceX: 27.5,
  tunnelEndX: 41.5,
  chamberMaxX: 65.5,
  centerZ: 16.0,
  tunnelHalfWidth: 3.6,
  chamberHalfWidth: 12.0,
  portalHoleMaxX: 36.0,
  floorY: -7.8,
  ceilingY: -0.5,
  tunnelClearance: 4.8,
};

export const SANCTUM_DOOR_POS = { x: 41.15, z: 16.0 };

export const GRENADE_PICKUPS = [
  // Battlefield floor (6 pickups)
  { id: 'gren-spawn', x: -5.5, z: 28, underground: false, amount: 2 },
  { id: 'gren-west-cover', x: -18, z: 14, underground: false, amount: 2 },
  { id: 'gren-bridge', x: 0, z: 2, underground: false, amount: 2, onBridge: true },
  { id: 'gren-east-flank', x: 19, z: 6, underground: false, amount: 2 },
  { id: 'gren-mid-ruin', x: -10, z: -12, underground: false, amount: 2 },
  { id: 'gren-gate-plaza', x: 11, z: -36, underground: false, amount: 2 },
  // Inside subterranean alien base (5 pickups)
  { id: 'gren-base-entry', x: 44.0, z: 16.0, underground: true, zone: 'valley', amount: 2 },
  { id: 'gren-base-nw', x: 47.5, z: 9.5, underground: true, zone: 'valley', amount: 2 },
  { id: 'gren-base-sw', x: 47.5, z: 22.5, underground: true, zone: 'valley', amount: 2 },
  { id: 'gren-base-dais', x: 53.5, z: 16.0, underground: true, zone: 'valley', amount: 2, onDais: true },
  { id: 'gren-base-east', x: 61.5, z: 16.0, underground: true, zone: 'valley', amount: 2 },
  // Battlefield arena grenade caches
  { id: 'gren-caldera-1', x: -16, z: 6, underground: false, zone: 'caldera', amount: 2 },
  { id: 'gren-caldera-2', x: 14, z: -26, underground: false, zone: 'caldera', amount: 2 },
  { id: 'gren-cryo-1', x: -14, z: 4, underground: false, zone: 'cryo', amount: 2 },
  { id: 'gren-cryo-2', x: 14, z: -24, underground: false, zone: 'cryo', amount: 2 },
  { id: 'gren-void-1', x: -16, z: 2, underground: false, zone: 'void', amount: 2 },
  { id: 'gren-void-2', x: 16, z: -26, underground: false, zone: 'void', amount: 2 },
];

export const GATE_POSITION = { x: 0, z: -56 };

export const PORTAL_CONFIGS = [
  {
    id: 'caldera',
    label: 'CALDERA PORTAL',
    targetZone: 'caldera',
    x: 0,
    z: -56,
    color: 0xff6a22,
    requiredBeacons: ['beacon-alpha', 'beacon-beta'],
  },
  {
    id: 'cryo',
    label: 'CRYO SPIRE PORTAL',
    targetZone: 'cryo',
    x: -84,
    z: -66,
    color: 0x66f0ff,
    requiredBeacons: ['beacon-gamma', 'beacon-delta'],
  },
  {
    id: 'void',
    label: 'VOID CITADEL PORTAL',
    targetZone: 'void',
    x: 86,
    z: -62,
    color: 0xb85cff,
    requiredBeacons: ['beacon-epsilon', 'beacon-zeta'],
  },
];

export const BEACON_POSITIONS = [
  { id: 'beacon-alpha', label: 'ALPHA', portalId: 'caldera', x: -26, z: 10 },
  { id: 'beacon-beta', label: 'BETA', portalId: 'caldera', x: 26, z: -6 },
  { id: 'beacon-gamma', label: 'GAMMA', portalId: 'cryo', x: -4, z: -26 },
  { id: 'beacon-delta', label: 'DELTA', portalId: 'cryo', x: -72, z: -48 },
  { id: 'beacon-epsilon', label: 'EPSILON', portalId: 'void', x: 74, z: -44 },
  { id: 'beacon-zeta', label: 'ZETA', portalId: 'void', x: 0, z: -96 },
];

export const ENEMY_SPAWNS = [
  // Ringworld Valley (6 enemies)
  { id: 'grunt-1', type: 'grunt', zone: 'valley', x: -16, z: 12, patrolRadius: 7 },
  { id: 'elite-1', type: 'elite', zone: 'valley', x: 20, z: -4, patrolRadius: 8 },
  { id: 'grunt-2', type: 'grunt', zone: 'valley', x: -12, z: -18, patrolRadius: 7 },
  { id: 'elite-2', type: 'elite', zone: 'valley', x: 8, z: -34, patrolRadius: 9 },
  { id: 'grunt-3', type: 'grunt', zone: 'valley', x: -64, z: -40, patrolRadius: 8 },
  { id: 'elite-3', type: 'elite', zone: 'valley', x: 66, z: -38, patrolRadius: 9 },
  // Obsidian Lava Caldera (4 enemies: fire-immune Pyro Brutes + nimble Skirmishers)
  { id: 'pyro-1', type: 'pyro_brute', zone: 'caldera', x: -14, z: -18, patrolRadius: 6 },
  { id: 'pyro-2', type: 'pyro_brute', zone: 'caldera', x: 16, z: -24, patrolRadius: 6 },
  { id: 'skirm-1', type: 'skirmisher', zone: 'caldera', x: -22, z: -6, patrolRadius: 9 },
  { id: 'skirm-2', type: 'skirmisher', zone: 'caldera', x: 20, z: -10, patrolRadius: 9 },
  // Cryo Glacier Spire (4 enemies: hovering Cryo Drones + cloaking Frost Stalkers)
  { id: 'cryo-1', type: 'cryo_drone', zone: 'cryo', x: -16, z: -16, patrolRadius: 8 },
  { id: 'cryo-2', type: 'cryo_drone', zone: 'cryo', x: 18, z: -22, patrolRadius: 8 },
  { id: 'stalker-1', type: 'frost_stalker', zone: 'cryo', x: -10, z: -28, patrolRadius: 7 },
  { id: 'stalker-2', type: 'frost_stalker', zone: 'cryo', x: 12, z: -14, patrolRadius: 7 },
  // Aether Void Citadel (3 enemies: blinking Void Wraiths + Warden Sentinel Boss)
  { id: 'wraith-1', type: 'void_wraith', zone: 'void', x: -18, z: -14, patrolRadius: 8 },
  { id: 'wraith-2', type: 'void_wraith', zone: 'void', x: 18, z: -18, patrolRadius: 8 },
  { id: 'warden-1', type: 'warden', zone: 'void', x: 0, z: -32, patrolRadius: 5 },
];

export const COVER_POSITIONS = [
  { x: -9, z: 22, rotY: 0.2, width: 4.5, height: 1.5, depth: 1.0 },
  { x: 10, z: 18, rotY: -0.25, width: 4.5, height: 1.5, depth: 1.0 },
  { x: -20, z: 16, rotY: 0.5, width: 4.0, height: 1.6, depth: 1.0 },
  { x: 18, z: 4, rotY: -0.4, width: 4.5, height: 1.6, depth: 1.0 },
  { x: -13, z: -8, rotY: 0.15, width: 5.0, height: 1.6, depth: 1.0 },
  { x: 13, z: -18, rotY: -0.2, width: 4.5, height: 1.6, depth: 1.0 },
  { x: -7, z: -36, rotY: 0.1, width: 5.0, height: 1.7, depth: 1.1 },
  { x: 9, z: -38, rotY: -0.15, width: 5.0, height: 1.7, depth: 1.1 },
  // Outer valley cover for expanded basins
  { x: -58, z: -38, rotY: 0.35, width: 5.0, height: 1.6, depth: 1.0 },
  { x: -70, z: -56, rotY: -0.2, width: 5.0, height: 1.6, depth: 1.0 },
  { x: 58, z: -36, rotY: -0.35, width: 5.0, height: 1.6, depth: 1.0 },
  { x: 72, z: -52, rotY: 0.25, width: 5.0, height: 1.6, depth: 1.0 },
  { x: -10, z: -82, rotY: 0.12, width: 5.0, height: 1.6, depth: 1.0 },
  { x: 10, z: -82, rotY: -0.12, width: 5.0, height: 1.6, depth: 1.0 },
];

export const BRIDGE_CONFIGS = [
  { x: 0, z: 2, length: 22, width: 4.8, yOffset: 2.2, rampLength: 6.5 },
];

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Deterministic rolling valley terrain height at world (x, z).
 * Central valley floor runs along Z from +60 to -60, with rising canyon walls on flanks (|x| > 34)
 * and north/south ends, flattened around player spawn (0, 38) and monolith gate (0, -56).
 */
export function getTerrainHeight(x, z) {
  // Subtle organic rolling hills in the valley
  const rolling =
    Math.sin(x * 0.065) * Math.cos(z * 0.055) * 1.15 +
    Math.sin(x * 0.14 + z * 0.09) * 0.45 +
    Math.cos(z * 0.035) * 0.6;

  // Expanded East/West canyon flank rise beyond |x| > 98
  const absX = Math.abs(x);
  const flankT = smoothstep(98, 178, absX);
  const flankRise = flankT * flankT * 28.0;

  // Expanded North/South valley rim rise
  const northRim = smoothstep(-115, -185, z);
  const southRim = smoothstep(64, 145, z);
  const endRise = (northRim * northRim + southRim * southRim) * 24.0;

  let h = rolling + flankRise + endRise;

  // Flatten near player spawn (0, 38)
  const spawnDist = Math.hypot(x - PLAYER_SPAWN.x, z - PLAYER_SPAWN.z);
  const spawnFlat = 1 - smoothstep(4, 14, spawnDist);
  h = h * (1 - spawnFlat * 0.85) + 0.35 * (spawnFlat * 0.85);

  // Flatten near all 3 valley portal plazas
  for (const portal of PORTAL_CONFIGS) {
    const pDist = Math.hypot(x - portal.x, z - portal.z);
    const pFlat = 1 - smoothstep(6, 16, pDist);
    h = h * (1 - pFlat * 0.88) + 0.4 * (pFlat * 0.88);
  }

  // Slight gentle depression under central bridge so bridge elevates meaningfully over valley dip
  const bridgeDist = Math.hypot(x * 0.7, z - 2);
  const dip = (1 - smoothstep(3, 14, bridgeDist)) * 1.1;
  h -= dip;

  // Natural mossy hillside ridge above the buried subterranean sanctum (x: 37..68, z: 4..28)
  const sanctumRidgeX = smoothstep(34.5, 42.0, x) * (1 - smoothstep(63.0, 72.0, x));
  const sanctumRidgeZ = 1 - smoothstep(10.0, 19.0, Math.abs(z - SANCTUM_CONFIG.centerZ));
  h += sanctumRidgeX * sanctumRidgeZ * 3.4;

  // Flatten slightly at the vault portal mouth (x: 27.5, z: 16) for clean vehicle entry
  const portalDist = Math.hypot(x - SANCTUM_CONFIG.entranceX, z - SANCTUM_CONFIG.centerZ);
  const portalFlat = 1 - smoothstep(3.5, 9.0, portalDist);
  h = h * (1 - portalFlat * 0.75) + 0.45 * (portalFlat * 0.75);

  return h;
}
