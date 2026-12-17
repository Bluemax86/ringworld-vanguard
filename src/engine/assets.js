import * as THREE from 'three';
import { ASSET_PATHS } from '../config.js';

/**
 * Load all 3D textures defined in ASSET_PATHS and track load/error status.
 * Uses THREE.TextureLoader without blocking startup if files are still landing.
 */
export function loadGameAssets() {
  const loader = new THREE.TextureLoader();
  const assetReport = {
    loaded: [],
    failed: [],
  };

  const textureConfigs = [
    {
      key: 'skybox',
      url: ASSET_PATHS.skybox,
      colorSpace: THREE.SRGBColorSpace,
      mapping: THREE.EquirectangularReflectionMapping,
      repeat: null,
      anisotropy: 4,
    },
    {
      key: 'terrainColor',
      url: ASSET_PATHS.terrainColor,
      colorSpace: THREE.SRGBColorSpace,
      mapping: null,
      repeat: [44, 44],
      anisotropy: 8,
    },
    {
      key: 'terrainNormal',
      url: ASSET_PATHS.terrainNormal,
      colorSpace: null,
      mapping: null,
      repeat: [44, 44],
      anisotropy: 8,
    },
    {
      key: 'monolithColor',
      url: ASSET_PATHS.monolithColor,
      colorSpace: THREE.SRGBColorSpace,
      mapping: null,
      repeat: [2, 4],
      anisotropy: 8,
    },
    {
      key: 'monolithNormal',
      url: ASSET_PATHS.monolithNormal,
      colorSpace: null,
      mapping: null,
      repeat: [2, 4],
      anisotropy: 8,
    },
    {
      key: 'armorColor',
      url: ASSET_PATHS.armorColor,
      colorSpace: THREE.SRGBColorSpace,
      mapping: null,
      repeat: [2, 2],
      anisotropy: 8,
    },
    {
      key: 'glyphWallColor',
      url: ASSET_PATHS.glyphWallColor,
      colorSpace: THREE.SRGBColorSpace,
      mapping: null,
      repeat: [3, 2],
      anisotropy: 8,
    },
    {
      key: 'glyphWallNormal',
      url: ASSET_PATHS.glyphWallNormal,
      colorSpace: null,
      mapping: null,
      repeat: [3, 2],
      anisotropy: 8,
    },
    {
      key: 'chamberFloorColor',
      url: ASSET_PATHS.chamberFloorColor,
      colorSpace: THREE.SRGBColorSpace,
      mapping: null,
      repeat: [6, 6],
      anisotropy: 8,
    },
  ];

  const textures = {};

  for (const cfg of textureConfigs) {
    const texture = loader.load(
      cfg.url,
      () => {
        if (!assetReport.loaded.includes(cfg.url)) {
          assetReport.loaded.push(cfg.url);
        }
      },
      undefined,
      () => {
        if (!assetReport.failed.includes(cfg.url)) {
          assetReport.failed.push(cfg.url);
        }
      }
    );

    if (cfg.colorSpace) {
      texture.colorSpace = cfg.colorSpace;
    }
    if (cfg.mapping) {
      texture.mapping = cfg.mapping;
    }
    if (cfg.repeat) {
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.RepeatWrapping;
      texture.repeat.set(cfg.repeat[0], cfg.repeat[1]);
      texture.anisotropy = cfg.anisotropy;
    } else if (cfg.anisotropy) {
      texture.anisotropy = cfg.anisotropy;
    }

    textures[cfg.key] = texture;
  }

  return { textures, assetReport };
}
