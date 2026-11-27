import * as THREE from 'three';

export interface ProceduralTextureSet {
  concreteMap: THREE.CanvasTexture;
  concreteBump: THREE.CanvasTexture;
  timberMap: THREE.CanvasTexture;
  timberBump: THREE.CanvasTexture;
  stoneMap: THREE.CanvasTexture;
  stoneBump: THREE.CanvasTexture;
  poolTileMap: THREE.CanvasTexture;
  contactShadowMap: THREE.CanvasTexture;
  dispose: () => void;
}

function createCanvas(width: number, height: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

function configureTexture(
  canvas: HTMLCanvasElement,
  isColor: boolean,
  maxAnisotropy: number,
  repeatX = 1,
  repeatY = 1,
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = Math.min(maxAnisotropy, 8);
  tex.needsUpdate = true;
  return tex;
}

export function createArchitecturalTextures(maxAnisotropy: number): ProceduralTextureSet {
  // 1. Board-formed off-form architectural concrete (albedo + bump)
  const [concCanvas, concCtx] = createCanvas(512, 512);
  const [concBumpCanvas, concBumpCtx] = createCanvas(512, 512);

  concCtx.fillStyle = '#B8B3AA';
  concCtx.fillRect(0, 0, 512, 512);
  concBumpCtx.fillStyle = '#808080';
  concBumpCtx.fillRect(0, 0, 512, 512);

  const plankCount = 8;
  const plankH = 512 / plankCount;
  for (let i = 0; i < plankCount; i++) {
    const y = i * plankH;
    const toneShift = ((i * 37) % 15) - 7;
    const base = 178 + toneShift;
    concCtx.fillStyle = `rgb(${base}, ${base - 4}, ${base - 10})`;
    concCtx.fillRect(0, y, 512, plankH - 1.5);

    // Horizontal subtle formwork grain lines
    for (let g = 0; g < 18; g++) {
      const gy = y + (g / 18) * plankH;
      const alpha = 0.04 + ((i + g) % 5) * 0.012;
      concCtx.fillStyle = g % 2 === 0 ? `rgba(60,55,48,${alpha})` : `rgba(245,240,232,${alpha})`;
      concCtx.fillRect(0, gy, 512, 1.5);

      concBumpCtx.fillStyle = g % 2 === 0 ? 'rgba(95,95,95,0.25)' : 'rgba(155,155,155,0.22)';
      concBumpCtx.fillRect(0, gy, 512, 1.5);
    }

    // Formwork seam line
    concCtx.fillStyle = 'rgba(45,42,38,0.38)';
    concCtx.fillRect(0, y + plankH - 2, 512, 2);
    concBumpCtx.fillStyle = '#282828';
    concBumpCtx.fillRect(0, y + plankH - 2, 512, 2);

    // Architectural tie-rod recessed holes
    if (i % 2 === 1) {
      for (const tx of [128, 384]) {
        concCtx.fillStyle = 'rgba(55,50,44,0.45)';
        concCtx.beginPath();
        concCtx.arc(tx, y + plankH * 0.5, 4.2, 0, Math.PI * 2);
        concCtx.fill();

        concBumpCtx.fillStyle = '#181818';
        concBumpCtx.beginPath();
        concBumpCtx.arc(tx, y + plankH * 0.5, 4.2, 0, Math.PI * 2);
        concBumpCtx.fill();
      }
    }
  }

  // Subtle mineral speckles
  for (let s = 0; s < 1400; s++) {
    const sx = (s * 197) % 512;
    const sy = (s * 353) % 512;
    const shade = s % 2 === 0 ? 'rgba(50,48,44,0.08)' : 'rgba(255,252,245,0.08)';
    concCtx.fillStyle = shade;
    concCtx.fillRect(sx, sy, 2, 2);
  }

  // 2. Warm Spotted Gum / Cedar Architectural Timber (albedo + bump)
  const [timbCanvas, timbCtx] = createCanvas(512, 512);
  const [timbBumpCanvas, timbBumpCtx] = createCanvas(512, 512);

  timbCtx.fillStyle = '#9D6E46';
  timbCtx.fillRect(0, 0, 512, 512);
  timbBumpCtx.fillStyle = '#888888';
  timbBumpCtx.fillRect(0, 0, 512, 512);

  const strips = 10;
  const stripH = 512 / strips;
  for (let i = 0; i < strips; i++) {
    const y = i * stripH;
    const r = 148 + ((i * 29) % 24) - 10;
    const g = 100 + ((i * 19) % 18) - 8;
    const b = 62 + ((i * 13) % 14) - 6;
    timbCtx.fillStyle = `rgb(${r},${g},${b})`;
    timbCtx.fillRect(0, y, 512, stripH - 1.5);

    // Fine wood fibre streaks
    for (let f = 0; f < 24; f++) {
      const fy = y + ((f * 7.3) % (stripH - 2));
      timbCtx.fillStyle = f % 3 === 0 ? 'rgba(56,34,18,0.14)' : 'rgba(214,166,118,0.1)';
      timbCtx.fillRect(0, fy, 512, 1.2);

      timbBumpCtx.fillStyle = f % 2 === 0 ? 'rgba(110,110,110,0.25)' : 'rgba(155,155,155,0.2)';
      timbBumpCtx.fillRect(0, fy, 512, 1.2);
    }

    // Shadow groove between timber boards
    timbCtx.fillStyle = 'rgba(32,18,10,0.52)';
    timbCtx.fillRect(0, y + stripH - 2, 512, 2);
    timbBumpCtx.fillStyle = '#202020';
    timbBumpCtx.fillRect(0, y + stripH - 2, 512, 2);
  }

  // 3. Honed Travertine / Limestone Ashlar Blocks (albedo + bump)
  const [stoneCanvas, stoneCtx] = createCanvas(512, 512);
  const [stoneBumpCanvas, stoneBumpCtx] = createCanvas(512, 512);

  stoneCtx.fillStyle = '#DDD5C7';
  stoneCtx.fillRect(0, 0, 512, 512);
  stoneBumpCtx.fillStyle = '#909090';
  stoneBumpCtx.fillRect(0, 0, 512, 512);

  const rows = 6;
  const rowH = 512 / rows;
  for (let r = 0; r < rows; r++) {
    const y = r * rowH;
    const cols = 3;
    const colW = 512 / cols;
    const offset = r % 2 === 0 ? 0 : colW * 0.5;
    for (let c = -1; c <= cols; c++) {
      const x = c * colW + offset;
      const shift = ((r * 17 + c * 31 + 100) % 16) - 8;
      stoneCtx.fillStyle = `rgb(${222 + shift}, ${214 + shift}, ${199 + shift})`;
      stoneCtx.fillRect(x + 2, y + 2, colW - 4, rowH - 4);

      // Subtle travertine horizontal veining
      for (let v = 0; v < 8; v++) {
        const vy = y + 6 + v * ((rowH - 12) / 8);
        stoneCtx.fillStyle = v % 2 === 0 ? 'rgba(165,152,132,0.14)' : 'rgba(255,250,242,0.14)';
        stoneCtx.fillRect(x + 4, vy, colW - 8, 2);
      }

      stoneBumpCtx.strokeStyle = '#383838';
      stoneBumpCtx.lineWidth = 3;
      stoneBumpCtx.strokeRect(x + 1, y + 1, colW - 2, rowH - 2);
    }
  }

  // 4. Deep Architectural Lap Pool Tile Texture
  const [poolCanvas, poolCtx] = createCanvas(256, 256);
  poolCtx.fillStyle = '#20454C';
  poolCtx.fillRect(0, 0, 256, 256);
  const tile = 16;
  for (let y = 0; y < 256; y += tile) {
    for (let x = 0; x < 256; x += tile) {
      const delta = ((x * 7 + y * 13) % 18) - 9;
      poolCtx.fillStyle = `rgb(${30 + delta}, ${72 + delta}, ${80 + delta})`;
      poolCtx.fillRect(x + 1, y + 1, tile - 2, tile - 2);
    }
  }

  // 5. Soft Radial Contact Shadow Texture (non-repeating)
  const [shadowCanvas, shadowCtx] = createCanvas(256, 256);
  const grad = shadowCtx.createRadialGradient(128, 128, 24, 128, 128, 126);
  grad.addColorStop(0, 'rgba(14, 13, 11, 0.52)');
  grad.addColorStop(0.55, 'rgba(14, 13, 11, 0.24)');
  grad.addColorStop(1, 'rgba(14, 13, 11, 0.0)');
  shadowCtx.fillStyle = grad;
  shadowCtx.fillRect(0, 0, 256, 256);

  const concreteMap = configureTexture(concCanvas, true, maxAnisotropy, 2, 1.5);
  const concreteBump = configureTexture(concBumpCanvas, false, maxAnisotropy, 2, 1.5);
  const timberMap = configureTexture(timbCanvas, true, maxAnisotropy, 2, 2);
  const timberBump = configureTexture(timbBumpCanvas, false, maxAnisotropy, 2, 2);
  const stoneMap = configureTexture(stoneCanvas, true, maxAnisotropy, 3, 2);
  const stoneBump = configureTexture(stoneBumpCanvas, false, maxAnisotropy, 3, 2);
  const poolTileMap = configureTexture(poolCanvas, true, maxAnisotropy, 4, 2);

  const contactShadowMap = new THREE.CanvasTexture(shadowCanvas);
  contactShadowMap.colorSpace = THREE.NoColorSpace;
  contactShadowMap.needsUpdate = true;

  return {
    concreteMap,
    concreteBump,
    timberMap,
    timberBump,
    stoneMap,
    stoneBump,
    poolTileMap,
    contactShadowMap,
    dispose: () => {
      concreteMap.dispose();
      concreteBump.dispose();
      timberMap.dispose();
      timberBump.dispose();
      stoneMap.dispose();
      stoneBump.dispose();
      poolTileMap.dispose();
      contactShadowMap.dispose();
    },
  };
}
