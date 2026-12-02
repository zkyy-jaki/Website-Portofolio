import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export const STACK_PALETTE = {
  background: '#0b0e14',
  cyan: '#2dd4bf',
  amber: '#f59e0b',
  glass: '#111824',
} as const;

const LAYER_WIDTH = 2.5;
const LAYER_DEPTH = 2.5;
const LAYER_THICKNESS = 0.045;
const LAYER_Y_POSITIONS = [-1.05, 0, 1.05] as const;

const CONNECTOR_COORDS: ReadonlyArray<readonly [number, number]> = [
  [-0.78, -0.78],
  [0.78, -0.78],
  [0.0, 0.0],
  [-0.78, 0.78],
  [0.78, 0.78],
];

interface PacketSpec {
  x: number;
  z: number;
  speed: number;
  phase: number;
  direction: 1 | -1;
  color: string;
}

const PACKET_SPECS: readonly PacketSpec[] = [
  { x: -0.78, z: -0.78, speed: 0.38, phase: 0.0, direction: 1, color: STACK_PALETTE.cyan },
  { x: 0.78, z: -0.78, speed: 0.32, phase: 0.45, direction: 1, color: STACK_PALETTE.amber },
  { x: 0.0, z: 0.0, speed: 0.44, phase: 0.2, direction: 1, color: STACK_PALETTE.cyan },
  { x: 0.0, z: 0.0, speed: 0.36, phase: 0.72, direction: -1, color: STACK_PALETTE.amber },
  { x: -0.78, z: 0.78, speed: 0.3, phase: 0.6, direction: 1, color: STACK_PALETTE.cyan },
  { x: 0.78, z: 0.78, speed: 0.4, phase: 0.15, direction: -1, color: STACK_PALETTE.cyan },
];

interface LayerPlaneProps {
  y: number;
  glassOpacity: number;
}

function createGridGeometry(width: number, depth: number, divisions: number): THREE.BufferGeometry {
  const points: number[] = [];
  const halfW = width / 2;
  const halfD = depth / 2;

  for (let i = 1; i < divisions; i += 1) {
    const t = -0.5 + i / divisions;
    const x = t * width;
    const z = t * depth;
    points.push(x, 0, -halfD, x, 0, halfD);
    points.push(-halfW, 0, z, halfW, 0, z);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  return geometry;
}

function LayerPlane({ y, glassOpacity }: LayerPlaneProps) {
  const resources = useMemo(() => {
    const boxGeo = new THREE.BoxGeometry(LAYER_WIDTH, LAYER_THICKNESS, LAYER_DEPTH);
    const edgesGeo = new THREE.EdgesGeometry(boxGeo);
    const gridGeo = createGridGeometry(LAYER_WIDTH, LAYER_DEPTH, 6);
    const nodeGeo = new THREE.SphereGeometry(0.042, 12, 12);

    const glassMat = new THREE.MeshStandardMaterial({
      color: STACK_PALETTE.glass,
      transparent: true,
      opacity: glassOpacity,
      roughness: 0.35,
      metalness: 0.2,
      depthWrite: false,
    });

    const edgeMat = new THREE.LineBasicMaterial({
      color: STACK_PALETTE.cyan,
      transparent: true,
      opacity: 0.78,
    });

    const gridMat = new THREE.LineBasicMaterial({
      color: STACK_PALETTE.cyan,
      transparent: true,
      opacity: 0.16,
    });

    const nodeMat = new THREE.MeshBasicMaterial({
      color: STACK_PALETTE.amber,
    });

    return { boxGeo, edgesGeo, gridGeo, nodeGeo, glassMat, edgeMat, gridMat, nodeMat };
  }, [glassOpacity]);

  useEffect(() => {
    return () => {
      resources.boxGeo.dispose();
      resources.edgesGeo.dispose();
      resources.gridGeo.dispose();
      resources.nodeGeo.dispose();
      resources.glassMat.dispose();
      resources.edgeMat.dispose();
      resources.gridMat.dispose();
      resources.nodeMat.dispose();
    };
  }, [resources]);

  const halfW = LAYER_WIDTH / 2;
  const halfD = LAYER_DEPTH / 2;
  const corners: ReadonlyArray<readonly [number, number]> = [
    [-halfW, -halfD],
    [halfW, -halfD],
    [-halfW, halfD],
    [halfW, halfD],
  ];

  return (
    <group position={[0, y, 0]}>
      <mesh geometry={resources.boxGeo} material={resources.glassMat} />
      <lineSegments geometry={resources.edgesGeo} material={resources.edgeMat} />
      <lineSegments
        position={[0, LAYER_THICKNESS / 2 + 0.002, 0]}
        geometry={resources.gridGeo}
        material={resources.gridMat}
      />
      {corners.map(([cx, cz], idx) => (
        <mesh
          key={idx}
          position={[cx, 0, cz]}
          geometry={resources.nodeGeo}
          material={resources.nodeMat}
        />
      ))}
    </group>
  );
}

function TelemetryConnectors({ animate }: { animate: boolean }) {
  const packetRefs = useRef<Array<THREE.Mesh | null>>([]);

  const resources = useMemo(() => {
    const minY = LAYER_Y_POSITIONS[0];
    const maxY = LAYER_Y_POSITIONS[LAYER_Y_POSITIONS.length - 1];
    const linePoints: number[] = [];

    for (const [x, z] of CONNECTOR_COORDS) {
      linePoints.push(x, minY, z, x, maxY, z);
    }

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePoints, 3));

    const lineMat = new THREE.LineBasicMaterial({
      color: STACK_PALETTE.cyan,
      transparent: true,
      opacity: 0.24,
    });

    const packetGeo = new THREE.SphereGeometry(0.048, 12, 12);
    const cyanPacketMat = new THREE.MeshBasicMaterial({ color: STACK_PALETTE.cyan });
    const amberPacketMat = new THREE.MeshBasicMaterial({ color: STACK_PALETTE.amber });

    return { lineGeo, lineMat, packetGeo, cyanPacketMat, amberPacketMat, minY, maxY };
  }, []);

  useEffect(() => {
    return () => {
      resources.lineGeo.dispose();
      resources.lineMat.dispose();
      resources.packetGeo.dispose();
      resources.cyanPacketMat.dispose();
      resources.amberPacketMat.dispose();
    };
  }, [resources]);

  useFrame(({ clock }) => {
    if (!animate) return;
    const elapsed = clock.getElapsedTime();
    const span = resources.maxY - resources.minY;

    PACKET_SPECS.forEach((spec, index) => {
      const mesh = packetRefs.current[index];
      if (!mesh) return;
      const raw = (elapsed * spec.speed + spec.phase) % 1;
      const progress = spec.direction === 1 ? raw : 1 - raw;
      mesh.position.y = resources.minY + progress * span;
    });
  });

  return (
    <group>
      <lineSegments geometry={resources.lineGeo} material={resources.lineMat} />
      {PACKET_SPECS.map((spec, index) => {
        const initialY =
          resources.minY + spec.phase * (resources.maxY - resources.minY);
        const mat =
          spec.color === STACK_PALETTE.amber
            ? resources.amberPacketMat
            : resources.cyanPacketMat;
        return (
          <mesh
            key={index}
            ref={(el) => {
              packetRefs.current[index] = el;
            }}
            position={[spec.x, initialY, spec.z]}
            geometry={resources.packetGeo}
            material={mat}
          />
        );
      })}
    </group>
  );
}

