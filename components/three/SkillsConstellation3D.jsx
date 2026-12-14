"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function ConstellationGyro({ activeIndex, domainCount, reducedMotion }) {
  const groupRef = useRef(null);
  const ringRef = useRef(null);

  const nodes = useMemo(() => {
    return Array.from({ length: domainCount }, (_, idx) => {
      const angle = (idx / domainCount) * Math.PI * 2;
      const radius = 1.62;
      return {
        idx,
        position: [Math.cos(angle) * radius, Math.sin(angle * 2) * 0.3, Math.sin(angle) * radius],
      };
    });
  }, [domainCount]);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    if (groupRef.current) {
      const speed = activeIndex !== null ? 0.1 : 0.25;
      groupRef.current.rotation.y += delta * speed;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.22;
    }
  });

  return (
    <Float speed={reducedMotion ? 0 : 1.5} rotationIntensity={0.12} floatIntensity={0.18}>
      <group ref={groupRef}>
        {/* Central Core */}
        <mesh>
          <icosahedronGeometry args={[0.58, 1]} />
          <meshStandardMaterial
            color="#46286D"
            emissive="#C47CD6"
            emissiveIntensity={0.45}
            wireframe
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.42, 24, 24]} />
          <meshStandardMaterial
            color="#02273B"
            emissive="#6382C4"
            emissiveIntensity={0.35}
            roughness={0.3}
          />
        </mesh>

        {/* Orbital Guide Rings */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.62, 0.012, 12, 96]} />
          <meshBasicMaterial color="#6382C4" transparent opacity={0.45} />
        </mesh>
        <mesh ref={ringRef} rotation={[Math.PI / 3.2, 0.5, 0]}>
          <torusGeometry args={[1.18, 0.01, 12, 80]} />
          <meshBasicMaterial color="#C47CD6" transparent opacity={0.35} />
        </mesh>

        {/* Domain Nodes */}
        {nodes.map(({ idx, position }) => {
          const isActive = activeIndex === idx;
          return (
            <mesh key={idx} position={position} scale={isActive ? 1.5 : 1}>
              <octahedronGeometry args={[0.13, 0]} />
              <meshStandardMaterial
                color={isActive ? "#C47CD6" : "#EBF7FF"}
                emissive={isActive ? "#C47CD6" : "#6382C4"}
                emissiveIntensity={isActive ? 1.6 : 0.7}
              />
            </mesh>
          );
        })}
      </group>
    </Float>
  );
}

export default function SkillsConstellation3D({
  activeIndex = null,
  domainCount = 6,
  label = "DOMAINS",
}) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(media.matches);
    const onMedia = (e) => setReducedMotion(e.matches);
    media.addEventListener("change", onMedia);
    return () => media.removeEventListener("change", onMedia);
  }, []);

  return (
    <div className="relative w-full max-w-[300px] sm:max-w-[340px] aspect-square flex items-center justify-center">
      <div className="w-full h-full cursor-grab active:cursor-grabbing">
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 1.45, 6.2], fov: 42 }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.7} />
          <pointLight position={[3, 3, 3]} intensity={1.8} color="#C47CD6" />
          <pointLight position={[-3, -2, 2]} intensity={1.2} color="#6382C4" />
          <ConstellationGyro
            activeIndex={activeIndex}
            domainCount={domainCount}
            reducedMotion={reducedMotion}
          />
          <OrbitControls enableZoom={false} enablePan={false} enableDamping dampingFactor={0.08} />
        </Canvas>
      </div>
      <div className="pointer-events-none absolute px-3.5 py-2 rounded-full bg-abyss/80 border border-amethyst/45 backdrop-blur-md text-center">
        <span className="font-display text-title-lg text-comet mr-1.5">{domainCount}</span>
        <span className="font-label text-label-sm text-nebula">{label}</span>
      </div>
    </div>
  );
}
