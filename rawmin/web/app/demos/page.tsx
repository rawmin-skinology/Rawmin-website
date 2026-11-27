"use client";

import React, { useState } from "react";
import PerspectiveTunnelHero from "@/components/ui/perspective-tunnel-hero";
import LiquidMetalHero from "@/components/ui/liquid-metal-hero";
import { cn } from "@/lib/utils";

export default function DemosPage() {
  const [activeTab, setActiveTab] = useState<"tunnel" | "liquid">("tunnel");

  return (
    <div className="w-full min-h-screen bg-[#FBF9F5] text-[#121614]">
      {/* Demo Switcher Bar */}
      <div className="bg-[#121614] text-white py-4 px-6 border-b border-white/10 sticky top-[72px] z-40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#B89A60]">
              21st.dev Component Showcase
            </span>
            <h1 className="text-lg font-bold">Interactive Component Preview</h1>
          </div>

          <div className="flex items-center gap-2 bg-white/10 p-1 rounded-full border border-white/15">
            <button
              onClick={() => setActiveTab("tunnel")}
              className={cn(
                "px-5 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all",
                activeTab === "tunnel"
                  ? "bg-[#B89A60] text-[#121614] font-bold shadow-md"
                  : "text-white/80 hover:text-white"
              )}
            >
              Perspective Tunnel 3D
            </button>
            <button
              onClick={() => setActiveTab("liquid")}
              className={cn(
                "px-5 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all",
                activeTab === "liquid"
                  ? "bg-[#B89A60] text-[#121614] font-bold shadow-md"
                  : "text-white/80 hover:text-white"
              )}
            >
              Liquid Metal Shader
            </button>
          </div>
        </div>
      </div>

      {/* Component Sandbox */}
      <div className="w-full">
        {activeTab === "tunnel" ? (
          <div>
            <div className="bg-[#F7F5EE] py-3 text-center text-xs font-mono text-[#2CB6C4] border-b border-black/5">
              Scroll trackpad / mouse wheel over the canvas below to traverse the 3D depth corridor
            </div>
            <PerspectiveTunnelHero />
          </div>
        ) : (
          <LiquidMetalHero
            badge="✨ NEXT GENERATION COSMETIC AESTHETICS"
            title="Fluid Design Excellence"
            subtitle="Experience the future of web interfaces with liquid metal aesthetics that adapt, flow, and captivate. Built for modern cosmetics manufacturing applications that demand both beauty and performance."
            primaryCtaLabel="Start Building"
            secondaryCtaLabel="View Catalog"
            onPrimaryCtaClick={() => alert("Primary CTA clicked! Navigating to project intake.")}
            onSecondaryCtaClick={() => alert("Secondary CTA clicked! Loading catalog formulations.")}
            features={[
              "Seamless Shader Flow",
              "Korean Bio-Active Integration",
              "Cleanroom Automation",
            ]}
          />
        )}
      </div>
    </div>
  );
}
