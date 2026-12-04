import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export const WAVE_PALETTE = {
  base: '#0E1116',
  valley: '#16202E',
  teal: '#38B2AC',
  amber: '#E8A838',
} as const;

const TERRAIN_WIDTH = 42;
const TERRAIN_DEPTH = 30;
const TERRAIN_SEGMENTS_X = 96;
const TERRAIN_SEGMENTS_Z = 68;
const NODE_SEGMENTS_X = 48;
const NODE_SEGMENTS_Z = 34;

const SHARED_WAVE_GLSL = /* glsl */ `
float computeElevation(vec2 p, float time, float scrollOffset, vec2 pointerPos, float pointerStrength, out float pointerWake) {
  vec2 q = p + vec2(0.0, scrollOffset * 3.8);

  // Primary directional swells
  float w1 = sin(q.x * 0.24 + time * 0.42) * cos(q.y * 0.28 - time * 0.31);
  float w2 = sin((q.x * 0.36 - q.y * 0.22) + time * 0.28) * 0.62;
  float w3 = cos((q.x * 0.14 + q.y * 0.44) - time * 0.22) * 0.48;

  // Ridged topographic fold for crisp elevation crests
  float ridgeRaw = sin(q.x * 0.19 - q.y * 0.33 + time * 0.18);
  float ridge = (1.0 - abs(ridgeRaw)) * 0.55;

  // Fine secondary harmonic detail
  float detail = sin(q.x * 0.72 + q.y * 0.58 + time * 0.55) * 0.14;

  // Localized Gaussian cursor ripple projected onto terrain plane
  vec2 delta = p - pointerPos;
  float distSq = dot(delta, delta);
  float gaussian = exp(-distSq * 0.048) * pointerStrength;
  float ripple = cos(sqrt(distSq) * 1.15 - time * 2.4) * 0.28 + 0.72;
  pointerWake = gaussian;

  float baseHeight = (w1 * 0.85 + w2 + w3 + ridge + detail) * 0.92;
  return baseHeight + gaussian * ripple * 1.15;
}
`;

const TERRAIN_VERTEX_SHADER = /* glsl */ `
uniform float uTime;
uniform float uScroll;
uniform vec2 uPointer;
uniform float uPointerStrength;

varying float vElevation;
varying float vPointerWake;
varying vec2 vPlanePos;
varying float vDepthFactor;

${SHARED_WAVE_GLSL}

void main() {
  vec3 pos = position;
  float wake = 0.0;
  float elevation = computeElevation(pos.xy, uTime, uScroll, uPointer, uPointerStrength, wake);
  pos.z += elevation;

  vElevation = elevation;
  vPointerWake = wake;
  vPlanePos = pos.xy;

  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  vDepthFactor = clamp((-mvPosition.z - 5.0) / 26.0, 0.0, 1.0);

  gl_Position = projectionMatrix * mvPosition;
}
`;

const TERRAIN_FRAGMENT_SHADER = /* glsl */ `
uniform vec3 uValleyColor;
uniform vec3 uTealColor;
uniform vec3 uAmberColor;

varying float vElevation;
varying float vPointerWake;
varying vec2 vPlanePos;
varying float vDepthFactor;

void main() {
  // Normalize elevation roughly from [-1.6, 2.2] -> [0.0, 1.0]
  float h = clamp((vElevation + 1.45) / 3.35, 0.0, 1.0);

  // Subtle topographic contour strata bands along elevation
  float contourFreq = fract(h * 7.0);
  float contourLine = 1.0 - smoothstep(0.0, 0.11, min(contourFreq, 1.0 - contourFreq));

  // Disciplined dual-tone grading: quiet slate valleys -> mineral teal slopes -> amber crests
  vec3 slopeColor = mix(uValleyColor, uTealColor, smoothstep(0.18, 0.68, h));
  float crestFactor = smoothstep(0.64, 0.96, h);
  vec3 finalColor = mix(slopeColor, uAmberColor, clamp(crestFactor + vPointerWake * 0.42, 0.0, 1.0));

  // Crisp contour accent without bloom/muddy glow
  finalColor = mix(finalColor, uAmberColor, contourLine * 0.22 * smoothstep(0.35, 0.9, h));

  // Smooth radial edge fade so terrain dissolves naturally into #0E1116
  vec2 normPos = vPlanePos / vec2(21.0, 15.0);
  float radialDist = length(normPos);
  float edgeFade = 1.0 - smoothstep(0.52, 1.0, radialDist);

  // Horizon atmospheric fade
  float depthFade = 1.0 - smoothstep(0.55, 1.0, vDepthFactor);

  // Balanced visibility: calm in valleys, crisp on teal slopes & amber crests
  float baseAlpha = mix(0.14, 0.54, smoothstep(0.15, 0.88, h));
  float alpha = (baseAlpha + contourLine * 0.1 + vPointerWake * 0.2) * edgeFade * depthFade;

  if (alpha < 0.01) discard;
  gl_FragColor = vec4(finalColor, clamp(alpha, 0.0, 0.78));
}
`;

