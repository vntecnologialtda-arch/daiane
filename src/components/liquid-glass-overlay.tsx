"use client";

import dynamic from "next/dynamic";

const LiquidGlass = dynamic(() => import("liquid-glass-react"), { ssr: false });

export function LiquidGlassOverlay() {
  return (
    <div className="liquid-glass-overlay" aria-hidden="true">
      <LiquidGlass
        className="liquid-glass-surface"
        displacementScale={22}
        blurAmount={0.015}
        saturation={100}
        aberrationIntensity={0.3}
        elasticity={0}
        cornerRadius={18}
        padding="0"
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          zIndex: 1,
          width: "100%",
          height: "100%",
        }}
      >
        <span />
      </LiquidGlass>
    </div>
  );
}
