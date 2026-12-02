"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import {
  classifyHydrologyState,
  readCssThemeColors,
  type SceneTokenPalette,
} from "./hydrology-state";

interface PaddyHydrologySceneProps {
  waterLevelCm: number;
  radarState?: "WET" | "DRY";
  reducedMotion: boolean;
  isActive: boolean;
}

function cmToWorldY(cm: number): number {
  const clamped = Math.max(-40, Math.min(10, cm));
  // 0 cm soil datum sits at y = 0.35; +10 cm -> 0.72; -40 cm -> -1.13
  return 0.35 + clamped * 0.037;
}

function WaterColumn({
  targetCm,
  palette,
  reducedMotion,
  isActive,
}: {
  targetCm: number;
  palette: SceneTokenPalette;
  reducedMotion: boolean;
  isActive: boolean;
}) {
  const columnRef = useRef<THREE.Mesh>(null);
  const surfaceRef = useRef<THREE.Mesh>(null);
  const shaderRef = useRef<THREE.ShaderMaterial>(null);
  const currentY = useRef<number>(cmToWorldY(targetCm));
  const invalidate = useThree((state) => state.invalidate);

  const classification = classifyHydrologyState(targetCm);
  const waterHex =
    classification.regime === "FLOODED"
      ? palette.accent
      : classification.regime === "SENSOR_FAULT"
      ? palette.errorFg
      : palette.brand;

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(waterHex) },
      uReduced: { value: reducedMotion ? 1.0 : 0.0 },
    }),
    [waterHex, reducedMotion]
  );

  useEffect(() => {
    invalidate();
  }, [targetCm, invalidate]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const goalY = cmToWorldY(targetCm);
    const diff = goalY - currentY.current;
    const settling = Math.abs(diff) > 0.002;

    if (reducedMotion) {
      currentY.current = goalY;
    } else if (settling) {
      currentY.current += diff * Math.min(1, delta * 6.5);
    } else {
      currentY.current = goalY;
    }

    const floorY = -1.18;
    const height = Math.max(0.06, currentY.current - floorY);

    if (columnRef.current) {
      columnRef.current.scale.y = height;
      columnRef.current.position.y = floorY + height / 2;
    }
    if (surfaceRef.current) {
      surfaceRef.current.position.y = floorY + height;
    }

    if (!reducedMotion && isActive && shaderRef.current) {
      shaderRef.current.uniforms.uTime.value = state.clock.elapsedTime;
      if (settling) {
        invalidate();
      }
    }
  });

  return (
    <group>
      <mesh ref={columnRef} position={[0, -0.4, 0]}>
        <boxGeometry args={[2.16, 1, 1.46]} />
        <meshStandardMaterial
          color={waterHex}
          transparent
          opacity={0.28}
          roughness={0.35}
        />
      </mesh>
      <mesh
        ref={surfaceRef}
        position={[0, cmToWorldY(targetCm), 0]}
        rotation-x={-Math.PI / 2}
      >
        <planeGeometry args={[2.16, 1.46, 24, 18]} />
        <shaderMaterial
          ref={shaderRef}
          transparent
          uniforms={uniforms}
          vertexShader={/* glsl */ `
            uniform float uTime;
            uniform float uReduced;
            varying vec2 vUv;
            varying float vElevation;
            void main() {
              vUv = uv;
              vec3 pos = position;
              if (uReduced < 0.5) {
                float waveA = sin(pos.x * 5.2 + uTime * 2.1) * 0.015;
                float waveB = cos(pos.y * 4.4 + uTime * 1.7) * 0.014;
                pos.z += waveA + waveB;
                vElevation = waveA + waveB;
              } else {
                vElevation = 0.0;
              }
              gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
            }
          `}
          fragmentShader={/* glsl */ `
            uniform vec3 uColor;
            varying vec2 vUv;
            varying float vElevation;
            void main() {
              float ring = smoothstep(0.08, 0.24, length(vUv - 0.5));
              float crest = clamp(vElevation * 16.0 + 0.5, 0.0, 1.0);
              vec3 tint = mix(uColor * 1.22, uColor * 0.96, ring) + crest * 0.08;
              gl_FragColor = vec4(tint, 0.54);
              #include <tonemapping_fragment>
              #include <colorspace_fragment>
            }
          `}
        />
      </mesh>
    </group>
  );
}