const NODE_VERTEX_SHADER = /* glsl */ `
uniform float uTime;
uniform float uScroll;
uniform vec2 uPointer;
uniform float uPointerStrength;
uniform float uPixelRatio;

varying float vElevationNorm;
varying float vPointerWake;
varying float vEdgeFade;

${SHARED_WAVE_GLSL}

void main() {
  vec3 pos = position;
  float wake = 0.0;
  float elevation = computeElevation(pos.xy, uTime, uScroll, uPointer, uPointerStrength, wake);
  pos.z += elevation + 0.03;

  float h = clamp((elevation + 1.45) / 3.35, 0.0, 1.0);
  vElevationNorm = h;
  vPointerWake = wake;

  vec2 normPos = pos.xy / vec2(21.0, 15.0);
  vEdgeFade = 1.0 - smoothstep(0.45, 0.95, length(normPos));

  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mvPosition;

  // Only show crisp survey markers near crests or cursor wake
  float visibility = smoothstep(0.56, 0.88, h) + wake * 0.65;
  float pointSize = (2.1 + visibility * 2.2) * uPixelRatio * (14.0 / max(-mvPosition.z, 2.0));
  gl_PointSize = clamp(pointSize * step(0.08, visibility), 0.0, 7.5);
}
`;

const NODE_FRAGMENT_SHADER = /* glsl */ `
uniform vec3 uTealColor;
uniform vec3 uAmberColor;

varying float vElevationNorm;
varying float vPointerWake;
varying float vEdgeFade;

void main() {
  vec2 centered = gl_PointCoord - vec2(0.5);
  float dist = length(centered);
  if (dist > 0.5) discard;

  // Crisp antialiased dot without blurry halo
  float dotMask = 1.0 - smoothstep(0.32, 0.5, dist);
  float crestMix = smoothstep(0.68, 0.92, vElevationNorm) + vPointerWake * 0.45;
  vec3 color = mix(uTealColor, uAmberColor, clamp(crestMix, 0.0, 1.0));

  float crestAlpha = smoothstep(0.56, 0.86, vElevationNorm) * 0.62 + vPointerWake * 0.35;
  float alpha = dotMask * crestAlpha * vEdgeFade;

  if (alpha < 0.02) discard;
  gl_FragColor = vec4(color, clamp(alpha, 0.0, 0.82));
}
`;

interface InteractiveStateRef {
  targetPointerX: number;
  targetPointerY: number;
  pointerX: number;
  pointerY: number;
  targetPointerStrength: number;
  pointerStrength: number;
  targetScroll: number;
  scroll: number;
}

interface TopographicSceneProps {
  interactiveRef: React.MutableRefObject<InteractiveStateRef>;
  animate: boolean;
}

function TopographicScene({ interactiveRef, animate }: TopographicSceneProps) {
  const { camera, gl } = useThree();
  const timeRef = useRef(1.8);

  const resources = useMemo(() => {
    const terrainGeo = new THREE.PlaneGeometry(
      TERRAIN_WIDTH,
      TERRAIN_DEPTH,
      TERRAIN_SEGMENTS_X,
      TERRAIN_SEGMENTS_Z
    );

    const nodeGeo = new THREE.PlaneGeometry(
      TERRAIN_WIDTH,
      TERRAIN_DEPTH,
      NODE_SEGMENTS_X,
      NODE_SEGMENTS_Z
    );

    const valleyColor = new THREE.Color(WAVE_PALETTE.valley);
    const tealColor = new THREE.Color(WAVE_PALETTE.teal);
    const amberColor = new THREE.Color(WAVE_PALETTE.amber);

    const terrainMat = new THREE.ShaderMaterial({
      vertexShader: TERRAIN_VERTEX_SHADER,
      fragmentShader: TERRAIN_FRAGMENT_SHADER,
      wireframe: true,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 1.8 },
        uScroll: { value: 0 },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uPointerStrength: { value: 0 },
        uValleyColor: { value: valleyColor },
        uTealColor: { value: tealColor },
        uAmberColor: { value: amberColor },
      },
    });

    const nodeMat = new THREE.ShaderMaterial({
      vertexShader: NODE_VERTEX_SHADER,
      fragmentShader: NODE_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 1.8 },
        uScroll: { value: 0 },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uPointerStrength: { value: 0 },
        uPixelRatio: { value: Math.min(gl.getPixelRatio(), 1.5) },
        uTealColor: { value: tealColor },
        uAmberColor: { value: amberColor },
      },
    });

    return { terrainGeo, nodeGeo, terrainMat, nodeMat };
  }, [gl]);

  useEffect(() => {
    return () => {
      resources.terrainGeo.dispose();
      resources.nodeGeo.dispose();
      resources.terrainMat.dispose();
      resources.nodeMat.dispose();
    };
  }, [resources]);

  useFrame((_, delta) => {
    const state = interactiveRef.current;

    // Smooth pointer & scroll damping
    state.pointerX = THREE.MathUtils.lerp(state.pointerX, state.targetPointerX, 0.055);
    state.pointerY = THREE.MathUtils.lerp(state.pointerY, state.targetPointerY, 0.055);
    state.pointerStrength = THREE.MathUtils.lerp(
      state.pointerStrength,
      state.targetPointerStrength,
      0.06
    );
    state.scroll = THREE.MathUtils.lerp(state.scroll, state.targetScroll, 0.065);

    if (animate) {
      timeRef.current += Math.min(delta, 0.05);
    }

    // Project normalized cursor [-1, 1] into terrain plane coordinates
    const planePointerX = state.pointerX * 11.5;
    const planePointerY = -state.pointerY * 7.5;

    resources.terrainMat.uniforms.uTime.value = timeRef.current;
    resources.terrainMat.uniforms.uScroll.value = state.scroll;
    resources.terrainMat.uniforms.uPointer.value.set(planePointerX, planePointerY);
    resources.terrainMat.uniforms.uPointerStrength.value = state.pointerStrength;

    resources.nodeMat.uniforms.uTime.value = timeRef.current;
    resources.nodeMat.uniforms.uScroll.value = state.scroll;
    resources.nodeMat.uniforms.uPointer.value.set(planePointerX, planePointerY);
    resources.nodeMat.uniforms.uPointerStrength.value = state.pointerStrength;

    // Subtle camera parallax driven by scroll progress + pointer position
    const targetCamX = state.pointerX * 0.65;
    const targetCamY = 4.2 - state.scroll * 1.15 - state.pointerY * 0.35;
    const targetCamZ = 12.6 - state.scroll * 1.9;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.05);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.05);
    camera.lookAt(state.pointerX * 0.4, -1.6 - state.scroll * 0.45, -1.2);
  });

  return (
    <group position={[0, -2.35, -1.5]} rotation={[-Math.PI * 0.42, 0, 0]}>
      <mesh geometry={resources.terrainGeo} material={resources.terrainMat} />
      <points geometry={resources.nodeGeo} material={resources.nodeMat} />
    </group>
  );
}

