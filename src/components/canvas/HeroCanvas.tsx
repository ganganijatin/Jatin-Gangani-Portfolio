import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useTheme } from '../../context/ThemeContext';

const VERTEX_SHADER = /* glsl */ `
  attribute float aScale;
  attribute float aPhase;

  uniform float uTime;
  uniform float uScroll;
  uniform float uPixelRatio;
  uniform vec2 uPointer;
  uniform vec2 uPulseOrigin;
  uniform float uPulseAge;

  varying float vEnergy;
  varying float vPhase;

  void main() {
    vec3 pos = position;

    // Undulating organic ribbon motion intensified with scroll
    float wave1 = sin(pos.x * 0.72 + uTime * 0.85 + aPhase) * cos(pos.y * 0.65 - uTime * 0.6);
    float wave2 = cos((pos.x - pos.y) * 1.15 - uTime * 1.1) * 0.45;
    pos.z += (wave1 + wave2) * (0.45 + uScroll * 1.15);
    pos.y += sin(pos.x * 0.45 + uTime * 0.55) * (0.18 + uScroll * 0.35);

    // Spiral twist across story scroll
    float angle = uScroll * 0.85 * length(pos.xy) * 0.15;
    float s = sin(angle);
    float c = cos(angle);
    pos.xy = mat2(c, -s, s, c) * pos.xy;

    // Magnetic pointer swirl & repulsion
    vec2 pointerWorld = vec2(uPointer.x * 6.2, uPointer.y * 3.6);
    vec2 toPoint = pos.xy - pointerWorld;
    float dist = length(toPoint);
    float magnetRadius = 2.4;
    float magnet = smoothstep(magnetRadius, 0.0, dist);
    vec2 tangent = vec2(-toPoint.y, toPoint.x) / max(dist, 0.001);
    pos.xy += normalize(toPoint + 0.0001) * magnet * 0.65 + tangent * magnet * 0.45;
    pos.z += magnet * 1.15;

    // Click shockwave ring
    float pulseWave = 0.0;
    if (uPulseAge >= 0.0 && uPulseAge < 1.8) {
      float pDist = length(pos.xy - uPulseOrigin);
      float ringRadius = uPulseAge * 5.2;
      float ring = exp(-pow(pDist - ringRadius, 2.0) * 2.2) * (1.0 - uPulseAge / 1.8);
      pos.z += ring * 1.6;
      pos.xy += normalize(pos.xy - uPulseOrigin + 0.0001) * ring * 0.45;
      pulseWave = ring;
    }

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // Subtle soft dimming near center headline so text stays razor sharp
    float centerDist = length(pos.xy * vec2(0.75, 1.15));
    float centerFade = smoothstep(0.6, 2.8, centerDist);

    vEnergy = clamp(magnet * 0.9 + pulseWave * 1.2 + wave1 * 0.25 + 0.2, 0.0, 1.0) * mix(0.45, 1.0, centerFade);
    vPhase = aPhase;

    gl_PointSize = aScale * uPixelRatio * (1.0 + magnet * 0.9 + pulseWave * 1.1) * (16.0 / -mvPosition.z);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uPrimary;
  uniform vec3 uSecondary;
  uniform vec3 uHighlight;
  uniform float uLightMode;

  varying float vEnergy;
  varying float vPhase;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    float core = smoothstep(0.5, 0.04, d);
    vec3 col = mix(uPrimary, uSecondary, smoothstep(0.15, 0.75, vEnergy));
    col = mix(col, uHighlight, pow(core, 3.0) * (0.4 + vEnergy * 0.6));

    float alpha = core * (0.35 + vEnergy * 0.65);
    if (uLightMode > 0.5) {
      alpha *= 0.68;
    }

    gl_FragColor = vec4(col, alpha);
  }
`;

