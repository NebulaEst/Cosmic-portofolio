"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

const planetVertexShader = `
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec3 vViewDir;

  void main() {
    vNormal = normalize(normalMatrix * normal);
    vPosition = position;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const planetFragmentShader = `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec3 vViewDir;

  void main() {
    float fresnel = pow(1.0 - max(dot(vNormal, vViewDir), 0.0), 2.4);
    float band = sin(vPosition.y * 4.5 + uTime * 0.55) * 0.5 + 0.5;
    float wave = cos(vPosition.x * 3.5 - uTime * 0.4) * 0.5 + 0.5;

    vec3 abyss = vec3(0.008, 0.153, 0.231);
    vec3 eclipse = vec3(0.275, 0.157, 0.427);
    vec3 cosmos = vec3(0.388, 0.510, 0.769);
    vec3 amethyst = vec3(0.769, 0.486, 0.839);

    vec3 base = mix(abyss, eclipse, band * 0.85 + 0.15);
    base = mix(base, cosmos, wave * 0.35);
    vec3 rim = mix(cosmos, amethyst, fresnel);
    vec3 finalCol = mix(base, rim, fresnel * 0.9);

    gl_FragColor = vec4(finalCol, 1.0);
  }
`;

function CelestialCore({ pointerRef, scrollRef, reducedMotion }) {
  const groupRef = useRef(null);
  const shaderRef = useRef(null);
  const ring1Ref = useRef(null);
  const ring2Ref = useRef(null);
  const moon1Ref = useRef(null);
  const moon2Ref = useRef(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
    }),
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (shaderRef.current && !reducedMotion) {
      shaderRef.current.uniforms.uTime.value += delta;
    }

    if (groupRef.current && !reducedMotion) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointerRef.current.x * 0.45 + scrollRef.current * 1.4,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointerRef.current.y * 0.28,
        0.05
      );
    }

    if (!reducedMotion) {
      if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.24;
      if (ring2Ref.current) ring2Ref.current.rotation.z -= delta * 0.18;
      if (moon1Ref.current) {
        moon1Ref.current.position.set(
          Math.cos(t * 0.8) * 1.88,
          Math.sin(t * 0.8) * 0.4,
          Math.sin(t * 0.8) * 1.88
        );
      }
      if (moon2Ref.current) {
        moon2Ref.current.position.set(
          Math.cos(-t * 0.55 + 1.8) * 2.18,
          Math.cos(-t * 0.55) * 0.8,
          Math.sin(-t * 0.55 + 1.8) * 2.18
        );
      }
    }
  });

  return (
    <Float speed={reducedMotion ? 0 : 1.6} rotationIntensity={0.14} floatIntensity={0.22}>
      <group ref={groupRef}>
        {/* Main Eclipse Shader Sphere */}
        <mesh>
          <sphereGeometry args={[1.12, 64, 64]} />
          <shaderMaterial
            ref={shaderRef}
            vertexShader={planetVertexShader}
            fragmentShader={planetFragmentShader}
            uniforms={uniforms}
          />
        </mesh>

        {/* Subtle Inner Atmosphere Shell */}
        <mesh scale={1.18}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshBasicMaterial
            color="#C47CD6"
            transparent
            opacity={0.08}
            side={THREE.BackSide}
          />
        </mesh>

        {/* Outer Orbital Ring */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 2.6, 0.28, 0]}>
          <torusGeometry args={[1.88, 0.015, 16, 120]} />
          <meshStandardMaterial
            color="#C47CD6"
            emissive="#C47CD6"
            emissiveIntensity={0.65}
            roughness={0.25}
          />
        </mesh>

        {/* Inner Counter-Orbital Ring */}
        <mesh ref={ring2Ref} rotation={[-Math.PI / 3.1, -0.42, 0.4]}>
          <torusGeometry args={[1.56, 0.012, 16, 100]} />
          <meshStandardMaterial
            color="#6382C4"
            emissive="#6382C4"
            emissiveIntensity={0.55}
            roughness={0.3}
          />
        </mesh>

        {/* Orbiting Amethyst Node */}
        <mesh ref={moon1Ref} position={[1.88, 0, 0]}>
          <octahedronGeometry args={[0.1, 0]} />
          <meshStandardMaterial
            color="#C47CD6"
            emissive="#C47CD6"
            emissiveIntensity={1.2}
          />
        </mesh>

        {/* Orbiting Comet Satellite */}
        <mesh ref={moon2Ref} position={[-2.0, 0.45, 0.55]}>
          <sphereGeometry args={[0.075, 24, 24]} />
          <meshStandardMaterial
            color="#EBF7FF"
            emissive="#6382C4"
            emissiveIntensity={0.9}
          />
        </mesh>
      </group>
    </Float>
  );
}

export default function HeroOrbital3D({ dragHint }) {
  const pointerRef = useRef(new THREE.Vector2(0, 0));
  const scrollRef = useRef(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(media.matches);
    const onMedia = (e) => setReducedMotion(e.matches);
    media.addEventListener("change", onMedia);

    const onPointerMove = (e) => {
      pointerRef.current.set(
        (e.clientX / window.innerWidth) * 2 - 1,
        -(e.clientY / window.innerHeight) * 2 + 1
      );
    };
    const onScroll = () => {
      scrollRef.current = Math.min(window.scrollY / 900, 1.5);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      media.removeEventListener("change", onMedia);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="relative w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[460px] flex flex-col items-center gap-gutter-sm">
      <div className="relative w-full aspect-square flex items-center justify-center">
        {/* Ambient Radial Glow */}
        <div
          className="absolute inset-8 rounded-full bg-eclipse/45 blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div className="w-full h-full cursor-grab active:cursor-grabbing">
          <Canvas
            dpr={[1, 1.75]}
            camera={{ position: [0, 0.35, 7.6], fov: 42 }}
            gl={{ antialias: true, alpha: true }}
          >
            <ambientLight intensity={0.65} />
            <pointLight position={[4, 3, 4]} intensity={2.2} color="#C47CD6" />
            <pointLight position={[-4, -2, 3]} intensity={1.4} color="#6382C4" />
            <CelestialCore
              pointerRef={pointerRef}
              scrollRef={scrollRef}
              reducedMotion={reducedMotion}
            />
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              enableDamping
              dampingFactor={0.06}
              rotateSpeed={0.65}
            />
          </Canvas>
        </div>
      </div>
      {dragHint && (
        <span className="pointer-events-none px-3 py-1 rounded-full bg-abyss/80 border border-cosmos/30 font-label text-label-sm text-nebula/80">
          {dragHint}
        </span>
      )}
    </div>
  );
}
