import { useEffect, useRef } from 'react';
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  EdgesGeometry,
  Group,
  IcosahedronGeometry,
  LineBasicMaterial,
  LineSegments,
  NormalBlending,
  PerspectiveCamera,
  Plane,
  Points,
  Raycaster,
  Scene,
  ShaderMaterial,
  Vector2,
  Vector3,
  WebGLRenderer,
  type Blending,
} from 'three';
import type { Theme } from '../../context/preferences';

const palette: Record<
  Theme,
  {
    a: string;
    b: string;
    line: string;
    blending: Blending;
    field: number;
    dust: number;
    core: number;
  }
> = {
  dark: {
    a: '#b8ff55',
    b: '#2f6f63',
    line: '#9be86a',
    blending: AdditiveBlending,
    field: 0.85,
    dust: 0.7,
    core: 0.32,
  },
  light: {
    a: '#3f7d14',
    b: '#7fa8a0',
    line: '#4f8a2a',
    blending: NormalBlending,
    field: 0.75,
    dust: 0.45,
    core: 0.18,
  },
};

const fieldVertex = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uMouseStrength;
  uniform float uPixelRatio;
  uniform float uSize;
  attribute float aRand;
  varying float vAlpha;
  varying float vHeight;

  void main() {
    vec3 p = position;
    float w = sin(p.x * 0.16 + uTime * 0.55) * 0.9
            + cos(p.z * 0.21 + uTime * 0.42) * 0.7
            + sin((p.x + p.z) * 0.08 + uTime * 0.28) * 1.3;
    float d = distance(p.xz, uMouse);
    w += exp(-d * d * 0.018) * 2.4 * sin(d * 0.85 - uTime * 2.6) * uMouseStrength;
    p.y += w;
    vHeight = w;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPixelRatio * (0.55 + aRand * 0.7) * (20.0 / -mv.z);
    vAlpha = smoothstep(95.0, 18.0, -mv.z) * smoothstep(1.0, 6.0, -mv.z);
  }
`;

const fieldFragment = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uOpacity;
  varying float vAlpha;
  varying float vHeight;

  void main() {
    float r = length(gl_PointCoord - 0.5);
    if (r > 0.5) discard;
    float soft = smoothstep(0.5, 0.05, r);
    vec3 col = mix(uColorB, uColorA, clamp(vHeight * 0.32 + 0.45, 0.0, 1.0));
    gl_FragColor = vec4(col, soft * vAlpha * uOpacity);
  }
`;

const dustVertex = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  attribute float aRand;
  varying float vAlpha;

  void main() {
    vec3 p = position;
    p.y = mod(p.y + uTime * (0.25 + aRand * 0.6), 40.0) - 12.0;
    p.x += sin(uTime * 0.3 + aRand * 6.28) * 0.8;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (1.2 + aRand * 2.4) * uPixelRatio * (18.0 / -mv.z);
    float twinkle = sin(uTime * (0.6 + aRand) + aRand * 10.0) * 0.5 + 0.5;
    vAlpha = (0.35 + 0.65 * twinkle) * smoothstep(70.0, 10.0, -mv.z);
  }
`;

const dustFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vAlpha;

  void main() {
    float r = length(gl_PointCoord - 0.5);
    if (r > 0.5) discard;
    gl_FragColor = vec4(uColor, smoothstep(0.5, 0.0, r) * vAlpha * uOpacity);
  }
`;

function buildField(cols: number, rows: number, spacing: number) {
  const count = cols * rows;
  const positions = new Float32Array(count * 3);
  const rand = new Float32Array(count);
  let i = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      positions[i * 3] = (c - cols / 2) * spacing;
      positions[i * 3 + 1] = 0;
      positions[i * 3 + 2] = (r - rows * 0.8) * spacing;
      rand[i] = Math.random();
      i++;
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(positions, 3));
  geometry.setAttribute('aRand', new BufferAttribute(rand, 1));
  return geometry;
}

