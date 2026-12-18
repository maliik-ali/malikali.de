/** Productized services shown as product cards (home) and detail pages. Prices are drafts, change here. */

export type Offer = {
  slug: string;
  number: string;
  name: string;
  outcome: string;
  price: string;
  time: string;
  bullets: string[];
  href: string;
  cta: string;
  highlight?: boolean;
};

export const offers: Offer[] = [
  {
    slug: "revenue-screen-redesign",
    number: "01",
    name: "Revenue Screen Redesign",
    outcome: "Turn the traffic you already have into paying customers.",
    price: "From €690",
    time: "per screen module · 5–7 days",
    bullets: [
      "Pick the screens that lose you money: landing, onboarding, pricing, cancel flow",
      "Figma designs for desktop + mobile, with a clickable prototype",
      "Developer-ready handoff, no calls needed",
    ],
    href: "/revenue-screen-redesign",
    cta: "See details & price",
    highlight: true,
  },
  {
    slug: "ship-faster-design-system",
    number: "02",
    name: "Ship-Faster Design System",
    outcome: "Your team ships faster, and every screen looks like one product.",
    price: "From €1,990",
    time: "10 days",
    bullets: [
      "Built from your live app, not from a template",
      "Figma components, variables and tokens",
      "Usage docs your developers actually follow",
    ],
    href: "/contact",
    cta: "Ask about it",
  },
  {
    slug: "bfsg-ready-check",
    number: "03",
    name: "BFSG-Ready Check",
    outcome: "Make your SaaS accessible and BFSG-ready, before it becomes a problem.",
    price: "€390",
    time: "5 days",
    bullets: [
      "WCAG 2.2 AA test of your key user flows",
      "Prioritised fix list with design solutions",
      "Optional: accessible components redesigned in Figma",
    ],
    href: "/contact",
    cta: "Ask about it",
  },
];

/** Modules for the Revenue Screen Redesign calculator. */
export const modules = [
  {
    id: "landing",
    name: "Landing Page",
    outcome: "More visitors sign up or book a demo",
    includes: "Hero, value proposition, features, social proof and CTA sections",
    days: 7,
    price: 1290,
  },
  {
    id: "onboarding",
    name: "Onboarding",
    outcome: "New users reach their “aha” moment faster and stay to pay",
    includes: "Sign-up, welcome, setup and first-value screens (up to 5)",
    days: 7,
    price: 1490,
  },
  {
    id: "pricing",
    name: "Pricing & Checkout",
    outcome: "Users upgrade on their own, without a sales call",
    includes: "Pricing page, in-app upgrade modal and checkout",
    days: 5,
    price: 990,
  },
  {
    id: "cancel",
    name: "Cancel Flow",
    outcome: "Fewer customers cancel",
    includes: "Cancel reasons, pause option, save offer and confirmation",
    days: 5,
    price: 690,
  },
] as const;

export const addOn = {
  id: "demo",
  name: "Investor Demo Kit",
  outcome: "Your product looks impressive to investors and big clients",
  includes: "Your redesigned screens as polished device mockups for your deck and website",
  price: 490,
} as const;

export const SPRINT_PRICE = 4900;
export const BUNDLE_DISCOUNT = 0.1; // 2+ modules
