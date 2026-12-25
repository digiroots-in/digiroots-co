export interface PortfolioProject {
  slug: string;
  title: string;
  subtitle: string;
  url: string;
  tags: string[];
  accent: string;
  surface: string;
  image: string;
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
    accent: "#7ae559",
    image: "/grids/hotel-maimarathi.png",
  },
  {
    id: "creative-kmhaval",
    client: "K. MHAVAL SARAF",
    category: "LUXURY JEWELLERY VISUALS",
    title: "HERITAGE GOLD EDITORIAL GRID",
    url: "https://www.instagram.com/kmhaval_saraf/",
    accent: "#d5ebd3",
    image: "/grids/kmhaval-saraf.png",
  },
  {
    id: "creative-adarsh",
    client: "ADARSH INSTITUTE",
    category: "EDUCATION & ADMISSION CREATIVES",
    title: "HIGH-CONVERSION CAROUSEL SYSTEM",
    url: "https://www.instagram.com/adarshinstituteandstudycentre/",
    accent: "#7ae559",
    image: "/grids/adarsh-institute.png",
  },
  {
    id: "creative-krushnamayee",
    client: "KRUSHNAMAYEE HOMESTAY",
    category: "BOUTIQUE HOSPITALITY BRANDING",
    title: "KOLHAPUR STAYCATION STORYTELLING",
    url: "https://www.instagram.com/krushnamayee.homestaykolhapur/",
    accent: "#d5ebd3",
    image: "/grids/krushnamayee.png",
  },
  {
    id: "creative-homall",
    client: "HOMALL.IN",
    category: "HOME & LIFESTYLE CREATIVES",
    title: "PRODUCT LAUNCH & CATALOG POSTS",
    url: "https://www.instagram.com/homall.in/",
    accent: "#7ae559",
    image: "/grids/homall.png",
  },
  {
    id: "creative-bespoke",
    client: "BESPOKE DESIGN",
    category: "ARCHITECTURE & INTERIORS",
    title: "MINIMALIST SPATIAL FEED DESIGN",
    url: "https://www.instagram.com/bespoke.design_/",
    accent: "#d5ebd3",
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
    accent: "#7ae559",
    surface: "#f2f7f2",
    image: "/work/aps-translines.png",
  },
  {
    slug: "ambaai-infra",
    title: "AMBAAI INFRA",
    subtitle: "MODERN INFRASTRUCTURE & REAL ESTATE DIGITAL EXPERIENCE",
    url: "https://ambaai-react.vercel.app/",
    tags: ["REACT", "UI/UX", "STRATEGY"],
    accent: "#d5ebd3",
    surface: "#e5efe5",
    image: "/work/ambaai-infra.png",
  },
  {
    slug: "magiceye-3d",
    title: "MAGICEYE 3D",
    subtitle: "INTERACTIVE 3D VISUALIZATION & SPATIAL STUDIO WEB",
    url: "https://magiceye-sepia.vercel.app/",
    tags: ["3D WEB", "MOTION", "DEVELOPMENT"],
    accent: "#7ae559",
    surface: "#f2f7f2",
    image: "/work/magiceye-3d.png",
  },
  {
    slug: "lucky-furnishing",
    title: "LUCKY FURNISHING",
    subtitle: "CURATED INTERIOR & BESPOKE FURNISHING SHOWROOM",
    url: "https://lucky-furniture-web.vercel.app/",
    tags: ["E-COMMERCE", "CATALOG", "DESIGN"],
    accent: "#d5ebd3",
    surface: "#e5efe5",
    image: "/work/lucky-furnishing.png",
  },
  {
    slug: "kodoli-merchant-patasanstha",
    title: "KODOLI MERCHANT",
    subtitle: "TRUSTED COOPERATIVE BANKING & MEMBER PORTAL",
    url: "https://kodoli-merchant.vercel.app/",
    tags: ["FINTECH", "PORTAL", "ACCESSIBILITY"],
    accent: "#7ae559",
    surface: "#f2f7f2",
    image: "/work/kodoli-merchant.png",
  },
  {
    slug: "bespoke-brand-campaigns",
    title: "SOCIAL & BRAND SUITE",
    subtitle: "SOCIAL & BRAND CAMPAIGNS FOR REGIONAL BRANDS",
    url: "https://www.instagram.com/bespoke.design_/",
    tags: ["SOCIAL MEDIA", "CONTENT", "GROWTH"],
    accent: "#d5ebd3",
    surface: "#e5efe5",
    image: "/grids/bespoke-design.png",
  },
];

