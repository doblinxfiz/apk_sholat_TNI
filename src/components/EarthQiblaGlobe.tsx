import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface EarthQiblaGlobeProps {
  userLat: number;
  userLng: number;
  qiblaBearing: number;
  deviceHeading: number | null;
  isDark: boolean;
}

const KAABA_LAT = 21.4225;
const KAABA_LNG = 39.8262;

function latLngToVec3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lng + 180) * Math.PI) / 180;
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

function createTacticalEarthTexture(isDark: boolean): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Tactical olive-slate ocean gradient
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, 512);
  if (isDark) {
    oceanGrad.addColorStop(0, '#0d1a14');
    oceanGrad.addColorStop(0.5, '#162920');
    oceanGrad.addColorStop(1, '#0b1410');
  } else {
    oceanGrad.addColorStop(0, '#182b22');
    oceanGrad.addColorStop(0.5, '#223d30');
    oceanGrad.addColorStop(1, '#12211a');
  }
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, 1024, 512);

  // Subtle tactical lat/lng grid lines
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= 1024; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }
  for (let y = 0; y <= 512; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }

  // Helper to convert (lat, lng) -> equirectangular (x, y)
  const pt = (lat: number, lng: number): [number, number] => [
    ((lng + 180) / 360) * 1024,
    ((90 - lat) / 180) * 512,
  ];

  const drawPoly = (coords: Array<[number, number]>, color: string) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    coords.forEach(([lat, lng], i) => {
      const [x, y] = pt(lat, lng);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fill();
  };

  const landMain = isDark ? '#4a644a' : '#587556';
  const landHighlight = isDark ? '#688764' : '#73946f';
  const landIndo = isDark ? '#7fa17a' : '#89ab83';

  // Africa
  drawPoly(
    [
      [35, -6], [33, 10], [31, 32], [12, 44], [11, 51], [-10, 40],
      [-26, 33], [-34, 20], [-20, 12], [4, 9], [5, -8], [15, -17],
    ],
    landMain
  );

  // Arabian Peninsula (Makkah region)
  drawPoly(
    [
      [31, 34], [30, 48], [22, 59], [13, 45], [12, 43], [20, 40], [28, 34],
    ],
    landHighlight
  );

  // Eurasia & India
  drawPoly(
    [
      [36, 26], [42, 42], [55, 60], [65, 95], [60, 140], [40, 140],
      [22, 114], [10, 105], [15, 96], [22, 88], [8, 77], [24, 68], [30, 49],
    ],
    landMain
  );

  // Europe
  drawPoly(
    [
      [36, -9], [44, -9], [52, 4], [60, 10], [66, 25], [55, 40], [42, 28], [38, 15],
    ],
    landMain
  );

  // Indonesia / Nusantara (highlighted sage green)
  drawPoly([[5, 95], [1, 104], [-6, 106], [-5, 101]], landIndo); // Sumatra
  drawPoly([[-6, 106], [-7, 114], [-8.6, 115], [-8.2, 107]], landIndo); // Java & Bali
  drawPoly([[4, 109], [5, 118], [-3, 117], [-3, 110]], landIndo); // Kalimantan
  drawPoly([[1, 120], [-4, 122], [-5, 119], [0, 119]], landIndo); // Sulawesi
  drawPoly([[-1, 131], [-4, 141], [-8, 141], [-5, 134]], landIndo); // Papua

  // Australia
  drawPoly(
    [
      [-12, 130], [-14, 142], [-26, 153], [-37, 149], [-35, 115], [-21, 114],
    ],
    landMain
  );

  // Americas (subtle for full 360 rotation)
  drawPoly(
    [
      [60, -140], [50, -60], [25, -80], [15, -90], [30, -115],
    ],
    landMain
  );
  drawPoly(
    [
      [10, -75], [-5, -35], [-23, -43], [-52, -70], [-18, -72],
    ],
    landMain
  );

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export const EarthQiblaGlobe: React.FC<EarthQiblaGlobeProps> = ({
  userLat,
  userLng,
  qiblaBearing,
  deviceHeading,
  isDark,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<number | null>(deviceHeading);

  useEffect(() => {
    headingRef.current = deviceHeading;
  }, [deviceHeading]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const size = 216;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0, 3.25);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(size, size);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 1.15);
    scene.add(ambient);
    const keyLight = new THREE.DirectionalLight(0xf2c97d, 0.9);
    keyLight.position.set(3, 2, 4);
    scene.add(keyLight);

    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    // Earth Sphere
    const earthTex = createTacticalEarthTexture(isDark);
    const earthGeo = new THREE.SphereGeometry(1, 48, 48);
    const earthMat = new THREE.MeshStandardMaterial({
      map: earthTex,
      roughness: 0.72,
      metalness: 0.08,
    });
    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    globeGroup.add(earthMesh);

    // Subtle atmospheric rim glow
    const atmosGeo = new THREE.SphereGeometry(1.035, 36, 36);
    const atmosMat = new THREE.MeshBasicMaterial({
      color: isDark ? 0x8fb08a : 0x6b8768,
      transparent: true,
      opacity: 0.14,
      side: THREE.BackSide,
    });
    globeGroup.add(new THREE.Mesh(atmosGeo, atmosMat));

    // User & Kaaba 3D positions
    const userPos = latLngToVec3(userLat, userLng, 1.015);
    const kaabaPos = latLngToVec3(KAABA_LAT, KAABA_LNG, 1.015);

    // User location marker (sage green pulse dot)
    const userPin = new THREE.Mesh(
      new THREE.SphereGeometry(0.036, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0x8fb388 })
    );
    userPin.position.copy(userPos);
    globeGroup.add(userPin);

    // Kaaba 3D golden-banded cube marker
    const kaabaPin = new THREE.Mesh(
      new THREE.BoxGeometry(0.068, 0.068, 0.068),
      new THREE.MeshStandardMaterial({
        color: 0x121814,
        emissive: 0x5c4616,
        emissiveIntensity: 0.5,
      })
    );
    kaabaPin.position.copy(kaabaPos);
    kaabaPin.lookAt(0, 0, 0);
    globeGroup.add(kaabaPin);

    const kaabaRing = new THREE.Mesh(
      new THREE.RingGeometry(0.055, 0.082, 24),
      new THREE.MeshBasicMaterial({
        color: 0xf2c97d,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.9,
      })
    );
    kaabaRing.position.copy(kaabaPos.clone().multiplyScalar(1.01));
    kaabaRing.lookAt(kaabaPos.clone().multiplyScalar(2));
    globeGroup.add(kaabaRing);

    // Golden 3D Geodesic Arc from User -> Kaaba
    const arcPoints: THREE.Vector3[] = [];
    const segments = 48;
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const interp = new THREE.Vector3().lerpVectors(userPos, kaabaPos, t).normalize();
      const elevation = 1.015 + Math.sin(t * Math.PI) * 0.22;
      arcPoints.push(interp.multiplyScalar(elevation));
    }
    const arcCurve = new THREE.CatmullRomCurve3(arcPoints);
    const arcGeo = new THREE.TubeGeometry(arcCurve, 48, 0.014, 8, false);
    const arcMat = new THREE.MeshBasicMaterial({ color: 0xf2c97d });
    globeGroup.add(new THREE.Mesh(arcGeo, arcMat));

    // Animated golden light pulse traveling along the Qibla arc
    const pulseOrb = new THREE.Mesh(
      new THREE.SphereGeometry(0.03, 14, 14),
      new THREE.MeshBasicMaterial({ color: 0xffe8a3 })
    );
    globeGroup.add(pulseOrb);

    // Orient globe to face the midpoint between User and Makkah
    const midLat = (userLat + KAABA_LAT) / 2;
    const midLng = (userLng + KAABA_LNG) / 2;
    const baseRotY = ((-midLng - 90) * Math.PI) / 180;
    const baseRotX = (midLat * Math.PI) / 180;

    let userDragY = 0;
    let userDragX = 0;
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;

    const onDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (!isDragging) return;
      userDragY += (e.clientX - prevX) * 0.008;
      userDragX = Math.max(-0.6, Math.min(0.6, userDragX + (e.clientY - prevY) * 0.006));
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.style.touchAction = 'none';
    dom.style.cursor = 'grab';
    dom.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Gentle breathing / compass-synced sway
      const compassOffset =
        headingRef.current !== null
          ? (((headingRef.current - qiblaBearing) * Math.PI) / 180) * 0.15
          : Math.sin(t * 0.55) * 0.14;

      globeGroup.rotation.y = baseRotY + userDragY + compassOffset;
      globeGroup.rotation.x = baseRotX + userDragX + Math.cos(t * 0.4) * 0.04;

      // Pulse orb travels from user -> Makkah
      const p = (t * 0.42) % 1;
      pulseOrb.position.copy(arcCurve.getPointAt(p));
      const scale = 0.85 + Math.sin(t * 5) * 0.2;
      kaabaRing.scale.set(scale, scale, 1);

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      dom.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      earthTex.dispose();
      earthGeo.dispose();
      earthMat.dispose();
      renderer.dispose();
    };
  }, [userLat, userLng, qiblaBearing, isDark]);

  const dialRotation =
    deviceHeading !== null ? -(deviceHeading - qiblaBearing) : 0;

  return (
    <div className="relative mx-auto flex h-[264px] w-[264px] items-center justify-center">
      {/* Outer Compass Orbit Ring */}
      <div
        className="absolute inset-0 rounded-full border-[1.5px] border-[#D9A74A]/65 transition-transform duration-150"
        style={{
          background: isDark
            ? 'rgba(61, 82, 62, 0.12)'
            : 'rgba(61, 82, 62, 0.07)',
          transform: `rotate(${dialRotation}deg)`,
        }}
      >
        <span className="absolute top-1 left-1/2 -translate-x-1/2 text-[11px] font-bold text-[#8E6E2E] dark:text-[#F2C97D]">
          U
        </span>
        <span className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[11px] font-semibold text-[#6E7A6D] dark:text-[#95A394]">
          S
        </span>
        <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[11px] font-semibold text-[#6E7A6D] dark:text-[#95A394]">
          T
        </span>
        <span className="absolute left-2 top-1/2 -translate-y-1/2 text-[11px] font-semibold text-[#6E7A6D] dark:text-[#95A394]">
          B
        </span>
      </div>

      {/* Interactive Three.js 3D Earth Canvas */}
      <div
        ref={mountRef}
        className="relative z-10 h-[216px] w-[216px] overflow-hidden rounded-full shadow-[0_12px_28px_rgba(8,24,14,0.38)]"
      />

      {/* Floating Bearing Pill */}
      <div className="absolute bottom-5 left-1/2 z-20 -translate-x-1/2 rounded-full border border-[#F2C97D] bg-[#2A392B] px-3.5 py-1 text-[12px] font-bold tracking-wide text-white shadow-md dark:bg-[#F2C97D] dark:text-[#111612]">
        {qiblaBearing}° • KIBLAT
      </div>
    </div>
  );
};