const BUBBLE_SEEDS: { x: number; z: number; phase: number; speed: number; radius: number }[] = [
  { x: -0.65, z: 0.25, phase: 0.0, speed: 0.42, radius: 0.044 },
  { x: -0.25, z: -0.2, phase: 1.4, speed: 0.36, radius: 0.036 },
  { x: 0.45, z: 0.3, phase: 2.3, speed: 0.48, radius: 0.048 },
  { x: 0.72, z: -0.28, phase: 3.1, speed: 0.39, radius: 0.038 },
  { x: -0.4, z: -0.34, phase: 0.8, speed: 0.44, radius: 0.034 },
];

function MethaneIndicators({
  waterLevelCm,
  palette,
  reducedMotion,
  isActive,
}: {
  waterLevelCm: number;
  palette: SceneTokenPalette;
  reducedMotion: boolean;
  isActive: boolean;
}) {
  const active = waterLevelCm > 0;
  const bubbleRefs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame((state) => {
    if (!active || reducedMotion || !isActive) return;
    const t = state.clock.elapsedTime;
    const surfaceY = cmToWorldY(waterLevelCm) + 0.42;

    for (let i = 0; i < BUBBLE_SEEDS.length; i++) {
      const mesh = bubbleRefs.current[i];
      if (!mesh) continue;
      const seed = BUBBLE_SEEDS[i];
      const cycle = ((t * seed.speed + seed.phase) % 1.0);
      mesh.position.y = 0.28 + cycle * Math.max(0.28, surfaceY - 0.28);
      mesh.position.x = seed.x + Math.sin(t * 2.1 + seed.phase) * 0.035;
      const s = 0.75 + Math.sin(cycle * Math.PI) * 0.45;
      mesh.scale.setScalar(s);
    }
  });

  if (!active) return null;

  return (
    <group>
      {BUBBLE_SEEDS.map((seed, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            bubbleRefs.current[idx] = el;
          }}
          position={[seed.x, 0.56, seed.z]}
        >
          <sphereGeometry args={[seed.radius, 12, 12]} />
          <meshStandardMaterial
            color={palette.accent}
            roughness={0.25}
            transparent
            opacity={0.85}
          />
        </mesh>
      ))}
    </group>
  );
}

function RadarSweepRing({
  radarState,
  palette,
  reducedMotion,
  isActive,
}: {
  radarState?: "WET" | "DRY";
  palette: SceneTokenPalette;
  reducedMotion: boolean;
  isActive: boolean;
}) {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!radarState || reducedMotion || !isActive || !ringRef.current) return;
    const t = state.clock.elapsedTime;
    const cycle = (t * 0.35) % 1.0;
    ringRef.current.position.y = 0.92 - cycle * 1.1;
    const pulseScale = 0.94 + Math.sin(cycle * Math.PI) * 0.1;
    ringRef.current.scale.set(pulseScale, pulseScale, 1);
  });

  if (!radarState) return null;

  const sweepHex = radarState === "WET" ? palette.accent : palette.brand;

  return (
    <mesh ref={ringRef} position={[0, 0.72, 0]} rotation-x={Math.PI / 2}>
      <torusGeometry args={[1.18, 0.012, 8, 48]} />
      <meshBasicMaterial color={sweepHex} transparent opacity={0.42} />
    </mesh>
  );
}

