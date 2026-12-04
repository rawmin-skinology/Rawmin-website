export interface PetCareSubProduct {
  id: string;
  slug: string;
  name: string;
  categorySlug: string;
  categoryName: string;
  subCategorySlug: string;
  subCategoryName: string;
  shortDescription: string;
  detailedDescription: string;
  formulationPossibilities: string[];
  texturesAndFormats: string[];
  keyActives: string[];
  packagingOptions: string[];
  moq: string;
  leadTime: string;
  image: string;
  gallery: string[];
  seoTitle: string;
  seoDescription: string;
}

export interface PetCareSubCategory {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  shortDescription: string;
  detailedDescription: string;
  image: string;
  imageFit?: "cover" | "contain";
  highlights: string[];
  products: PetCareSubProduct[];
}

export const PET_CARE_SUBCATEGORIES: PetCareSubCategory[] = [
  {
    id: "pet-shampoos",
    slug: "pet-shampoos",
    name: "Pet Shampoos",
    tagline: "pH-balanced, tear-free & dermatologically safe cleansing formulations",
    shortDescription: "Custom formulated pet shampoo bases engineered with veterinary-grade pH (6.5–7.5), biodegradable amino acid surfactants, and targeted therapeutic actives.",
    detailedDescription: "Canine and feline skin is significantly thinner than human skin and has a neutral-to-alkaline pH (6.5 to 7.5). RAWMIN Skinology formulates ultra-gentle, tear-free pet shampoos using plant-derived glucosides and amino acid surfactant systems. Our contract manufacturing capabilities span daily maintenance washes to specialized clinical anti-itch and antifungal suspensions.",
    image: "/images/products/pet-care/Pet Shampoo.png",
    highlights: [
      "Physiological pet pH 6.5–7.5 formulation balance",
      "Sulfate-free, paraben-free & 100% biodegradable surfactants",
      "Tear-free, non-stinging formulation technology",
      "Available in bulk drums, commercial totes, or retail pump packaging"
    ],
    products: [
      {
        id: "regular-cleansing-shampoo",
        slug: "regular-cleansing-shampoo",
        name: "Regular Cleansing Shampoo",
        categorySlug: "pet-care",
        categoryName: "Pet Care",
        subCategorySlug: "pet-shampoos",
        subCategoryName: "Pet Shampoos",
        shortDescription: "Everyday mild cleansing shampoo formulated with oat protein and coconut surfactants to remove dirt while protecting natural coat oils.",
        detailedDescription: "A balanced everyday cleansing shampoo engineered for routine grooming of dogs and cats. Cleanses deeply down to the undercoat without stripping the delicate lipid barrier, producing a rich, easy-rinsing lather that leaves coats fresh and manageable.",
        formulationPossibilities: [
          "Mild botanical formulation with Hydrolyzed Oat Protein & Provitamin B5",
          "Botanical shine base with Green Tea and Chamomile flower water",
          "Enzyme-assisted dirt release system for outdoor active dogs",
          "Ultra-mild baby-pet kitten and puppy formula"
        ],
        texturesAndFormats: ["Clear viscosity gel", "Pearlescent foaming liquid", "Self-foaming pump concentrate"],
        keyActives: ["Colloidal Oatmeal", "Hydrolyzed Silk Protein", "Aloe Vera Extract", "Provitamin B5 (Panthenol)", "Plant Glycerin"],
        packagingOptions: ["250ml / 500ml HDPE bottle with disc-top cap", "1 Litre professional salon pump bottle", "5 Litre salon refill can"],
        moq: "1,000 units",
        leadTime: "3-4 weeks",
        image: "/images/products/pet-care/shampoo.png",
        gallery: ["/images/products/pet-care/shampoo.png"],
        seoTitle: "Private Label Regular Pet Cleansing Shampoo | Contract Manufacturer | RAWMIN",
        seoDescription: "Contract manufacturing of private label everyday pet shampoos. Gentle sulfate-free coconut surfactant formula for dogs and cats."
      },
      {
        id: "moisturizing-shampoo",
        slug: "moisturizing-shampoo",
        name: "Moisturizing Shampoo",
        categorySlug: "pet-care",
        categoryName: "Pet Care",
        subCategorySlug: "pet-shampoos",
        subCategoryName: "Pet Shampoos",
        shortDescription: "Deeply hydrating formulation enriched with argan oil, aloe vera, and provitamin B5 for dry, coarse, or brittle fur.",
        detailedDescription: "Formulated specifically for dry, dehydrated, or curly coats prone to dullness and breakage. Infuses deep hydration into the hair cortex while sealing moisture in the epidermis to eliminate post-bath flaking.",
        formulationPossibilities: [
          "Moroccan Argan and Shea Butter intensive hydration base",
          "Ceramide and botanical squalane barrier restoration matrix",
          "Hyaluronic acid infused deep-hydration pet wash"
        ],
        texturesAndFormats: ["Rich creamy emulsion", "Silky opacified gel", "Concentrated salon formula"],
        keyActives: ["Argania Spinosa (Argan) Kernel Oil", "Organic Aloe Barbadensis", "Ceramide NP", "Vitamin E Acetate"],
        packagingOptions: ["300ml / 500ml Soft-touch cylinder bottle", "Boston round pump dispenser"],
        moq: "1,000 units",
        leadTime: "3-4 weeks",
        image: "/images/products/pet-care/Moisturising Shampoo with Coconut and Lime.png",
        gallery: ["/images/products/pet-care/Moisturising Shampoo with Coconut and Lime.png"],
        seoTitle: "Moisturizing Pet Shampoo Manufacturer | Private Label Pet Care | RAWMIN",
        seoDescription: "Private label moisturizing pet shampoo contract manufacturing. Premium argan oil and ceramide hydration for dry canine and feline coats."
      },
      {
        id: "anti-dandruff-shampoo",
        slug: "anti-dandruff-shampoo",
        name: "Anti-Dandruff Shampoo",
        categorySlug: "pet-care",
        categoryName: "Pet Care",
        subCategorySlug: "pet-shampoos",
        subCategoryName: "Pet Shampoos",
        shortDescription: "Flake-reducing therapeutic shampoo featuring zinc pyrithione, tea tree extract, and salicylic acid to balance canine scalp flora.",
        detailedDescription: "Targets dander, scaling, and Malassezia overgrowth on pet skin. Formulated with gentle keratolytics and antifungal botanicals that clear dead skin cells while calming redness and dermal irritation.",
        formulationPossibilities: [
          "Salicylic acid (2%) micro-exfoliating formula",
          "Zinc Pyrithione and Piroctone Olamine anti-dander complex",
          "Tea tree (pet-safe dilution) and Neem clarifying wash"
        ],
        texturesAndFormats: ["Viscous medicinal amber gel", "Cooling mint-tinged clarifying wash"],
        keyActives: ["Piroctone Olamine", "Salicylic Acid", "Tea Tree Extract (0.1% pet-safe)", "Zinc PCA", "Niacinamide"],
        packagingOptions: ["200ml / 350ml Amber PET bottle with flip-top", "Pharmaceutical style dosing bottle"],
        moq: "1,000 units",
        leadTime: "3-4 weeks",
        image: "/images/products/pet-care/anti dandruff shampoo.png",
        gallery: ["/images/products/pet-care/anti dandruff shampoo.png"],
        seoTitle: "Pet Anti-Dandruff Shampoo Contract Manufacturing | RAWMIN Skinology",
        seoDescription: "Contract manufacturing of private label anti-dandruff and anti-scaling pet shampoos. pH-balanced active formulations for healthy pet skin."
      },
      {
        id: "medicated-anti-itch-shampoo",
        slug: "medicated-anti-itch-shampoo",
        name: "Medicated / Anti-Itch Shampoo",
        categorySlug: "pet-care",
        categoryName: "Pet Care",
        subCategorySlug: "pet-shampoos",
        subCategoryName: "Pet Shampoos",
        shortDescription: "Soothing conditioning wash with pramoxine and colloidal oat to calm itchy skin and dry hotspots.",
        detailedDescription: "A calming topical wash designed to provide gentle relief from scratching, dryness, and sensitive hotspots while supporting coat hydration.",
        formulationPossibilities: [
          "Pramoxine Hydrochloride (1%) fast-acting anti-itch formula",
          "Chlorhexidine Gluconate & Ketoconazole cleansing wash",
          "Botanical Cortisone-alternative complex with Centella and Witch Hazel"
        ],
        texturesAndFormats: ["Therapeutic amber gel", "Clinical soothing lather emulsion"],
        keyActives: ["Pramoxine HCl", "Chlorhexidine Gluconate", "Centella Asiatica", "Hydrolyzed Oat Extract", "Menthol / Camphor micro-dose"],
        packagingOptions: ["200ml / 350ml Clinical dispensing bottle", "Tamper-evident pharmaceutical PET bottle"],
        moq: "1,000 units",
        leadTime: "3-4 weeks",
        image: "/images/products/pet-care/Itch shampoo.png",
        gallery: ["/images/products/pet-care/Itch shampoo.png"],
        seoTitle: "Medicated Anti-Itch Pet Shampoo Manufacturer | Private Label | RAWMIN",
        seoDescription: "Contract manufacturing of soothing anti-itch and specialty pet shampoos in India under GMP-aligned quality systems."
      }
    ]
  },
  {
    id: "pet-conditioners",
    slug: "pet-conditioners",
    name: "Pet Conditioners",
    tagline: "Nourishing, cuticle-smoothing & detangling conditioning formulations",
    shortDescription: "Deeply moisturizing rinse-out and leave-in conditioners crafted to replenish natural oils, seal hair cuticles, and leave coats tangle-free and silky.",
    detailedDescription: "Grooming and shampooing can temporarily open fur cuticles and cause matting. RAWMIN Skinology formulates ultra-smooth pet conditioning creams and leave-in emulsions with plant-derived conditioning agents, botanical butters, and hydrolyzed keratin substitutes that impart electrostatic control, radiant gloss, and weightless hydration.",
    image: "/images/products/pet-care/conditioner.png",
    imageFit: "contain",
    highlights: [
      "Quat-free and pet-safe conditioning lipid matrix",
      "Immediate brush-slip for effortless mat de-tangling",
      "Cuticle repair proteins for glossy, soft coats",
      "Residue-free rinse profile safe for sensitive paws"
    ],
    products: [
      {
        id: "moisturizing-conditioner",
        slug: "moisturizing-conditioner",
        name: "Moisturizing Conditioner",
        categorySlug: "pet-care",
        categoryName: "Pet Care",
        subCategorySlug: "pet-conditioners",
        subCategoryName: "Pet Conditioners",
        shortDescription: "Nourishing post-wash emulsion infused with shea butter and hydrolyzed silk protein for silky, tangle-free hydration.",
        detailedDescription: "A rich rinse-out conditioning treatment that penetrates coarse pet fur to deliver lasting moisture. Enriched with botanical emollients that eliminate static cling and give the coat a lustrous salon finish.",
        formulationPossibilities: [
          "Shea Butter & Jojoba intense moisture cream",
          "Avocado oil & provitamin B5 deep repair formulation",
          "Oat milk and honey-infused soothing rinse"
        ],
        texturesAndFormats: ["Velvety conditioning cream", "Smooth hair balm", "Pliable emulsion"],
        keyActives: ["Organic Shea Butter", "Hydrolyzed Silk Protein", "Jojoba Seed Oil", "Panthenol", "Cetearyl Glucoside"],
        packagingOptions: ["250ml / 500ml Wide squeeze tube with flip cap", "Pump dispenser bottle", "1 Litre salon jar"],
        moq: "1,000 units",
        leadTime: "3-4 weeks",
        image: "/images/products/pet-care/fresh conditioner.png",
        gallery: ["/images/products/pet-care/fresh conditioner.png"],
        seoTitle: "Moisturizing Pet Conditioner Manufacturer | Private Label Pet Care | RAWMIN",
        seoDescription: "Private label moisturizing pet conditioner contract manufacturing. Professional salon grade coat hydration formulations."
      },
      {
        id: "leave-in-conditioner",
        slug: "leave-in-conditioner",
        name: "Leave-In Conditioner",
        categorySlug: "pet-care",
        categoryName: "Pet Care",
        subCategorySlug: "pet-conditioners",
        subCategoryName: "Pet Conditioners",
        shortDescription: "Lightweight, non-greasy leave-in spray emulsion offering 24-hour hydration, antistatic shield, and brush glide.",
        detailedDescription: "A convenient no-rinse conditioning spray suitable for daily application on dry or damp fur. Provides ongoing thermal and environmental protection, controls flyaways, and keeps coats smelling fresh between baths.",
        formulationPossibilities: [
          "Bi-phase hydration mist with Argan and Rosewater",
          "Ultra-lightweight milk spray with Oat ceramides",
          "UV-protective leave-in coat shield with green tea polyphenols"
        ],
        texturesAndFormats: ["Micro-fine mist spray", "Lightweight milky liquid", "Quick-absorbing fluid"],
        keyActives: ["Hydrolyzed Vegetable Protein", "Panthenol", "Aloe Vera Leaf Juice", "Oat Ceramide complex"],
        packagingOptions: ["150ml / 250ml Fine mist trigger spray bottle", "Continuous spray bottle"],
        moq: "1,000 units",
        leadTime: "3-4 weeks",
        image: "/images/products/pet-care/Leave-In conditioner.png",
        gallery: ["/images/products/pet-care/Leave-In conditioner.png"],
        seoTitle: "Leave-In Pet Conditioner Spray Manufacturer | Private Label | RAWMIN",
        seoDescription: "Contract manufacturing of private label leave-in pet conditioner mists. Lightweight non-greasy formulas for daily grooming."
      }
    ]
  },
  {
    id: "pet-skin-coat-care",
    slug: "pet-skin-coat-care",
    name: "Pet Skin Care",
    tagline: "Dermaceutical serums, anti-itch topicals & barrier repair salves",
    shortDescription: "Targeted botanical serums, calming sprays, and lick-safe dermal salves formulated to resolve chronic dryness, itching, hot spots, and coat dullness.",
    detailedDescription: "Skin and coat health directly reflects animal vitality. RAWMIN Skinology formulates clean dermaceutical solutions for pet brands, including omega-rich lipid dropper serums, non-stinging anti-itch mists, and lick-safe paw & nose salves built with food-grade botanical waxes and clinical active botanicals.",
    image: "/images/products/pet-care/pet skin care.png",
    imageFit: "contain",
    highlights: [
      "100% Lick-safe food grade ingredients for salves & balms",
      "Steroid-free botanical anti-inflammatory active complexes",
      "Cold-pressed omega-3, 6 & 9 lipid barrier replenishment",
      "Fast-absorbing non-staining topical textures"
    ],
    products: [
      {
        id: "paw-nose-balm",
        slug: "paw-nose-balm",
        name: "Paw & Nose Balm",
        categorySlug: "pet-care",
        categoryName: "Pet Care",
        subCategorySlug: "pet-skin-coat-care",
        subCategoryName: "Pet Skin Care",
        shortDescription: "Rich lick-safe beeswax and botanical butter salve that repairs cracked noses and calloused paw pads.",
        detailedDescription: "An all-natural, food-grade botanical salve created to nourish and protect dry, rough, or cracked noses and paw pads. Safe if licked, it forms a semi-occlusive breathable shield that locks in moisture and speeds skin regeneration.",
        formulationPossibilities: [
          "Organic Beeswax and Shea Butter lick-safe formula",
          "Vegan Candelilla wax and Mango butter alternative",
          "Calendula and St. John's Wort rapid healing salve"
        ],
        texturesAndFormats: ["Solid melting balm", "Pocket twist-up stick", "Soft whipped salve"],
        keyActives: ["Beeswax (USP / Food-Grade)", "Shea Butter", "Coconut Oil", "Calendula Extract", "Vitamin E (Tocopherol)"],
        packagingOptions: ["50g / 100g Aluminum screw tin", "15g / 30g Twist-up stick applicator", "Biodegradable paperboard tube"],
        moq: "1,000 units",
        leadTime: "3-4 weeks",
        image: "/images/products/pet-care/nose and Paw Balm.png",
        gallery: ["/images/products/pet-care/nose and Paw Balm.png"],
        seoTitle: "Lick-Safe Pet Paw & Nose Balm Manufacturer | RAWMIN Skinology",
        seoDescription: "Private label pet paw and nose balm manufacturing. 100% lick-safe food-grade botanical balms for cracked dog paws and noses."
      },
      {
        id: "coat-serum",
        slug: "coat-serum",
        name: "Coat Serum",
        categorySlug: "pet-care",
        categoryName: "Pet Care",
        subCategorySlug: "pet-skin-coat-care",
        subCategoryName: "Pet Skin Care",
        shortDescription: "Concentrated lipid drops with camellia oil, vitamin E, and omega-3/6 fatty acids for mirror shine and cuticle repair.",
        detailedDescription: "A luxurious leave-in oil serum designed to nourish the coat shaft, tame unruly flyaways, and provide brilliant sheen for show dogs and family pets alike. Lightweight, non-greasy, and absorbed quickly into fur.",
        formulationPossibilities: [
          "Camellia Japonica & Meadowfoam seed shine drops",
          "Omega 3-6-9 lipid restoring serum with Hemp seed oil",
          "Silicone-free botanical dry oil spray"
        ],
        texturesAndFormats: ["Silky liquid oil drops", "Dry oil spray", "Micro-emulsion serum"],
        keyActives: ["Camellia Seed Oil", "Hemp Seed Oil", "Meadowfoam Seed Oil", "Vitamin E", "Plant Squalane"],
        packagingOptions: ["50ml / 100ml Glass or PET dropper bottle", "Fine mist oil spray bottle"],
        moq: "1,000 units",
        leadTime: "3-4 weeks",
        image: "/images/products/pet-care/coat serum.png",
        gallery: ["/images/products/pet-care/coat serum.png"],
        seoTitle: "Private Label Pet Coat Serum Manufacturer | Shine Drops | RAWMIN",
        seoDescription: "Contract manufacturing of private label pet coat serums. Omega-rich botanical shine drops for canine and feline fur."
      },
      {
        id: "anti-itch-spray",
        slug: "anti-itch-spray",
        name: "Anti-Itch Spray",
        categorySlug: "pet-care",
        categoryName: "Pet Care",
        subCategorySlug: "pet-skin-coat-care",
        subCategoryName: "Pet Skin Care",
        shortDescription: "Targeted topical mist combining witch hazel, aloe vera, and colloidal oatmeal to provide instant itch relief on contact.",
        detailedDescription: "Delivers immediate cooling comfort to itchy, inflamed pet skin. Convenient spray application penetrates dense fur without requiring rubbing or baths, calming hot spots and reducing compulsive licking.",
        formulationPossibilities: [
          "Pramoxine HCl (1%) fast-acting anti-pruritic spray",
          "Witch Hazel & Colloidal Oatmeal alcohol-free mist",
          "Soothing botanical coat & skin relief formula"
        ],
        texturesAndFormats: ["Ultra-fine cooling mist", "Clear aqueous spray"],
        keyActives: ["Witch Hazel Distillate", "Organic Aloe Vera", "Colloidal Oatmeal", "Pramoxine HCl (optional)", "Allantoin"],
        packagingOptions: ["120ml / 240ml Spray bottle with fine-mist pump", "360-degree continuous spray bottle"],
        moq: "1,000 units",
        leadTime: "3-4 weeks",
        image: "/images/products/pet-care/Anti- itch spray.png",
        gallery: ["/images/products/pet-care/Anti- itch spray.png"],
        seoTitle: "Pet Anti-Itch Spray Contract Manufacturing | Hot Spot Relief | RAWMIN",
        seoDescription: "Private label pet anti-itch spray contract manufacturing. Immediate cooling relief for itchy skin, allergies, and hot spots."
      }
    ]
  },
  {
    id: "pet-grooming-products",
    slug: "pet-grooming-products",
    name: "Pet Grooming Products",
    tagline: "Professional salon styling mists, waterless foams & hygiene flushes",
    shortDescription: "High-performance styling sprays, brush glides, rinse-free waterless shampoos, and gentle ophthalmic and aural cleansers engineered for professional groomers and home pet care.",
    detailedDescription: "Professional pet groomers require formulations that work quickly, safely, and without unnecessary animal stress. RAWMIN Skinology manufactures waterless foam cleansers, knot-releasing detangling sprays, non-stinging ear canal flushes, and isotonic eye cleansing washes that comply with the highest veterinary hygiene protocols.",
    image: "/images/products/pet-care/Pet Grooming.png",
    highlights: [
      "No-rinse waterless formulations for low-stress grooming",
      "Isotonic pH 7.2 eye-safe non-stinging cleansing flushes",
      "Alcohol-free ear canal wax dissolving solutions",
      "Professional groomer dilution and salon packaging options"
    ],
    products: [
      {
        id: "dry-shampoo-waterless-shampoo",
        slug: "dry-shampoo-waterless-shampoo",
        name: "Dry Shampoo / Waterless Shampoo",
        categorySlug: "pet-care",
        categoryName: "Pet Care",
        subCategorySlug: "pet-grooming-products",
        subCategoryName: "Pet Grooming Products",
        shortDescription: "Self-foaming rinse-free micellar cleansing mousse that absorbs sebum and debris without water or towel stress.",
        detailedDescription: "A no-rinse waterless shampoo foam ideal for senior pets, post-surgery recovery, road trips, or quick spot cleaning. Natural micelles lift dirt, dander, and grease, which are simply brushed away with a towel.",
        formulationPossibilities: [
          "Self-foaming micellar cleansing mousse with Aloe",
          "Dry powder spray with Arrowroot and Rice starch",
          "Deodorizing waterless foam with Green Tea and Zinc PCA"
        ],
        texturesAndFormats: ["Self-foaming aerated pump mousse", "Fine aerosol-free powder mist"],
        keyActives: ["Caprylyl/Capryl Glucoside", "Colloidal Oatmeal", "Aloe Leaf Extract", "Zinc PCA", "Rice Starch"],
        packagingOptions: ["150ml / 200ml Instant foamer pump bottle", "Powder puff squeeze bottle"],
        moq: "1,000 units",
        leadTime: "3-4 weeks",
        image: "/images/products/pet-care/dry and water less shampoo.png",
        gallery: ["/images/products/pet-care/dry and water less shampoo.png"],
        seoTitle: "Waterless Pet Shampoo & Dry Foam Manufacturer | RAWMIN Skinology",
        seoDescription: "Private label waterless pet shampoo manufacturing. Self-foaming no-rinse micellar mousse for dogs and cats."
      },
      {
        id: "ear-cleaning-solution",
        slug: "ear-cleaning-solution",
        name: "Ear Cleaning Solution",
        categorySlug: "pet-care",
        categoryName: "Pet Care",
        subCategorySlug: "pet-grooming-products",
        subCategoryName: "Pet Grooming Products",
        shortDescription: "Gentle non-stinging flush containing witch hazel, aloe vera, and lactic acid to dissolve wax, debris, and odor in ear canals.",
        detailedDescription: "Specifically formulated for canine and feline aural canals. Gently breaks down waxy buildup and dark discharge without irritating delicate ear membranes. Contains gentle astringents that help dry the ear canal after swimming or bathing.",
        formulationPossibilities: [
          "Ceruminolytic wax-dissolving flush with Lactic Acid & Aloe",
          "Antifungal ear wash with Chlorhexidine and Ketoconazole",
          "Alcohol-free botanical ear flush with Witch Hazel and Tea Tree (pet-safe)"
        ],
        texturesAndFormats: ["Clear fluid solution", "Slightly viscous ear drops"],
        keyActives: ["Lactic Acid", "Salicylic Acid (0.1%)", "Witch Hazel Distillate", "Organic Aloe Vera", "Glycerin"],
        packagingOptions: ["100ml / 125ml Squeeze bottle with flexible applicator tip"],
        moq: "1,000 units",
        leadTime: "3-4 weeks",
        image: "/images/products/pet-care/Pet Grooming.png",
        gallery: ["/images/products/pet-care/Pet Grooming.png"],
        seoTitle: "Pet Ear Cleaning Solution Manufacturer | Ear Flush | RAWMIN",
        seoDescription: "Contract manufacturing of private label pet ear cleansers. Non-stinging wax-dissolving aural flushes for veterinary and grooming brands."
      },
      {
        id: "eye-cleaning-solution",
        slug: "eye-cleaning-solution",
        name: "Eye Cleaning Solution",
        categorySlug: "pet-care",
        categoryName: "Pet Care",
        subCategorySlug: "pet-grooming-products",
        subCategoryName: "Pet Grooming Products",
        shortDescription: "Isotonic, tear-neutral saline rinse designed to safely flush eye discharge, crust, and tear stains without stinging.",
        detailedDescription: "Manufactured under sterile conditions with physiological pH (7.2) and isotonic osmolarity matching natural pet tears. Safely removes mucus, pollen, dust, and dried tear staining from eye corners without causing discomfort.",
        formulationPossibilities: [
          "Sterile isotonic saline rinse with Boric Acid & Chamomile",
          "Tear-stain lightening gentle wash with Euphrasia (Eyebright)",
          "Artificial tear hydrating drops with Hyaluronic Acid"
        ],
        texturesAndFormats: ["Crystal clear sterile liquid", "Soothing isotonic eye drops"],
        keyActives: ["Sodium Chloride (Isotonic 0.9%)", "Euphrasia (Eyebright) Extract", "Boric Acid (USP)", "Sodium Hyaluronate"],
        packagingOptions: ["60ml / 100ml Dropper bottle with sterile dropper tip"],
        moq: "1,000 units",
        leadTime: "3-4 weeks",
        image: "/images/products/pet-care/Eye clean solution.png",
        gallery: ["/images/products/pet-care/Eye clean solution.png"],
        seoTitle: "Pet Eye Cleaning Solution Manufacturer | Tear Stain Flush | RAWMIN",
        seoDescription: "Contract manufacturing of sterile, isotonic pet eye cleaning solutions. Gentle tear stain remover for dogs and cats."
      }
    ]
  },
  {
    id: "pet-paw-care",
    slug: "pet-paw-care",
    name: "Pet Paw Care",
    tagline: "Protective weather waxes, regenerative balms & sanitizing paw washes",
    shortDescription: "Specialized barrier repair salves, fast-absorbing pad lotions, cracked pad creams, and no-rinse paw cleansing foams for active outdoor pets.",
    detailedDescription: "Paw pads endure intense friction, hot asphalt, icy salt, and rough terrain. RAWMIN Skinology formulates durable wax shields, rich regenerative creams, and antimicrobial paw foams that soften tough calluses, heal deep cracks, and cleanse dirty paws without water.",
    image: "/images/products/pet-care/Paw Care.png",
    highlights: [
      "100% Lick-safe natural waxes & plant butters",
      "All-weather thermal protection against hot pavement & winter ice",
      "Fast-absorbing formula that leaves zero greasy paw prints on floors",
      "No-rinse post-walk cleansing solutions"
    ],
    products: [
      {
        id: "paw-balm",
        slug: "paw-balm",
        name: "Paw Balm",
        categorySlug: "pet-care",
        categoryName: "Pet Care",
        subCategorySlug: "pet-paw-care",
        subCategoryName: "Pet Paw Care",
        shortDescription: "Protective all-weather lick-safe wax balm that shields paw pads from hot pavement, rough terrain, and winter road salt.",
        detailedDescription: "Forms a dense breathable barrier wax layer on paw pads, protecting against extreme temperatures, gravel abrasion, and chemical road de-icers. Enriched with botanical oils that soften calluses over time.",
        formulationPossibilities: [
          "All-weather beeswax barrier salve with Vitamin E",
          "Vegan Carnauba and Shea butter rugged paw balm",
          "Organic Hemp seed oil and Lavender soothing paw wax"
        ],
        texturesAndFormats: ["Semi-solid wax balm", "Pocket roll-on stick", "Firm soothing salve"],
        keyActives: ["Pure Beeswax", "Organic Shea Butter", "Candelilla Wax", "Coconut Oil", "Vitamin E"],
        packagingOptions: ["60g / 100g Matte aluminum tin", "30g Twist-up stick", "Wide opening tin"],
        moq: "1,000 units",
        leadTime: "3-4 weeks",
        image: "/images/products/pet-care/Paw Balm.png",
        gallery: ["/images/products/pet-care/Paw Balm.png"],
        seoTitle: "Private Label Pet Paw Balm Manufacturer | Protective Wax | RAWMIN",
        seoDescription: "Contract manufacturing of private label pet paw balms. 100% lick-safe all-weather paw protection for dogs."
      },
      {
        id: "paw-cleansing-solution",
        slug: "paw-cleansing-solution",
        name: "Paw Cleansing Solution",
        categorySlug: "pet-care",
        categoryName: "Pet Care",
        subCategorySlug: "pet-paw-care",
        subCategoryName: "Pet Paw Care",
        shortDescription: "No-rinse antimicrobial foam with gentle surfactants and tea tree extract for quick paw sanitization after outdoor walks.",
        detailedDescription: "An effortless post-walk cleaning solution designed for dogs that step into street grime, mud, and allergens. The self-foaming silicone scrubber pump distributes cleansing micelles directly between paw pads, requiring only a wipe with a dry cloth.",
        formulationPossibilities: [
          "No-rinse self-foaming cleanser with soft silicone brush head",
          "Antimicrobial chlorhexidine paw wash solution",
          "Chamomile and Green Tea soothing mud-remover fluid"
        ],
        texturesAndFormats: ["Aerated self-foaming liquid", "Aqueous spray solution"],
        keyActives: ["Decyl Glucoside", "Chlorhexidine (0.2%)", "Green Tea Extract", "Aloe Barbadensis", "Plant Glycerin"],
        packagingOptions: ["150ml Foam bottle with detachable silicone brush cap", "200ml Trigger bottle"],
        moq: "1,000 units",
        leadTime: "3-4 weeks",
        image: "/images/products/pet-care/Gentle Paw Care Solution.png",
        gallery: ["/images/products/pet-care/Gentle Paw Care Solution.png"],
        seoTitle: "No-Rinse Pet Paw Cleansing Solution Manufacturer | RAWMIN Skinology",
        seoDescription: "Contract manufacturing of no-rinse pet paw cleansing foam with silicone scrubber brush. Post-walk paw sanitization."
      }
    ]
  },
  {
    id: "pet-hygiene-odour-care",
    slug: "pet-hygiene-odour-care",
    name: "Pet Hygiene & Odour Care",
    tagline: "Eco-friendly wipes, enzymatic odor destroyers & sanitizing mists",
    shortDescription: "Pre-moistened biodegradable body and spot-cleaning wipes, molecular odor-trapping room and coat mists, and antimicrobial hygiene sprays.",
    detailedDescription: "Modern pet parenting requires quick, hygienic, and convenient maintenance products. RAWMIN Skinology formulates ultra-soft plant-fiber wipes saturated with skin-soothing botanicals, as well as enzymatic odor-destroying sprays that chemically decompose volatile fatty acids from pets and pet bedding.",
    image: "/images/products/pet-care/Pet Hygiene and Odour Care.png",
    imageFit: "contain",
    highlights: [
      "100% Biodegradable bamboo & viscose plant-fiber wipes",
      "Alcohol-free, bleach-free & lick-safe formulations",
      "Molecular odor-neutralizing chemistry for coats & pet areas",
      "Dermatologically tested for frequent daily use"
    ],
    products: [
      {
        id: "pet-cleaning-wipes",
        slug: "pet-cleaning-wipes",
        name: "Pet Cleaning Wipes",
        categorySlug: "pet-care",
        categoryName: "Pet Care",
        subCategorySlug: "pet-hygiene-odour-care",
        subCategoryName: "Pet Hygiene & Odour Care",
        shortDescription: "Gentle spot-cleaning wipes designed for delicate areas around paws, coat, folds, and underbellies.",
        detailedDescription: "Engineered specifically for sensitive anatomic zones like facial folds, muzzle wrinkles, paws, and sanitary bum areas. Ultra-soft cloth material prevents micro-abrasions while witch hazel and chlorhexidine keep skin folds clean and dry.",
        formulationPossibilities: [
          "Wrinkle & fold cleaning wipes with Witch Hazel & Chlorhexidine",
          "Sanitary butt & paw cleansing wipes with Lavender & Aloe",
          "Tear-free eye and ear contour spot wipes"
        ],
        texturesAndFormats: ["Ultra-soft spunlace non-woven wipes", "Circular embossed cleansing pads"],
        keyActives: ["Witch Hazel Distillate", "Chlorhexidine Digluconate (0.1%)", "Allantoin", "Centella Asiatica"],
        packagingOptions: ["60 count cannister with pop-up lid", "50 count resealable pouch"],
        moq: "1,000 units",
        leadTime: "3-4 weeks",
        image: "/images/products/pet-care/Pet Cleaning Wipes.png",
        gallery: ["/images/products/pet-care/Pet Cleaning Wipes.png"],
        seoTitle: "Private Label Pet Cleaning & Spot Wipes Manufacturer | RAWMIN",
        seoDescription: "Contract manufacturing of specialized pet cleaning wipes for facial folds, paws, and sanitary areas."
      },
      {
        id: "odour-neutralizing-spray",
        slug: "odour-neutralizing-spray",
        name: "Odour Neutralizing Spray",
        categorySlug: "pet-care",
        categoryName: "Pet Care",
        subCategorySlug: "pet-hygiene-odour-care",
        subCategoryName: "Pet Hygiene & Odour Care",
        shortDescription: "Advanced molecular odor-trapping spray that eliminates stubborn pet aromas from coats, bedding, and travel carriers.",
        detailedDescription: "Utilizes advanced bio-enzymatic and molecular encapsulation technology to chemically neutralize thiols, amines, and short-chain fatty acids that cause foul pet odors. Safe for direct application on dog coats, fabric beds, car seats, and carpets.",
        formulationPossibilities: [
          "Zinc Ricinoleate molecular odor entrapment spray",
          "Bio-enzymatic urine and organic waste neutralizer",
          "Fresh linen pet-safe fabric & coat deodorizer"
        ],
        texturesAndFormats: ["Clear water-thin micro-spray", "High-coverage fine trigger mist"],
        keyActives: ["Zinc Ricinoleate", "Soy Ethyl Morpholinium Ethosulfate", "Prebiotic Ferment", "Clean Linen Aroma (Pet-Safe)"],
        packagingOptions: ["300ml / 500ml Heavy-duty trigger spray bottle", "1 Gallon bulk refill jug"],
        moq: "1,000 units",
        leadTime: "3-4 weeks",
        image: "/images/products/pet-care/Odour Neutralizing Spray.png",
        gallery: ["/images/products/pet-care/Odour Neutralizing Spray.png"],
        seoTitle: "Pet Odour Neutralizing Spray Manufacturer | Private Label | RAWMIN",
        seoDescription: "Contract manufacturing of molecular pet odor neutralizing sprays. Eliminates wet dog odors and pet bed smells."
      }
    ]
  }
];

export const PET_CARE_CATEGORY_META = {
  id: "pet-care",
  slug: "pet-care",
  name: "Pet Care",
  tagline: "High-performance, pH-balanced & veterinary-grade pet cosmetic formulations",
  shortDescription: "From tear-free shampoos and conditioning treatments to lick-safe paw balms and bio-enzymatic hygiene sprays, formulated with cosmetic precision and certified safety.",
  detailedDescription: "RAWMIN Skinology develops and manufactures specialized pet-care formulations for modern brands seeking reliable, quality-focused private-label and custom manufacturing solutions. Our cleanroom facilities, veterinary-aligned pH chemistry (6.5–7.5), and cosmetic-grade active benchmarks deliver clinically tested, cruelty-free, and high-stability grooming products tailored for dogs, cats, and professional salons.",
  image: "/images/products/pet-care/hero section image for pet care.png",
  highlights: [
    "Veterinary-aligned pet epidermal pH 6.5–7.5 balance",
    "100% Lick-safe, non-toxic & tear-free formulation standards",
    "Sulfate-free, paraben-free & biodegradable surfactant systems",
    "Scalable pilot batches from 1,000 units to automated multi-ton manufacturing"
  ]
};
