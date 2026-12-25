export interface PortfolioProject {
  slug: string;
  title: string;
  subtitle: string;
  url: string;
  tags: string[];
  accent: string;
  surface: string;
  image: string;
  video?: string;
  poster?: string;
}

export interface CreativeSlide {
  id: string;
  client: string;
  category: string;
  title: string;
  url: string;
  accent: string;
  image: string;
}

export interface ClientWork {
  name: string;
  shortName: string;
  category: string;
  instagramUrl: string;
  accent: string;
  logoSrc?: string;
  isAvatar?: boolean;
}

export const GRAPHIC_CREATIVES: CreativeSlide[] = [
  {
    id: "creative-maimarathi",
    client: "HOTEL MAI MARATHI",
    category: "SOCIAL MEDIA & CULINARY CAMPAIGN",
    title: "AUTHENTIC FLAVORS & REEL SERIES",
    url: "https://www.instagram.com/hotel_maimarathi/",
    accent: "#78B828",
    image: "/grids/hotel-maimarathi.png",
  },
  {
    id: "creative-kmhaval",
    client: "K. MHAVAL SARAF",
    category: "LUXURY JEWELLERY VISUALS",
    title: "HERITAGE GOLD EDITORIAL GRID",
    url: "https://www.instagram.com/kmhaval_saraf/",
    accent: "#E5F7DD",
    image: "/grids/kmhaval-saraf.png",
  },
  {
    id: "creative-adarsh",
    client: "ADARSH INSTITUTE",
    category: "EDUCATION & ADMISSION CREATIVES",
    title: "HIGH-CONVERSION CAROUSEL SYSTEM",
    url: "https://www.instagram.com/adarshinstituteandstudycentre/",
    accent: "#78B828",
    image: "/grids/adarsh-institute.png",
  },
  {
    id: "creative-krushnamayee",
    client: "KRUSHNAMAYEE HOMESTAY",
    category: "BOUTIQUE HOSPITALITY BRANDING",
    title: "KOLHAPUR STAYCATION STORYTELLING",
    url: "https://www.instagram.com/krushnamayee.homestaykolhapur/",
    accent: "#E5F7DD",
    image: "/grids/krushnamayee.png",
  },
  {
    id: "creative-homall",
    client: "HOMALL.IN",
    category: "HOME & LIFESTYLE CREATIVES",
    title: "PRODUCT LAUNCH & CATALOG POSTS",
    url: "https://www.instagram.com/homall.in/",
    accent: "#78B828",
    image: "/grids/homall.png",
  },
  {
    id: "creative-bespoke",
    client: "BESPOKE DESIGN",
    category: "ARCHITECTURE & INTERIORS",
    title: "MINIMALIST SPATIAL FEED DESIGN",
    url: "https://www.instagram.com/bespoke.design_/",
    accent: "#E5F7DD",
    image: "/grids/bespoke-design.png",
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: "aps-translines",
    title: "APS TRANSLINES",
    subtitle: "ENTERPRISE LOGISTICS & FLEET OPERATIONS PLATFORM",
    url: "https://apstranslines.com/",
    tags: ["WEB DESIGN", "NEXT.JS", "BRANDING"],
    accent: "#78B828",
    surface: "#F0FBE8",
    image: "/work/aps-translines.png",
    video: "/work/videos/aps-translines.webm",
    poster: "/work/aps-translines.png",
  },
  {
    slug: "ambaai-infra",
    title: "AMBAAI INFRA",
    subtitle: "MODERN INFRASTRUCTURE & REAL ESTATE DIGITAL EXPERIENCE",
    url: "https://ambaai-react.vercel.app/",
    tags: ["REACT", "UI/UX", "STRATEGY"],
    accent: "#E5F7DD",
    surface: "#E5F7DD",
    image: "/work/ambaai-infra.png",
    video: "/work/videos/ambaai-infra.webm",
    poster: "/work/ambaai-infra.png",
  },
  {
    slug: "magiceye-3d",
    title: "MAGICEYE 3D",
    subtitle: "INTERACTIVE 3D VISUALIZATION & SPATIAL STUDIO WEB",
    url: "https://magiceye-sepia.vercel.app/",
    tags: ["3D WEB", "MOTION", "DEVELOPMENT"],
    accent: "#78B828",
    surface: "#F0FBE8",
    image: "/work/magiceye-3d.png",
    video: "/work/videos/magiceye-3d.webm",
    poster: "/work/magiceye-3d.png",
  },
  {
    slug: "lucky-furnishing",
    title: "LUCKY FURNISHING",
    subtitle: "CURATED INTERIOR & BESPOKE FURNISHING SHOWROOM",
    url: "https://lucky-furniture-web.vercel.app/",
    tags: ["E-COMMERCE", "CATALOG", "DESIGN"],
    accent: "#E5F7DD",
    surface: "#E5F7DD",
    image: "/work/lucky-furnishing.png",
    video: "/work/videos/lucky-furnishing.webm",
    poster: "/work/lucky-furnishing.png",
  },
  {
    slug: "kodoli-merchant-patasanstha",
    title: "KODOLI MERCHANT",
    subtitle: "TRUSTED COOPERATIVE BANKING & MEMBER PORTAL",
    url: "https://kodoli-merchant.vercel.app/",
    tags: ["FINTECH", "PORTAL", "ACCESSIBILITY"],
    accent: "#78B828",
    surface: "#F0FBE8",
    image: "/work/kodoli-merchant.png",
    video: "/work/videos/kodoli-merchant-patasanstha.webm",
    poster: "/work/kodoli-merchant.png",
  },
  {
    slug: "bespoke-brand-campaigns",
    title: "SOCIAL & BRAND SUITE",
    subtitle: "HIGH-CONVERTING CAMPAIGNS FOR 6+ REGIONAL LEADERS",
    url: "https://www.instagram.com/bespoke.design_/",
    tags: ["SOCIAL MEDIA", "CONTENT", "GROWTH"],
    accent: "#E5F7DD",
    surface: "#E5F7DD",
    image: "/grids/bespoke-design.png",
  },
];