function buildDust(count: number) {
  const positions = new Float32Array(count * 3);
  const rand = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 70;
    positions[i * 3 + 1] = Math.random() * 40;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 60 - 10;
    rand[i] = Math.random();
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(positions, 3));
  geometry.setAttribute('aRand', new BufferAttribute(rand, 1));
  return geometry;
}

interface Props {
  theme: Theme;
}

/**
 * Full-viewport WebGL background: a shader-driven wave field of points that ripples
 * around the pointer, drifting dust, and a wireframe "core" that travels with scroll.
 */
export default function SceneBackground({ theme }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const applyThemeRef = useRef<((theme: Theme) => void) | null>(null);
  const themeRef = useRef(theme);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    } catch {
      return; // No WebGL: the CSS gradient background remains.
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const small = window.innerWidth < 720;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75);

    renderer.setPixelRatio(pixelRatio);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new Scene();
    const camera = new PerspectiveCamera(55, 1, 0.1, 200);
    camera.position.set(0, 6, 22);

    // Wave field
    const fieldGeometry = small ? buildField(80, 60, 0.95) : buildField(150, 92, 0.72);
    const fieldMaterial = new ShaderMaterial({
      vertexShader: fieldVertex,
      fragmentShader: fieldFragment,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uMouse: { value: new Vector2(999, 999) },
        uMouseStrength: { value: 0 },
        uPixelRatio: { value: pixelRatio },
        uSize: { value: small ? 2.6 : 2.2 },
        uColorA: { value: new Color() },
        uColorB: { value: new Color() },
        uOpacity: { value: 1 },
      },
    });
    const field = new Points(fieldGeometry, fieldMaterial);
    field.position.y = -4;
    scene.add(field);

    // Floating dust
    const dustGeometry = buildDust(small ? 160 : 360);
    const dustMaterial = new ShaderMaterial({
      vertexShader: dustVertex,
      fragmentShader: dustFragment,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: pixelRatio },
        uColor: { value: new Color() },
        uOpacity: { value: 1 },
      },
    });
    const dust = new Points(dustGeometry, dustMaterial);
    scene.add(dust);

    // Wireframe core
    const core = new Group();
    const outerGeometry = new EdgesGeometry(new IcosahedronGeometry(3.2, 1));
    const innerGeometry = new EdgesGeometry(new IcosahedronGeometry(1.7, 0));
    const lineMaterial = new LineBasicMaterial({ transparent: true, depthWrite: false });
    const innerMaterial = new LineBasicMaterial({ transparent: true, depthWrite: false });
    const outer = new LineSegments(outerGeometry, lineMaterial);
    const inner = new LineSegments(innerGeometry, innerMaterial);
    core.add(outer, inner);
    scene.add(core);

    function applyTheme(next: Theme) {
      const p = palette[next];
      fieldMaterial.uniforms.uColorA.value.set(p.a);
      fieldMaterial.uniforms.uColorB.value.set(p.b);
      fieldMaterial.uniforms.uOpacity.value = p.field;
      dustMaterial.uniforms.uColor.value.set(p.a);
      dustMaterial.uniforms.uOpacity.value = p.dust;
      lineMaterial.color.set(p.line);
      lineMaterial.opacity = p.core;
      innerMaterial.color.set(p.a);
      innerMaterial.opacity = p.core * 1.4;
      for (const m of [fieldMaterial, dustMaterial, lineMaterial, innerMaterial]) {
        m.blending = p.blending;
        m.needsUpdate = true;
      }
      if (reduceMotion) renderer.render(scene, camera);
    }
    applyThemeRef.current = applyTheme;
    applyTheme(themeRef.current);

    // Pointer → ripple position on the field plane
    const pointer = new Vector2(0, 0);
    const smoothPointer = new Vector2(0, 0);
    const raycaster = new Raycaster();
    const fieldPlane = new Plane(new Vector3(0, 1, 0), 4);
    const hit = new Vector3();
    let pointerActive = 0;

    function onPointerMove(event: PointerEvent) {
      pointer.set(
        (event.clientX / window.innerWidth) * 2 - 1,
        -(event.clientY / window.innerHeight) * 2 + 1,
      );
      pointerActive = 1;
    }
    function onPointerLeave() {
      pointerActive = 0;
    }

    function resize() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.fov = w < 720 ? 68 : 55;
      camera.updateProjectionMatrix();
      if (reduceMotion) renderer.render(scene, camera);
    }

    let scrollProgress = 0;
    let smoothScroll = 0;
    function onScroll() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress = max > 0 ? window.scrollY / max : 0;
    }

    resize();
    onScroll();
    window.addEventListener('resize', resize);

    let frame = 0;
    let running = false;
    const start = performance.now();
    const lookTarget = new Vector3(0, 1, 0);

    function tick() {
      const t = (performance.now() - start) / 1000;
      smoothScroll += (scrollProgress - smoothScroll) * 0.06;
      smoothPointer.lerp(pointer, 0.05);

      fieldMaterial.uniforms.uTime.value = t;
      dustMaterial.uniforms.uTime.value = t;

      const strength = fieldMaterial.uniforms.uMouseStrength;
      strength.value += (pointerActive - strength.value) * 0.04;
      raycaster.setFromCamera(pointer, camera);
      if (raycaster.ray.intersectPlane(fieldPlane, hit)) {
        field.worldToLocal(hit); // the field rotates with scroll
        const target = fieldMaterial.uniforms.uMouse.value as Vector2;
        target.x += (hit.x - target.x) * 0.12;
        target.y += (hit.z - target.y) * 0.12;
      }

      // Camera journey: glide forward and dip as the page scrolls.
      const s = smoothScroll;
      camera.position.x = smoothPointer.x * 1.6 + Math.sin(s * Math.PI * 2) * 3;
      camera.position.y = 6 + smoothPointer.y * 0.8 - Math.sin(s * Math.PI) * 2.5;
      camera.position.z = 22 - s * 9;
      camera.lookAt(lookTarget);
      field.rotation.y = s * 0.7;

      // Core stays on the right (headings live on the left) and sways as you scroll.
      const coreX = small ? 4.2 : 10 + Math.sin(s * Math.PI * 3) * 1.5;
      core.position.set(coreX, 6.5 - s * 4 + Math.sin(t * 0.8) * 0.4, -6 - s * 10);
      outer.rotation.set(t * 0.12 + s * 3, t * 0.18, 0);
      inner.rotation.set(-t * 0.25, -t * 0.2 - s * 4, t * 0.1);
      const scale = small ? 0.6 : 1;
      core.scale.setScalar(scale * (1 + Math.sin(t * 1.4) * 0.03));

      renderer.render(scene, camera);
      frame = requestAnimationFrame(tick);
    }

    function startLoop() {
      if (running || reduceMotion) return;
      running = true;
      frame = requestAnimationFrame(tick);
    }
    function stopLoop() {
      running = false;
      cancelAnimationFrame(frame);
    }
    function onVisibility() {
      if (document.hidden) stopLoop();
      else startLoop();
    }

    if (reduceMotion) {
      renderer.render(scene, camera);
    } else {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.addEventListener('pointerleave', onPointerLeave);
      window.addEventListener('scroll', onScroll, { passive: true });
      document.addEventListener('visibilitychange', onVisibility);
      startLoop();
    }

    return () => {
      stopLoop();
      applyThemeRef.current = null;
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
      fieldGeometry.dispose();
      fieldMaterial.dispose();
      dustGeometry.dispose();
      dustMaterial.dispose();
      outerGeometry.dispose();
      innerGeometry.dispose();
      lineMaterial.dispose();
      innerMaterial.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  useEffect(() => {
    themeRef.current = theme;
    applyThemeRef.current?.(theme);
  }, [theme]);

  return <div ref={containerRef} className="scene-canvas" aria-hidden="true" />;
}