export const CLIENT_WORKS: ClientWork[] = [
  {
    name: "HOTEL MAI MARATHI",
    shortName: "MAI MARATHI",
    category: "HOSPITALITY & CULINARY",
    instagramUrl: "https://www.instagram.com/hotel_maimarathi/",
    accent: "#7ae559",
    logoSrc: "/logos/hotel-maimarathi.jpg",
    isAvatar: true,
  },
  {
    name: "ADARSH INSTITUTE & STUDY CENTRE",
    shortName: "ADARSH INSTITUTE",
    category: "EDUCATION & COACHING",
    instagramUrl: "https://www.instagram.com/adarshinstituteandstudycentre/",
    accent: "#08330d",
    logoSrc: "/logos/adarsh-institute.jpg",
    isAvatar: true,
  },
  {
    name: "K. MHAVAL SARAF",
    shortName: "K. MHAVAL SARAF",
    category: "FINE JEWELLERY",
    instagramUrl: "https://www.instagram.com/kmhaval_saraf/",
    accent: "#7ae559",
    logoSrc: "/logos/kmhaval-saraf.jpg",
    isAvatar: true,
  },
  {
    name: "KRUSHNAMAYEE HOMESTAY",
    shortName: "KRUSHNAMAYEE",
    category: "BOUTIQUE HOSPITALITY",
    instagramUrl: "https://www.instagram.com/krushnamayee.homestaykolhapur/",
    accent: "#08330d",
    logoSrc: "/logos/krushnamayee.jpg",
    isAvatar: true,
  },
  {
    name: "HOMALL",
    shortName: "HOMALL.IN",
    category: "HOME & LIFESTYLE",
    instagramUrl: "https://www.instagram.com/homall.in/",
    accent: "#7ae559",
    logoSrc: "/logos/homall.jpg",
    isAvatar: true,
  },
  {
    name: "BESPOKE DESIGN",
    shortName: "BESPOKE DESIGN",
    category: "ARCHITECTURE & INTERIORS",
    instagramUrl: "https://www.instagram.com/bespoke.design_/",
    accent: "#08330d",
    logoSrc: "/logos/bespoke-design.jpg",
    isAvatar: true,
  },
  {
    name: "APS TRANSLINES",
    shortName: "APS TRANSLINES",
    category: "LOGISTICS & FLEET",
    instagramUrl: "https://apstranslines.com/",
    accent: "#7ae559",
    logoSrc: "/logos/aps-translines.png",
  },
  {
    name: "AMBAAI INFRA",
    shortName: "AMBAAI INFRA",
    category: "INFRASTRUCTURE",
    instagramUrl: "https://ambaai-react.vercel.app/",
    accent: "#08330d",
    logoSrc: "/logos/ambaai-infra.jpg",
  },
  {
    name: "MAGICEYE 3D",
    shortName: "MAGICEYE 3D",
    category: "3D VISUALIZATION",
    instagramUrl: "https://magiceye-sepia.vercel.app/",
    accent: "#7ae559",
  },
  {
    name: "LUCKY FURNISHING",
    shortName: "LUCKY FURNISHING",
    category: "INTERIOR RETAIL",
    instagramUrl: "https://lucky-furniture-web.vercel.app/",
    accent: "#08330d",
    logoSrc: "/logos/lucky-furnishing.svg",
  },
  {
    name: "KODOLI MERCHANT",
    shortName: "KODOLI MERCHANT",
    category: "COOPERATIVE FINTECH",
    instagramUrl: "https://kodoli-merchant.vercel.app/",
    accent: "#7ae559",
    logoSrc: "/logos/kodoli-merchant.png",
  },
];

export const SERVICES_RIBBON = [
  {
    id: "service-web",
    eyebrow: "01 / Websites",
    title: "Web design & development",
    description:
      "Fast, clear websites that load quickly on any phone and turn visitors into calls and WhatsApp enquiries.",
    cta: "Websites",
    href: "/website-development-kolhapur",
    accent: "#7ae559",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "service-social",
    eyebrow: "02 / Social & creatives",
    title: "Social media & reels",
    description:
      "Posts, reels and Instagram brand systems your customers actually stop for — planned and published consistently.",
    cta: "Social",
    href: "/social-media-marketing-kolhapur",
    accent: "#d5ebd3",
    image:
      "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "service-growth",
    eyebrow: "03 / Branding & ads",
    title: "Branding, SEO & ads",
    description:
      "Identities, Google visibility and Meta/Google ad campaigns that turn attention into enquiries you can measure.",
    cta: "Growth",
    href: "/digital-marketing-agency-kolhapur",
    accent: "#7ae559",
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
