import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import type { ShowcaseItemSpec } from '../data/cafeData';
import { detectSoftwareWebGL, scheduleAfterDraw } from '../utils/webgl';

interface DishTurntable3DProps {
  item: ShowcaseItemSpec;
  autoRotate: boolean;
}

const CARD_WIDTH = 2.96;
const CARD_HEIGHT = 2.22; // Natural 4:3 aspect ratio matching our photography
const CORNER_RADIUS = 0.16;
const BASE_CAM_Z = 3.95;

/**
 * Draws the real photograph at its natural 4:3 aspect ratio onto a rounded-corner
 * offscreen canvas (transparent outer corners, zero distortion, crisp SRGB color).
 */
function buildRoundedPhotoTexture(
  img: HTMLImageElement,
  renderer: THREE.WebGLRenderer
): THREE.CanvasTexture {
  const cw = 1200;
  const ch = 900; // Exact 4:3 natural proportions
  const radius = 56; // Smooth luxury rounded corners

  const canvas = document.createElement('canvas');
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, cw, ch);
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(0, 0, cw, ch, radius);
    ctx.clip();

    // Cover-crop preserving exact natural aspect ratio
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    const targetAspect = cw / ch;
    const imgAspect = iw / ih;
    let sx = 0;
    let sy = 0;
    let sw = iw;
    let sh = ih;

    if (imgAspect > targetAspect) {
      sw = ih * targetAspect;
      sx = (iw - sw) / 2;
    } else if (imgAspect < targetAspect) {
      sh = iw / targetAspect;
      sy = (ih - sh) / 2;
    }

    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cw, ch);

    // Subtle hairline brushed-gold inner border around the rounded photo edge
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.55)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.roundRect(3, 3, cw - 6, ch - 6, radius - 3);
    ctx.stroke();

    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  tex.needsUpdate = true;
  return tex;
}

function createShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      8,
      size / 2,
      size / 2,
      size * 0.48
    );
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.65)');
    grad.addColorStop(0.5, 'rgba(0, 0, 0, 0.25)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createRoundedEdgeGeometry(
  w: number,
  h: number,
  r: number,
  depth: number
): THREE.ExtrudeGeometry {
  const x = -w / 2;
  const y = -h / 2;
  const shape = new THREE.Shape();
  shape.moveTo(x + r, y);
  shape.lineTo(x + w - r, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + r);
  shape.lineTo(x + w, y + h - r);
  shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  shape.lineTo(x + r, y + h);
  shape.quadraticCurveTo(x, y + h, x, y + h - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: false,
    curveSegments: 20,
  });
  geo.translate(0, 0, -depth / 2);
  return geo;
}