interface StackRigProps {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  animate: boolean;
}

const BASE_ROTATION_X = 0.54;
const BASE_ROTATION_Y = -0.66;

function StackRig({ pointerRef, animate }: StackRigProps) {
  const rigRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const group = rigRef.current;
    if (!group) return;

    const targetX = BASE_ROTATION_X + pointerRef.current.y * 0.12;
    const targetY = BASE_ROTATION_Y + pointerRef.current.x * 0.16;

    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetX, 0.06);
    group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, targetY, 0.06);

    if (animate) {
      group.position.y = Math.sin(clock.getElapsedTime() * 1.1) * 0.07;
    }
  });

  return (
    <group ref={rigRef} rotation={[BASE_ROTATION_X, BASE_ROTATION_Y, 0]}>
      <LayerPlane y={LAYER_Y_POSITIONS[0]} glassOpacity={0.28} />
      <LayerPlane y={LAYER_Y_POSITIONS[1]} glassOpacity={0.24} />
      <LayerPlane y={LAYER_Y_POSITIONS[2]} glassOpacity={0.22} />
      <TelemetryConnectors animate={animate} />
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
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export function ArchitectureStack3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [webglReady] = useState(() => canUseWebGL());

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
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    pointerRef.current = { x: nx, y: ny };
  };

  const handlePointerLeave = () => {
    pointerRef.current = { x: 0, y: 0 };
  };

  const shouldAnimate = isVisible && !prefersReducedMotion;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full h-[320px] sm:h-[380px] lg:h-[420px] select-none"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(circle at 46% 42%, rgba(45, 212, 191, 0.065), transparent 56%), radial-gradient(circle at 60% 62%, rgba(245, 158, 11, 0.055), transparent 58%)',
          filter: 'blur(44px)',
        }}
      />

      {webglReady ? (
        <Canvas
          dpr={[1, 2]}
          frameloop={shouldAnimate ? 'always' : 'demand'}
          camera={{ position: [0, 0.15, 6.2], fov: 36 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.65} />
          <directionalLight position={[4, 6, 4]} intensity={0.85} color="#e2e8f0" />
          <pointLight position={[-3, -2, 3]} intensity={0.4} color={STACK_PALETTE.cyan} />
          <StackRig pointerRef={pointerRef} animate={shouldAnimate} />
        </Canvas>
      ) : (
        <div className="w-full h-full" />
      )}
    </div>
  );
}
