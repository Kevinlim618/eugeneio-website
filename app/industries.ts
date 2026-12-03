import { Building2, Clapperboard, Cpu, HeartPulse, House, Landmark, Plane, ShoppingCart } from "lucide-react";

export const industries = [
  { name: "FinTech", icon: Landmark, image: "fintech", summary: "Build low-latency payment and ledger services with reliable reconciliation." },
  { name: "Healthcare", icon: HeartPulse, image: "healthcare", summary: "Build clinical workflows that bring appointments, documentation, and patient records together." },
  { name: "E-commerce & Retail", icon: ShoppingCart, image: "retail", summary: "Build storefronts with fast product discovery and reliable checkout." },
  { name: "SaaS & Enterprise", icon: Building2, image: "enterprise", summary: "Build multi-tenant products with clear account boundaries and configurable workflows." },
  { name: "AI & Technology", icon: Cpu, image: "ai-technology", summary: "Integrate language models with application data, search, and existing workflows." },
  { name: "Real Estate", icon: House, image: "real-estate", summary: "Build property search and management tools that bring listings, inquiries, and appointments together." },
  { name: "Media & Entertainment", icon: Clapperboard, image: "media", summary: "Build publishing platforms that manage content from upload through delivery." },
  { name: "Travel & Hospitality", icon: Plane, image: "travel", summary: "Build booking and guest-service systems that coordinate availability, reservations, and operational requests." },
] as const;




