"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const nebulaVertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const nebulaFragmentShader = `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uScroll;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    vec2 centered = uv - 0.5;
    centered += uPointer * 0.04;
    centered.y -= uScroll * 0.08;

    float t = uTime * 0.06;
    float n1 = fbm(centered * 3.2 + vec2(t, -t * 0.6));
    float n2 = fbm(centered * 5.0 - vec2(t * 0.7, t * 0.4) + n1 * 1.15);

    vec3 abyss = vec3(0.008, 0.153, 0.231);      // #02273B
    vec3 eclipse = vec3(0.275, 0.157, 0.427);    // #46286D
    vec3 cosmos = vec3(0.388, 0.510, 0.769);     // #6382C4
    vec3 amethyst = vec3(0.769, 0.486, 0.839);   // #C47CD6

    vec3 col = mix(abyss, eclipse, smoothstep(0.28, 0.78, n1));
    col = mix(col, cosmos, smoothstep(0.45, 0.92, n2) * 0.42);
    col = mix(col, amethyst, smoothstep(0.62, 0.96, n1 * n2 * 1.45) * 0.28);

    float radialFade = 1.0 - smoothstep(0.18, 0.95, length(vUv - 0.5));
    col = mix(abyss, col, 0.45 + radialFade * 0.55);

    gl_FragColor = vec4(col, 0.92);
  }
`;

function NebulaPlane({ pointerRef, scrollRef, reducedMotion }) {
  const materialRef = useRef(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: 0 },
    }),
    []
  );

  useFrame((_, delta) => {
    if (!materialRef.current) return;
    if (!reducedMotion) {
      materialRef.current.uniforms.uTime.value += delta;
    }
    materialRef.current.uniforms.uPointer.value.lerp(pointerRef.current, 0.05);
    materialRef.current.uniforms.uScroll.value = THREE.MathUtils.lerp(
      materialRef.current.uniforms.uScroll.value,
      scrollRef.current,
      0.06
    );
  });

  return (
    <mesh position={[0, 0, -6]} scale={[44, 28, 1]}>
      <planeGeometry args={[1, 1, 1, 1]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={nebulaVertexShader}
        fragmentShader={nebulaFragmentShader}
        uniforms={uniforms}
        depthWrite={false}
        transparent
      />
    </mesh>
  );
}

function Starfield({ count, pointerRef, scrollRef, reducedMotion }) {
  const pointsRef = useRef(null);

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color("#EBF7FF"),
      new THREE.Color("#EBE2ED"),
      new THREE.Color("#C47CD6"),
      new THREE.Color("#6382C4"),
    ];

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      pos[i3] = (Math.random() - 0.5) * 26;
      pos[i3 + 1] = (Math.random() - 0.5) * 18;
      pos[i3 + 2] = (Math.random() - 0.5) * 14 - 2;

      const c = palette[Math.floor(Math.random() * palette.length)];
      col[i3] = c.r;
      col[i3 + 1] = c.g;
      col[i3 + 2] = c.b;
    }

    return { positions: pos, colors: col };
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    if (!reducedMotion) {
      pointsRef.current.rotation.y += delta * 0.015;
      pointsRef.current.rotation.x = THREE.MathUtils.lerp(
        pointsRef.current.rotation.x,
        pointerRef.current.y * 0.08 + scrollRef.current * 0.14,
        0.04
      );
      pointsRef.current.rotation.z = THREE.MathUtils.lerp(
        pointsRef.current.rotation.z,
        -pointerRef.current.x * 0.06,
        0.04
      );
      pointsRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.15) * 0.15;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.055}
        vertexColors
        transparent
        opacity={0.85}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

export default function CosmicBackdrop3D() {
  const pointerRef = useRef(new THREE.Vector2(0, 0));
  const scrollRef = useRef(0);
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [webglOk, setWebglOk] = useState(true);

  useEffect(() => {
    const checkViewport = () => setIsMobile(window.innerWidth < 768);
    checkViewport();
    window.addEventListener("resize", checkViewport);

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
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollRef.current = window.scrollY / maxScroll;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    try {
      const testCanvas = document.createElement("canvas");
      const gl =
        testCanvas.getContext("webgl") || testCanvas.getContext("experimental-webgl");
      if (!gl) setWebglOk(false);
    } catch {
      setWebglOk(false);
    }

    return () => {
      window.removeEventListener("resize", checkViewport);
      media.removeEventListener("change", onMedia);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  if (!webglOk) {
    return (
      <div
        className="fixed inset-0 -z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 75% 20%, rgba(196,124,214,0.18), transparent 45%), radial-gradient(circle at 20% 70%, rgba(70,40,109,0.45), #02273B 75%)",
        }}
      />
    );
  }

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden" aria-hidden="true">
      <Canvas
        dpr={isMobile ? [1, 1.25] : [1, 1.75]}
        camera={{ position: [0, 0, 6], fov: 50 }}
        gl={{ antialias: !isMobile, alpha: true, powerPreference: "high-performance" }}
      >
        <NebulaPlane
          pointerRef={pointerRef}
          scrollRef={scrollRef}
          reducedMotion={reducedMotion}
        />
        <Starfield
          count={isMobile ? 550 : 1400}
          pointerRef={pointerRef}
          scrollRef={scrollRef}
          reducedMotion={reducedMotion}
        />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-abyss/30 via-abyss/55 to-abyss/90" />
    </div>
  );
}