/**
 * Interactive 1,800-particle WebGL Ferrofluid & Shockwave Field for the Hero.
 * Reacts smoothly to cursor velocity, emits expanding shockwaves on click, and
 * morphs into twisting wave ribbons across the 4 hero scroll chapters.
 */
export const HeroCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { theme } = useTheme();

  const targetColorsRef = useRef({
    primary: new THREE.Color(theme.threePrimary),
    secondary: new THREE.Color(theme.threeSecondary),
    highlight: new THREE.Color(theme.threeParticles),
    isLight: theme.isLight ? 1 : 0,
  });

  useEffect(() => {
    targetColorsRef.current = {
      primary: new THREE.Color(theme.threePrimary),
      secondary: new THREE.Color(theme.threeSecondary),
      highlight: new THREE.Color(theme.threeParticles),
      isLight: theme.isLight ? 1 : 0,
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
      50,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0, 7.6);

    const dpr = Math.min(window.devicePixelRatio, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Generate 1,800 interactive particles across an expansive field
    const count = 1800;
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const phases = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14.5;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8.8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 2.2;
      scales[i] = 1.6 + Math.random() * 2.4;
      phases[i] = Math.random() * Math.PI * 2;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

    const mat = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: theme.isLight ? THREE.NormalBlending : THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uScroll: { value: 0 },
        uPixelRatio: { value: dpr },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uPulseOrigin: { value: new THREE.Vector2(0, 0) },
        uPulseAge: { value: -1 },
        uPrimary: { value: new THREE.Color(theme.threePrimary) },
        uSecondary: { value: new THREE.Color(theme.threeSecondary) },
        uHighlight: { value: new THREE.Color(theme.threeParticles) },
        uLightMode: { value: theme.isLight ? 1 : 0 },
      },
    });

    const points = new THREE.Points(geo, mat);
    scene.add(points);

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const scrollState = { current: 0, target: 0 };
    let pulseStartTime = -10;

    const onMove = (e: MouseEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onHeroClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('a, button, input, select, textarea')) return;
      const hero = document.getElementById('hero');
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      if (e.clientY < rect.top || e.clientY > rect.bottom) return;

      const nx = (e.clientX / window.innerWidth - 0.5) * 2 * 6.2;
      const ny = -(e.clientY / window.innerHeight - 0.5) * 2 * 3.6;
      mat.uniforms.uPulseOrigin.value.set(nx, ny);
      pulseStartTime = clock.getElapsedTime();
    };

    const onScroll = () => {
      const hero = document.getElementById('hero');
      if (!hero) return;
      const maxHeroScroll = Math.max(hero.offsetHeight - window.innerHeight, 1);
      scrollState.target = Math.min(1, Math.max(0, window.scrollY / maxHeroScroll));
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('click', onHeroClick);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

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

      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      scrollState.current += (scrollState.target - scrollState.current) * 0.06;

      mat.uniforms.uTime.value = t;
      mat.uniforms.uScroll.value = scrollState.current;
      mat.uniforms.uPointer.value.set(pointer.x, pointer.y);
      mat.uniforms.uPulseAge.value = t - pulseStartTime;

      mat.uniforms.uPrimary.value.lerp(targetColorsRef.current.primary, 0.06);
      mat.uniforms.uSecondary.value.lerp(targetColorsRef.current.secondary, 0.06);
      mat.uniforms.uHighlight.value.lerp(targetColorsRef.current.highlight, 0.06);
      mat.uniforms.uLightMode.value +=
        (targetColorsRef.current.isLight - mat.uniforms.uLightMode.value) * 0.06;

      const targetBlend =
        targetColorsRef.current.isLight > 0.5 ? THREE.NormalBlending : THREE.AdditiveBlending;
      if (mat.blending !== targetBlend) {
        mat.blending = targetBlend;
        mat.needsUpdate = true;
      }

      camera.position.x = pointer.x * 0.28;
      camera.position.y = pointer.y * 0.18;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('click', onHeroClick);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
    />
  );
};
