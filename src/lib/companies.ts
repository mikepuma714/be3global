export type Accent = "gold" | "lime" | "teal";

export interface Company {
  id: string;
  name: string;
  tagline: string;
  description: string;
  href: string;
  /** Whether the link points to an external site or an internal anchor. */
  external: boolean;
  /** Path to a logo placed under /public/images. Falls back to a wordmark. */
  logo?: string;
  accent: Accent;
  /** Short stat chips shown on the card. */
  stats: { value: string; label: string }[];
}

export const companies: Company[] = [
  {
    id: "c21be3",
    name: "Century 21 BE3",
    tagline: "Florida's #1 Century 21 Brokerage",
    description:
      "Our cloud-based Florida real estate brokerage built for the modern agent inside the world's most recognized brand. A true 90% split, daily broker-led training, and marketing done for you.",
    href: "https://joinc21be3.com",
    external: true,
    logo: "/images/c21be3.png",
    accent: "gold",
    stats: [
      { value: "600+", label: "Agents" },
      { value: "$1.2B", label: "Annual Sales" },
      { value: "#1", label: "C21 in Florida" },
    ],
  },
  {
    id: "empower-ai",
    name: "Empower AI",
    tagline: "The All-In-One AI Operating System for Real Estate",
    description:
      "The complete AI operating system for agents and brokers. We white-label our platform for the world's top agents and brokers, powering thousands of professionals across the US and South America.",
    href: "https://getempowerai.com",
    external: true,
    logo: "/images/empowerlongwhite.png",
    accent: "teal",
    stats: [
      { value: "1000s", label: "Agents & Brokers" },
      { value: "2", label: "Continents" },
      { value: "AI", label: "White-Labeled" },
    ],
  },
  {
    id: "propchat",
    name: "PropChat",
    tagline: "An AI Chat Companion for Every Listing",
    description:
      "The world's first AI chatbot inside your listing. Buyers and tours get instant, real-time answers, comparisons, and support 24/7 — and every conversation becomes a lead.",
    href: "https://getpropchat.com",
    external: true,
    logo: "/images/propchatwhite.png",
    accent: "teal",
    stats: [
      { value: "24/7", label: "Showing Support" },
      { value: "1st", label: "In-Listing AI" },
      { value: "Free", label: "First Bot" },
    ],
  },
  {
    id: "be3-labs",
    name: "BE3 Labs",
    tagline: "We Build What's Next for Small Business",
    description:
      "Our consulting and build studio. From apps to AI operational consulting, we design and build AI tools, websites, and more for small businesses of any industry — at a price that actually works.",
    href: "#be3-labs",
    external: false,
    logo: "/images/be3labsnew.png",
    accent: "lime",
    stats: [
      { value: "Apps", label: "& Tools" },
      { value: "AI", label: "Consulting" },
      { value: "$", label: "Affordable" },
    ],
  },
];
