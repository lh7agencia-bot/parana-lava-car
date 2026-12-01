import * as THREE from 'three';

export function createStudioFloorTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const cx = size / 2;
    const cy = size / 2;

    const grad = ctx.createRadialGradient(cx, cy, 40, cx, cy, size * 0.5);
    grad.addColorStop(0, '#14223d');
    grad.addColorStop(0.45, '#0c162b');
    grad.addColorStop(1, '#070e1c');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    ctx.strokeStyle = 'rgba(130, 175, 255, 0.08)';
    ctx.lineWidth = 1.5;
    const step = 64;
    for (let i = 0; i <= size; i += step) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, size);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(size, i);
      ctx.stroke();
    }

    const rings = [170, 260, 355, 445];
    rings.forEach((r, idx) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle =
        idx === 1 ? 'rgba(59, 130, 246, 0.25)' : 'rgba(255, 255, 255, 0.06)';
      ctx.lineWidth = idx === 1 ? 2.5 : 1.5;
      ctx.stroke();
    });

    // Subtle micro-speckle for realistic epoxy concrete floor finish
    for (let i = 0; i < 2400; i++) {
      const x = ((i * 733) % size);
      const y = ((i * 499) % size);
      const alpha = (i % 5) * 0.012;
      ctx.fillStyle = `rgba(255,255,255,${alpha})`;
      ctx.fillRect(x, y, 1.5, 1.5);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

export function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, size, size);
    const cx = size / 2;
    const cy = size / 2;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1.38, 0.72);
    const grad = ctx.createRadialGradient(0, 0, 36, 0, 0, 175);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.88)');
    grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.52)');
    grad.addColorStop(0.85, 'rgba(0, 0, 0, 0.14)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, 175, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

export function createTireTreadBumpTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const w = 256;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#383838';
    for (let y = 0; y < h; y += 16) {
      ctx.fillRect(0, y, w, 4);
    }

    ctx.fillStyle = '#2c2c2c';
    ctx.fillRect(68, 0, 12, h);
    ctx.fillRect(176, 0, 12, h);

    ctx.strokeStyle = '#404040';
    ctx.lineWidth = 4;
    for (let y = -16; y < h + 16; y += 20) {
      ctx.beginPath();
      ctx.moveTo(12, y);
      ctx.lineTo(64, y + 12);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(244, y);
      ctx.lineTo(192, y + 12);
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(6, 1);
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

export function createCarbonWeaveTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#1b1e24';
    ctx.fillRect(0, 0, size, size);
    const cell = 8;
    for (let y = 0; y < size; y += cell) {
      for (let x = 0; x < size; x += cell) {
        const even = ((x + y) / cell) % 2 === 0;
        ctx.fillStyle = even ? '#262b33' : '#14171c';
        ctx.fillRect(x, y, cell, cell);
      }
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(14, 14);
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}
