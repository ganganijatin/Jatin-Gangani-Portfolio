import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useTheme } from '../../context/ThemeContext';

/**
 * Atmospheric WebGL backdrop rendered softly behind the Aerukart-style hero story stage.
 * Smoothly adapts its light/particle colors to the active theme.
 */
export const HeroCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { theme } = useTheme();

  const targetColorsRef = useRef({
    primary: new THREE.Color(theme.threePrimary),
    secondary: new THREE.Color(theme.threeSecondary),
    particles: new THREE.Color(theme.threeParticles),
  });

  useEffect(() => {
    targetColorsRef.current = {
      primary: new THREE.Color(theme.threePrimary),
      secondary: new THREE.Color(theme.threeSecondary),
      particles: new THREE.Color(theme.threeParticles),
    };
  }, [theme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      46,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0, 7);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Subtle atmospheric geodesic wireframe & halo centered softly behind typography
    const icoGeo = new THREE.IcosahedronGeometry(2.15, 2);
    const wireMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(theme.threePrimary),
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const wireMesh = new THREE.Mesh(icoGeo, wireMat);
    group.add(wireMesh);

    const ringGeo = new THREE.TorusGeometry(2.85, 0.01, 12, 140);
    const ringMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(theme.threeSecondary),
      transparent: true,
      opacity: 0.24,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2.6;
    group.add(ring);

    const ring2Geo = new THREE.TorusGeometry(3.35, 0.008, 12, 140);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(theme.threePrimary),
      transparent: true,
      opacity: 0.18,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.y = Math.PI / 3;
    group.add(ring2);

    // Delicate floating cosmic dust
    const count = 480;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.2 + Math.random() * 6.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi) - 1.5;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const particleMat = new THREE.PointsMaterial({
      color: new THREE.Color(theme.threeParticles),
      size: 0.025,
      transparent: true,
      opacity: 0.48,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: MouseEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMove);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;

      wireMat.color.lerp(targetColorsRef.current.primary, 0.06);
      ringMat.color.lerp(targetColorsRef.current.secondary, 0.06);
      ring2Mat.color.lerp(targetColorsRef.current.primary, 0.06);
      particleMat.color.lerp(targetColorsRef.current.particles, 0.06);

      wireMesh.rotation.y = t * 0.08 + pointer.x * 0.25;
      wireMesh.rotation.x = t * 0.05 + pointer.y * 0.2;
      ring.rotation.z = t * 0.1;
      ring.rotation.y = pointer.x * 0.18;
      ring2.rotation.z = -t * 0.07;
      ring2.rotation.x = pointer.y * 0.18;
      particles.rotation.y = t * 0.02 + pointer.x * 0.05;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', onResize);
      icoGeo.dispose();
      wireMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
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
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden opacity-85"
    />
  );
};