function createPlaceholderTexture(name: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 600;
  canvas.height = 450;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, 600, 450);
    ctx.beginPath();
    ctx.roundRect(0, 0, 600, 450, 28);
    ctx.fillStyle = '#1D1A17';
    ctx.fill();
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.4)';
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#FAF6EE';
    ctx.font = '600 28px "Playfair Display", Georgia, serif';
    ctx.fillText(name, 300, 232);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function DishTurntable3D({
  item,
  autoRotate,
}: DishTurntable3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const autoRotateRef = useRef(autoRotate);
  const activeItemRef = useRef<ShowcaseItemSpec>(item);
  const swapTextureRef = useRef<((spec: ShowcaseItemSpec) => void) | null>(null);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    activeItemRef.current = item;
    swapTextureRef.current?.(item);
  }, [item]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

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

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 360;
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 30);
    camera.position.set(0, 0.12, BASE_CAM_Z);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.enableZoom = true;
    // Zoom range cleanly calibrated to 0.8x – 1.6x
    controls.minDistance = BASE_CAM_Z / 1.6;
    controls.maxDistance = BASE_CAM_Z / 0.8;
    controls.minPolarAngle = Math.PI * 0.25;
    controls.maxPolarAngle = Math.PI * 0.72;
    controls.target.set(0, 0, 0);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.update();

    let isDragging = false;
    controls.addEventListener('start', () => {
      isDragging = true;
    });
    controls.addEventListener('end', () => {
      isDragging = false;
    });

    // Floating undistorted 4:3 card group
    const cardGroup = new THREE.Group();
    scene.add(cardGroup);

    // Subtle thin metallic champagne-gold edge core so 90° edge views stay sleek
    const edgeGeo = createRoundedEdgeGeometry(
      CARD_WIDTH,
      CARD_HEIGHT,
      CORNER_RADIUS,
      0.036
    );
    const edgeMat = new THREE.MeshBasicMaterial({
      color: '#6E5A28',
    });
    const edgeMesh = new THREE.Mesh(edgeGeo, edgeMat);
    cardGroup.add(edgeMesh);

    // Undistorted double-sided photo planes (natural 4:3 proportions, toneMapped: false, SRGB)
    const planeGeo = new THREE.PlaneGeometry(CARD_WIDTH, CARD_HEIGHT);
    const placeholderTex = createPlaceholderTexture(activeItemRef.current.name);
    const photoMat = new THREE.MeshBasicMaterial({
      map: placeholderTex,
      side: THREE.DoubleSide,
      transparent: true,
      toneMapped: false,
      alphaTest: 0.02,
    });

    const frontPlane = new THREE.Mesh(planeGeo, photoMat);
    frontPlane.position.z = 0.022;
    cardGroup.add(frontPlane);

    const backPlane = new THREE.Mesh(planeGeo, photoMat);
    backPlane.rotation.y = Math.PI;
    backPlane.position.z = -0.022;
    cardGroup.add(backPlane);

    // Soft floating floor drop shadow directly beneath the card
    const shadowTex = createShadowTexture();
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(3.25, 1.35),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.65,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.26;
    scene.add(shadowPlane);

    // Texture cache for instant dish switching
    const textureCache = new Map<string, THREE.CanvasTexture>();
    let loadCounter = 0;

    const loadDishPhoto = (spec: ShowcaseItemSpec) => {
      const id = ++loadCounter;
      cardGroup.scale.setScalar(0.92);

      const cached = textureCache.get(spec.id);
      if (cached) {
        photoMat.map = cached;
        photoMat.needsUpdate = true;
        return;
      }

      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        if (disposed || id !== loadCounter) return;
        const tex = buildRoundedPhotoTexture(img, renderer);
        textureCache.set(spec.id, tex);
        photoMat.map = tex;
        photoMat.needsUpdate = true;
      };
      img.src = spec.image;
    };

    swapTextureRef.current = loadDishPhoto;
    loadDishPhoto(activeItemRef.current);

    const handleResize = () => {
      if (disposed || !container) return;
      const w = container.clientWidth || 600;
      const h = container.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    window.addEventListener('resize', handleResize);

    let prevTime = performance.now();
    const startTime = prevTime;

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const delta = Math.min((now - prevTime) * 0.001, 0.1);
      const elapsed = (now - startTime) * 0.001;
      prevTime = now;

      // Smooth spring settle when switching dish tabs
      const s = THREE.MathUtils.damp(cardGroup.scale.x, 1, 8, delta);
      cardGroup.scale.setScalar(s);

      // Gentle vertical levitation above the soft shadow
      cardGroup.position.y = Math.sin(elapsed * 1.4) * 0.04;

      // Continuous smooth 360° turntable rotation around vertical Y-axis
      if (autoRotateRef.current && !isDragging) {
        cardGroup.rotation.y += delta * 0.7;
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        scheduleAfterDraw(
          renderer.getContext(),
          () => {
            if (!disposed) tick();
          },
          (id) => timerIds.push(id)
        );
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      swapTextureRef.current = null;
      cancelAnimationFrame(rafId);
      timerIds.forEach((id) => window.clearTimeout(id));
      window.removeEventListener('resize', handleResize);
      controls.dispose();
      edgeGeo.dispose();
      edgeMat.dispose();
      planeGeo.dispose();
      photoMat.dispose();
      placeholderTex.dispose();
      shadowTex.dispose();
      shadowPlane.geometry.dispose();
      (shadowPlane.material as THREE.Material).dispose();
      textureCache.forEach((t) => t.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      role="img"
      aria-label={`Interactive 3D turntable showcasing ${item.name}`}
      className="h-full w-full cursor-grab active:cursor-grabbing"
    />
  );
}