export const CLIENT_WORKS: ClientWork[] = [
  {
    name: "HOTEL MAI MARATHI",
    shortName: "MAI MARATHI",
    category: "HOSPITALITY & CULINARY",
    instagramUrl: "https://www.instagram.com/hotel_maimarathi/",
    accent: "#78B828",
    logoSrc: "/logos/hotel-maimarathi.jpg",
    isAvatar: true,
  },
  {
    name: "ADARSH INSTITUTE & STUDY CENTRE",
    shortName: "ADARSH INSTITUTE",
    category: "EDUCATION & COACHING",
    instagramUrl: "https://www.instagram.com/adarshinstituteandstudycentre/",
    accent: "#0D451F",
    logoSrc: "/logos/adarsh-institute.jpg",
    isAvatar: true,
  },
  {
    name: "K. MHAVAL SARAF",
    shortName: "K. MHAVAL SARAF",
    category: "FINE JEWELLERY",
    instagramUrl: "https://www.instagram.com/kmhaval_saraf/",
    accent: "#78B828",
    logoSrc: "/logos/kmhaval-saraf.jpg",
    isAvatar: true,
  },
  {
    name: "KRUSHNAMAYEE HOMESTAY",
    shortName: "KRUSHNAMAYEE",
    category: "BOUTIQUE HOSPITALITY",
    instagramUrl: "https://www.instagram.com/krushnamayee.homestaykolhapur/",
    accent: "#0D451F",
    logoSrc: "/logos/krushnamayee.jpg",
    isAvatar: true,
  },
  {
    name: "HOMALL",
    shortName: "HOMALL.IN",
    category: "HOME & LIFESTYLE",
    instagramUrl: "https://www.instagram.com/homall.in/",
    accent: "#78B828",
    logoSrc: "/logos/homall.jpg",
    isAvatar: true,
  },
  {
    name: "BESPOKE DESIGN",
    shortName: "BESPOKE DESIGN",
    category: "ARCHITECTURE & INTERIORS",
    instagramUrl: "https://www.instagram.com/bespoke.design_/",
    accent: "#0D451F",
    logoSrc: "/logos/bespoke-design.jpg",
    isAvatar: true,
  },
  {
    name: "APS TRANSLINES",
    shortName: "APS TRANSLINES",
    category: "LOGISTICS & FLEET",
    instagramUrl: "https://apstranslines.com/",
    accent: "#78B828",
    logoSrc: "/logos/aps-translines.png",
  },
  {
    name: "AMBAAI INFRA",
    shortName: "AMBAAI INFRA",
    category: "INFRASTRUCTURE",
    instagramUrl: "https://ambaai-react.vercel.app/",
    accent: "#0D451F",
    logoSrc: "/logos/ambaai-infra.jpg",
  },
  {
    name: "MAGICEYE 3D",
    shortName: "MAGICEYE 3D",
    category: "3D VISUALIZATION",
    instagramUrl: "https://magiceye-sepia.vercel.app/",
    accent: "#78B828",
  },
  {
    name: "LUCKY FURNISHING",
    shortName: "LUCKY FURNISHING",
    category: "INTERIOR RETAIL",
    instagramUrl: "https://lucky-furniture-web.vercel.app/",
    accent: "#0D451F",
    logoSrc: "/logos/lucky-furnishing.svg",
  },
  {
    name: "KODOLI MERCHANT",
    shortName: "KODOLI MERCHANT",
    category: "COOPERATIVE FINTECH",
    instagramUrl: "https://kodoli-merchant.vercel.app/",
    accent: "#78B828",
    logoSrc: "/logos/kodoli-merchant.png",
  },
];

