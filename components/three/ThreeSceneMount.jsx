"use client";

import dynamic from "next/dynamic";

export const CosmicBackdrop = dynamic(
  () => import("@/components/three/CosmicBackdrop3D"),
  { ssr: false }
);

export const HeroOrbital = dynamic(
  () => import("@/components/three/HeroOrbital3D"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[460px] aspect-square flex items-center justify-center">
        <div className="w-56 h-56 rounded-full bg-eclipse/40 border border-amethyst/35 animate-pulse" />
      </div>
    ),
  }
);

export const SkillsConstellation = dynamic(
  () => import("@/components/three/SkillsConstellation3D"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full max-w-[300px] sm:max-w-[340px] aspect-square flex items-center justify-center">
        <div className="w-44 h-44 rounded-full bg-eclipse/40 border border-cosmos/40 animate-pulse" />
      </div>
    ),
  }
);