function PaddyCutawayGroup({
  waterLevelCm,
  radarState,
  palette,
  reducedMotion,
  isActive,
}: {
  waterLevelCm: number;
  radarState?: "WET" | "DRY";
  palette: SceneTokenPalette;
  reducedMotion: boolean;
  isActive: boolean;
}) {
  const thresholdY = cmToWorldY(-15);
  const soilDatumY = cmToWorldY(0);
  const stemsGroupRef = useRef<THREE.Group>(null);
  const beaconRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (reducedMotion || !isActive) return;
    const t = state.clock.elapsedTime;
    if (stemsGroupRef.current) {
      stemsGroupRef.current.rotation.z = Math.sin(t * 1.35) * 0.025;
      stemsGroupRef.current.rotation.x = Math.cos(t * 1.05) * 0.015;
    }
    if (beaconRef.current) {
      const pulse = 1 + Math.sin(t * 3.0) * 0.14;
      beaconRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <group position={[0, 0.15, 0]}>
      {/* Deep Anaerobic Clay Base (-15 cm to -40 cm) */}
      <mesh position={[0, -0.7, 0]} receiveShadow>
        <boxGeometry args={[2.2, 0.96, 1.5]} />
        <meshStandardMaterial color={palette.muted} roughness={0.92} />
      </mesh>

      {/* Root-Zone Aerobic Loam (0 cm to -15 cm) */}
      <mesh position={[0, 0.065, 0]} receiveShadow>
        <boxGeometry args={[2.2, 0.56, 1.5]} />
        <meshStandardMaterial color={palette.brandMuted} roughness={0.85} />
      </mesh>

      {/* Glass Cutaway Containment Frame */}
      <mesh position={[0, -0.22, 0]}>
        <boxGeometry args={[2.22, 1.94, 1.52]} />
        <meshStandardMaterial
          color={palette.border}
          wireframe
          transparent
          opacity={0.55}
        />
      </mesh>

      {/* -15 cm AWD Threshold Collar */}
      <mesh position={[0, thresholdY, 0]}>
        <boxGeometry args={[2.26, 0.025, 1.56]} />
        <meshStandardMaterial color={palette.brand} roughness={0.4} />
      </mesh>

      {/* 0 cm Soil Datum Collar */}
      <mesh position={[0, soilDatumY, 0]}>
        <boxGeometry args={[2.24, 0.015, 1.54]} />
        <meshStandardMaterial color={palette.foreground} roughness={0.6} />
      </mesh>

      {/* Perforated Pani Pipe */}
      <group position={[0, -0.1, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.16, 0.16, 1.95, 24]} />
          <meshStandardMaterial
            color={palette.card}
            transparent
            opacity={0.65}
            roughness={0.25}
          />
        </mesh>
        {/* Top IoT Piezometer Cap */}
        <mesh position={[0, 1.02, 0]} castShadow>
          <cylinderGeometry args={[0.21, 0.21, 0.14, 24]} />
          <meshStandardMaterial color={palette.brand} roughness={0.35} />
        </mesh>
        {/* Telemetry Node Indicator */}
        <mesh ref={beaconRef} position={[0, 1.12, 0]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshStandardMaterial
            color={radarState === "WET" ? palette.accent : palette.brand}
            roughness={0.2}
          />
        </mesh>
      </group>

      {/* Rice Stems (Gentle breeze sway in root zone) */}
      <group ref={stemsGroupRef}>
        {[
          [-0.7, 0.55, 0.35],
          [-0.55, 0.52, -0.35],
          [0.62, 0.56, 0.32],
          [0.75, 0.5, -0.25],
        ].map(([x, y, z], idx) => (
          <mesh key={idx} position={[x, y, z]}>
            <cylinderGeometry args={[0.025, 0.035, 0.45, 8]} />
            <meshStandardMaterial color={palette.brand} roughness={0.7} />
          </mesh>
        ))}
      </group>

      <WaterColumn
        targetCm={waterLevelCm}
        palette={palette}
        reducedMotion={reducedMotion}
        isActive={isActive}
      />

      <MethaneIndicators
        waterLevelCm={waterLevelCm}
        palette={palette}
        reducedMotion={reducedMotion}
        isActive={isActive}
      />

      <RadarSweepRing
        radarState={radarState}
        palette={palette}
        reducedMotion={reducedMotion}
        isActive={isActive}
      />
    </group>
  );
}

export function PaddyHydrologyScene({
  waterLevelCm,
  radarState,
  reducedMotion,
  isActive,
}: PaddyHydrologySceneProps) {
  const palette = useMemo(() => readCssThemeColors(), []);
  const shouldAnimate = isActive && !reducedMotion;

  return (
    <Canvas
      frameloop={shouldAnimate ? "always" : "demand"}
      dpr={[1, 1.5]}
      camera={{ position: [3.0, 2.0, 3.4], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      aria-label="Interactive 3D AWD Paddy Hydrology and Pani Pipe Cutaway"
    >
      <ambientLight intensity={0.75} />
      <hemisphereLight args={[palette.card, palette.muted, 0.65]} />
      <directionalLight position={[4, 6, 4]} intensity={1.15} />
      <PaddyCutawayGroup
        waterLevelCm={waterLevelCm}
        radarState={radarState}
        palette={palette}
        reducedMotion={reducedMotion}
        isActive={isActive}
      />
      <OrbitControls
        makeDefault
        enablePan={false}
        enableZoom={false}
        enableDamping
        dampingFactor={0.08}
        autoRotate={shouldAnimate}
        autoRotateSpeed={0.45}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 2.15}
      />
    </Canvas>
  );
}