export const SERVICES_RIBBON = [
  {
    id: "service-web",
    eyebrow: "01 / WEB ENGINEERING",
    title: "WEB DESIGN & DEVELOPMENT",
    description:
      "HIGH-SPEED NEXT.JS & REACT PLATFORMS ENGINEERED FOR CONVERSION, ACCESSIBILITY, AND SCALE.",
    cta: "WEB & UI",
    href: "/website-development-kolhapur",
    accent: "#78B828",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "service-social",
    eyebrow: "02 / GRAPHIC & SOCIAL STUDIO",
    title: "SOCIAL MEDIA & CREATIVES",
    description:
      "SCROLL-STOPPING GRAPHIC DESIGN, REELS PRODUCTION, AND INSTAGRAM BRAND SYSTEMS THAT BUILD LOYALTY.",
    cta: "CREATIVES",
    href: "/social-media-marketing-kolhapur",
    accent: "#AFD883",
    image:
      "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "service-growth",
    eyebrow: "03 / STRATEGY & PERFORMANCE",
    title: "BRANDING & GROWTH",
    description:
      "FULL-FUNNEL PERFORMANCE CAMPAIGNS, SEO, AND VISUAL IDENTITIES THAT TURN ATTENTION INTO REVENUE.",
    cta: "GROWTH",
    href: "/digital-marketing-agency-kolhapur",
    accent: "#E5F7DD",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
  },
];

export const TESTIMONIALS = [
  {
    author: "APS TRANSLINES",
    role: "LOGISTICS PARTNER",
    quote:
      "DIGIROOTS TRANSLATED OUR OPERATIONS INTO A SHARP, MODERN PLATFORM THAT IMMEDIATELY ELEVATED CLIENT TRUST.",
  },
  {
    author: "HOTEL MAI MARATHI",
    role: "HOSPITALITY BRAND",
    quote:
      "THEIR SOCIAL STORYTELLING AND VISUAL CONSISTENCY BROUGHT A MEASURABLE SURGE IN DAILY FOOTFALL AND REACH.",
  },
];
