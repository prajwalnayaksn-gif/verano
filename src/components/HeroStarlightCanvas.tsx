import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { detectSoftwareWebGL, scheduleAfterDraw } from '../utils/webgl';

/**
 * Generates a soft warm-gold 4-point star sprite texture procedurally so
 * particles echo Café Verano's hanging star string lights with zero external URLs.
 */
function createStarSpriteTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const cx = size / 2;
    const cy = size / 2;

    // Warm outer halo
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, size / 2);
    grad.addColorStop(0, 'rgba(255, 246, 214, 1)');
    grad.addColorStop(0.18, 'rgba(230, 184, 92, 0.85)');
    grad.addColorStop(0.45, 'rgba(230, 184, 92, 0.22)');
    grad.addColorStop(1, 'rgba(230, 184, 92, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Subtle 4-point twinkle rays
    ctx.save();
    ctx.translate(cx, cy);
    ctx.fillStyle = 'rgba(255, 248, 224, 0.9)';
    ctx.beginPath();
    const outerR = size * 0.44;
    const innerR = size * 0.08;
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI) / 4;
      const r = i % 2 === 0 ? outerR : innerR;
      const x = Math.cos(angle) * r;
      const y = Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export default function HeroStarlightCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = detectSoftwareWebGL();
    let disposed = false;
    let rafId = 0;
    const timerIds: number[] = [];

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    );
    renderer.setClearColor(0x000000, 0);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 100);
    camera.position.z = 12;

    // Two starlight layers: ambient twinkling field + right-side string-light bokeh
    const COUNT = 88;
    const basePositions = new Float32Array(COUNT * 3);
    const positions = new Float32Array(COUNT * 3);
    const colors = new Float32Array(COUNT * 3);
    const phases = new Float32Array(COUNT);
    const speeds = new Float32Array(COUNT);
    const driftRadii = new Float32Array(COUNT);

    const warmGold = new THREE.Color('#D4AF37');
    const paleStar = new THREE.Color('#FAF6EE');
    const amberGlow = new THREE.Color('#E8C574');
    const tempColor = new THREE.Color();

    for (let i = 0; i < COUNT; i++) {
      // Favor the right and upper sky to echo the hanging star lights
      const biasRight = i < COUNT * 0.62;
      const x = biasRight
        ? THREE.MathUtils.randFloat(-0.5, 11.5)
        : THREE.MathUtils.randFloat(-10.5, 10.5);
      const y = biasRight
        ? THREE.MathUtils.randFloat(-2.5, 6.2)
        : THREE.MathUtils.randFloat(-5.5, 6.0);
      const z = THREE.MathUtils.randFloat(-4.0, 4.0);

      basePositions[i * 3] = x;
      basePositions[i * 3 + 1] = y;
      basePositions[i * 3 + 2] = z;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      const mix = (i * 0.37) % 1;
      if (mix < 0.45) tempColor.copy(warmGold);
      else if (mix < 0.8) tempColor.copy(paleStar);
      else tempColor.copy(amberGlow);

      colors[i * 3] = tempColor.r;
      colors[i * 3 + 1] = tempColor.g;
      colors[i * 3 + 2] = tempColor.b;

      phases[i] = Math.random() * Math.PI * 2;
      speeds[i] = 0.65 + Math.random() * 1.1;
      driftRadii[i] = 0.08 + Math.random() * 0.22;
    }

    const starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    starGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const starTexture = createStarSpriteTexture();
    const starMaterial = new THREE.PointsMaterial({
      size: 0.46,
      map: starTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });

    const starField = new THREE.Points(starGeometry, starMaterial);
    scene.add(starField);

    // Second fine dust layer for twilight depth
    const DUST_COUNT = 52;
    const dustPos = new Float32Array(DUST_COUNT * 3);
    for (let i = 0; i < DUST_COUNT; i++) {
      dustPos[i * 3] = THREE.MathUtils.randFloat(-12, 12);
      dustPos[i * 3 + 1] = THREE.MathUtils.randFloat(-6, 6);
      dustPos[i * 3 + 2] = THREE.MathUtils.randFloat(-6, 2);
    }
    const dustGeometry = new THREE.BufferGeometry();
    dustGeometry.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dustMaterial = new THREE.PointsMaterial({
      size: 0.22,
      map: starTexture,
      color: new THREE.Color('#E6B85C'),
      transparent: true,
      opacity: 0.4,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const dustField = new THREE.Points(dustGeometry, dustMaterial);
    scene.add(dustField);

    // Gentle parallax pointer targets
    let targetPtrX = 0;
    let targetPtrY = 0;
    let currentPtrX = 0;
    let currentPtrY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReduced) return;
      targetPtrX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetPtrY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (disposed || !container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    window.addEventListener('resize', handleResize);

    const posAttr = starGeometry.getAttribute('position') as THREE.BufferAttribute;
    const colorAttr = starGeometry.getAttribute('color') as THREE.BufferAttribute;
    const baseColors = new Float32Array(colors);

    const startTime = performance.now();
    let prevTime = startTime;

    const renderFrame = () => {
      if (disposed) return;
      const now = performance.now();
      const elapsed = (now - startTime) * 0.001;
      const delta = Math.min((now - prevTime) * 0.001, 0.1);
      prevTime = now;

      // Exponentially damp mouse parallax
      const damp = 1 - Math.exp(-3.5 * delta);
      currentPtrX += (targetPtrX - currentPtrX) * damp;
      currentPtrY += (targetPtrY - currentPtrY) * damp;

      starField.rotation.y = currentPtrX * 0.055;
      starField.rotation.x = currentPtrY * 0.032;
      dustField.rotation.y = currentPtrX * 0.025 + elapsed * 0.012;
      dustField.rotation.x = currentPtrY * 0.015;

      if (!prefersReduced) {
        const pArr = posAttr.array as Float32Array;
        const cArr = colorAttr.array as Float32Array;
        for (let i = 0; i < COUNT; i++) {
          const phase = phases[i];
          const spd = speeds[i];
          const rad = driftRadii[i];

          pArr[i * 3] = basePositions[i * 3] + Math.sin(elapsed * 0.35 * spd + phase) * rad;
          pArr[i * 3 + 1] =
            basePositions[i * 3 + 1] +
            Math.cos(elapsed * 0.28 * spd + phase * 1.3) * rad;

          const twinkle = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(elapsed * spd * 1.85 + phase));
          cArr[i * 3] = baseColors[i * 3] * twinkle;
          cArr[i * 3 + 1] = baseColors[i * 3 + 1] * twinkle;
          cArr[i * 3 + 2] = baseColors[i * 3 + 2] * twinkle;
        }
        posAttr.needsUpdate = true;
        colorAttr.needsUpdate = true;
      }

      renderer.render(scene, camera);

      if (prefersReduced) return;
      if (isSoftwareGl) {
        scheduleAfterDraw(
          renderer.getContext(),
          () => {
            if (!disposed) renderFrame();
          },
          (id) => timerIds.push(id)
        );
      } else {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      timerIds.forEach((id) => window.clearTimeout(id));
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      starGeometry.dispose();
      starMaterial.dispose();
      dustGeometry.dispose();
      dustMaterial.dispose();
      starTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[3]"
    />
  );
}
