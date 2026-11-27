/** Solutions page: clear, simple language for RAWMIN Skinology. */

export const solutionsHero = {
  line1: "Cosmetics Manufacturing Made Simple",
  line2: "Everything you need to formulate, produce, and package your products.",
} as const;

export const solutionsIntro = {
  eyebrow: "How We Help",
  title: "Flexible Manufacturing Solutions for Your Brand",
  body: "Whether you need a custom formula developed from scratch or want to launch quickly with pre-tested bases, we handle formulation, production, and packaging under one roof.",
} as const;

export type ServicePath = {
  id: "custom" | "private-label";
  title: string;
  steps: string[];
  href: string;
  cta: string;
};

export const servicePaths: ServicePath[] = [
  {
    id: "custom",
    title: "Custom Formulation",
    steps: [
      "Share your product requirements",
      "Lab formulation development",
      "Packaging selection & compatibility",
      "Clear cost estimation",
      "Sample approval & stability testing",
      "Commercial cleanroom production",
    ],
    href: "/custom-cosmetics",
    cta: "Learn More",
  },
  {
    id: "private-label",
    title: "Private Label",
    steps: [
      "Choose from 500+ proven formulas",
      "Customize hero actives and scent",
      "Test prototype lab samples",
      "Select your bottles and packaging",
      "Fast batch production & delivery",
    ],
    href: "/private-label",
    cta: "Learn More",
  },
];

export type SolutionAddon = {
  title: string;
  body: string;
  bullets?: string[];
};

export const solutionAddons: SolutionAddon[] = [
  {
    title: "Packaging Consultation",
    body: "We help you select bottles, jars, airless pumps, and tubes that protect your formula and look premium on store shelves.",
  },
  {
    title: "Packaging Design & Dieline Review",
    body: "We review your label dielines and text to make sure they follow Indian and international cosmetic labeling rules.",
  },
  {
    title: "Logistics & Dispatch Support",
    body: "Safe, palletized shipping directly to your warehouse or fulfillment center with full shipment tracking.",
  },
  {
    title: "Quality Testing & Stability",
    body: "Every batch undergoes microbiology and stability testing to guarantee shelf life, safety, and consistency.",
  },
  {
    title: "Regulatory & Label Guidance",
    body: "We ensure all ingredient listings, batch numbering, and manufacturer declarations meet regulatory standards.",
    bullets: [
      "INCI ingredient list preparation.",
      "Label claim and warning reviews.",
      "Regulatory compliance for local and international markets.",
    ],
  },
  {
    title: "Export Documentation",
    body: "Full documentation support for global shipping, including Batch COA, MSDS, and technical specifications.",
    bullets: [
      "Certificate of Analysis (COA) with every batch.",
      "Safety data sheets (MSDS) and technical dossiers.",
      "Assistance for registering products in overseas markets.",
    ],
  },
];
