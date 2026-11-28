"use client";

import React from "react";
import LiquidMetalHero from "@/components/ui/liquid-metal-hero";

export default function FluidFormulationSection() {
  const handlePrimaryClick = () => {
    const el = document.getElementById("inquiry-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = "/contact";
    }
  };

  const handleSecondaryClick = () => {
    window.location.href = "/products";
  };

  return (
    <LiquidMetalHero
      badge="KOREAN BIO-FERMENTATION &amp; PEPTIDE SCIENCE"
      title="Fluid Formulation Excellence"
      subtitle="Experience the precision of advanced cosmetic formulation and cleanroom manufacturing. Designed for ambitious beauty brands that demand clinical efficacy, sensory luxury, and rock-solid scalability."
      primaryCtaLabel="Start Your Project"
      secondaryCtaLabel="View Catalog"
      onPrimaryCtaClick={handlePrimaryClick}
      onSecondaryCtaClick={handleSecondaryClick}
      features={[
        "Korean Active Ingredient Sourcing",
        "Automated Tube, Bottle & Jar Lines",
        "Zero Retail Competition: 100% B2B Focus",
      ]}
    />
  );
}
