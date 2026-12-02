/** Custom cosmetics page: simple, natural English for RAWMIN Skinology. */

export const customCosmeticsHero = {
  line1: "Custom Formulation",
  line2: "Made Exclusively for Your Brand",
  sub: "Create products tailored to your exact active ingredients, texture, and brand vision.",
} as const;

export const customPageStats = [
  { value: 500, suffix: "+", label: "Tested Formulations", note: "Ready to launch or customize." },
  { value: 4000, suffix: "kg", label: "Daily Compounding Capacity", note: "Consistent batch quality." },
  { value: 55, suffix: "K sq.ft", label: "Cleanroom Facility", note: "Faridabad facility with GMP-aligned quality systems." },
  { value: 15, suffix: "+ yrs", label: "Technical Experience", note: "Senior formulation chemists." },
] as const;

export const customAbout = {
  eyebrow: "Custom Formulation",
  title: "From Lab Bench to Finished Bottles",
  body: "We work directly with you to create one-of-a-kind skincare and personal care products. Pick your ingredients, approve your lab samples, and we handle cleanroom production.",
  cta: "Discuss Your Project",
} as const;

export const customBenefits = {
  eyebrow: "Why Custom Formulation",
  title: "Why Create a Custom Formula?",
  intro:
    "A custom formula gives your brand unique products that competitors cannot copy, with ingredients and textures designed specifically for your audience.",
  items: [
    "100% unique formulas",
    "Tailored active ingredients",
    "Custom texture & skin feel",
    "No factory investment needed",
    "Expert chemist support",
    "Personalized packaging",
    "Strict batch consistency",
    "Cost-effective scaling",
  ],
} as const;

export type CustomProcessStep = {
  step: number;
  title: string;
  summary: string;
  bullets?: string[];
};

export const customProcessSteps: CustomProcessStep[] = [
  {
    step: 1,
    title: "Share Your Requirements",
    summary:
      "Tell us about your target market, hero ingredients, benchmark products, or desired texture and benefits.",
    bullets: [
      "Hero actives & benefits",
      "Benchmark reference products",
      "Packaging preference & target launch date",
    ],
  },
  {
    step: 2,
    title: "Feasibility & Planning",
    summary:
      "Our chemists evaluate ingredient stability, production feasibility, and batch costs to give you a clear roadmap.",
  },
  {
    step: 3,
    title: "Lab Formulation",
    summary:
      "We compound prototype samples in our laboratory and send them to you for feedback on texture, scent, and skin feel.",
  },
  {
    step: 4,
    title: "Packaging Selection",
    summary:
      "Select bottles, jars, or tubes that suit your formula viscosity and match your brand aesthetic.",
  },
  {
    step: 5,
    title: "Costing & Approval",
    summary:
      "You receive transparent per-unit pricing for formulation, packaging, and manufacturing before bulk production begins.",
  },
  {
    step: 6,
    title: "Stability Testing",
    summary:
      "We test the formula inside your chosen container to verify safety, shelf life, and leak-free dispensing.",
  },
  {
    step: 7,
    title: "Bulk Production & Dispatch",
    summary:
      "We manufacture your batch in our certified cleanrooms, perform final lab testing, and dispatch finished goods.",
  },
];

export const customProcessIntro = {
  eyebrow: "Our Process",
  title: "How Custom Formulation Works",
  body: "A simple, step-by-step pathway from your first idea to finished goods in your warehouse.",
} as const;