function canUseWebGL(): boolean {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return false;
  }
  if (/jsdom/i.test(navigator.userAgent)) {
    return false;
  }
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') ||
          canvas.getContext('webgl') ||
          canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export function TopographicWaveBackground() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [webglReady] = useState(() => canUseWebGL());

  const interactiveRef = useRef<InteractiveStateRef>({
    targetPointerX: 0,
    targetPointerY: 0,
    pointerX: 0,
    pointerY: 0,
    targetPointerStrength: 0,
    pointerStrength: 0,
    targetScroll: 0,
    scroll: 0,
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const handleVisibility = () => {
      setIsTabVisible(!document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion) return;

    const handlePointerMove = (event: PointerEvent) => {
      const width = window.innerWidth || 1;
      const height = window.innerHeight || 1;
      interactiveRef.current.targetPointerX = (event.clientX / width) * 2 - 1;
      interactiveRef.current.targetPointerY = (event.clientY / height) * 2 - 1;
      interactiveRef.current.targetPointerStrength = 1;
    };

    const handlePointerLeave = () => {
      interactiveRef.current.targetPointerX = 0;
      interactiveRef.current.targetPointerY = 0;
      interactiveRef.current.targetPointerStrength = 0;
    };

    const handleScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      interactiveRef.current.targetScroll = Math.min(
        Math.max(window.scrollY / maxScroll, 0),
        1
      );
    };

    handleScroll();
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [prefersReducedMotion]);

  const shouldAnimate = isTabVisible && !prefersReducedMotion;

  return (
    <div
      aria-hidden="true"
      data-testid="topographic-wave-bg"
      data-reduced-motion={prefersReducedMotion ? 'true' : 'false'}
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-canvas select-none"
    >
      {webglReady ? (
        <Canvas
          dpr={[1, 1.5]}
          frameloop={shouldAnimate ? 'always' : 'demand'}
          camera={{ position: [0, 4.2, 12.6], fov: 46, near: 0.1, far: 80 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
          className="h-full w-full"
        >
          <TopographicScene
            interactiveRef={interactiveRef}
            animate={shouldAnimate}
          />
        </Canvas>
      ) : (
        <div
          className="h-full w-full"
          style={{
            background:
              'radial-gradient(ellipse 80% 55% at 50% 72%, rgba(56, 178, 172, 0.09), transparent 68%), radial-gradient(ellipse 50% 40% at 74% 32%, rgba(232, 168, 56, 0.06), transparent 62%), #0E1116',
          }}
        />
      )}

      {/* Subtle readability shield: keeps headline and body text razor-sharp while letting ridges breathe */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 90% 80% at 50% 42%, rgba(14, 17, 22, 0.18) 0%, rgba(14, 17, 22, 0.62) 72%, rgba(10, 13, 18, 0.86) 100%)',
        }}
      />
    </div>
  );
}
