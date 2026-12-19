/** Productized services shown as product cards (home) and detail pages. Prices are drafts, change here. */

export type Offer = {
  slug: string;
  number: string;
  label: string;
  name: string;
  what: string;
  outcome: string;
  price: string;
  time: string;
  bullets: string[];
  /** Optional price per bullet, shown right-aligned. */
  bulletPrices?: string[];
  listTitle?: string;
  href: string;
  cta: string;
  highlight?: boolean;
  badge?: string;
  pillar: string;
  save?: string;
};

export const offers: Offer[] = [
  {
    slug: "bfsg-ready-check",
    number: "03",
    label: "For Quick Wins",
    name: "Fix What's Holding Your SaaS Back",
    what: "UX/UI Audit + Accessibility Check (EAA / BFSG)",
    outcome: "Know exactly what to fix first. Get a prioritized list of quick wins that lift conversions and make your SaaS accessible, before it becomes a legal problem.",
    price: "€390",
    time: "incl. VAT",
    bullets: [
      "Quick wins you can ship this week",
      "Fewer drop-offs",
      "Accessible for every user (WCAG 2.2 AA)",
      "Ready for enterprise and public-sector clients",
    ],
    href: "/contact",
    cta: "Get my audit",
    badge: "New",
    pillar: "Stay compliant",
    save: "Prioritized fix list in 3 days",
  },
  {
    slug: "revenue-screen-redesign",
    number: "01",
    label: "For Revenue",
    name: "Get More Paying Customers",
    what: "Product Redesign that wins new customers and keeps existing ones",
    outcome: "Turn more trials into paying customers and keep existing users longer. Redesigned in 5–7 days.",
    price: "€3,490",
    time: "incl. VAT",
    listTitle: "Choose one result, or all four:",
    bullets: [
      "More sign-ups",
      "More trials become paying customers",
      "More self-serve upgrades",
      "Fewer cancellations",
    ],
    href: "/saas/more-paying-customers",
    cta: "Choose your result",
    highlight: true,
    badge: "Most popular",
    pillar: "Convert more",
    save: "All 4 together: you save €970",
  },
  {
    slug: "ship-faster-design-system",
    number: "02",
    label: "For Team Speed",
    name: "Be Consistent Everywhere",
    what: "Get a scalable Design System for your product",
    outcome: "One design language in Figma and in code. Designers and developers use the same components, so your team ships faster and nothing looks inconsistent.",
    price: "€5,990",
    time: "incl. VAT",
    listTitle: "What your team gets:",
    bullets: [
      "Faster feature releases",
      "One consistent look on every screen",
      "Developers who stop guessing",
      "New team members productive from week one",
    ],
    href: "/contact",
    cta: "Get my design system",
    pillar: "Ship faster",
    save: "Figma library + developer docs",
  },
];

/** Modules for the Revenue Screen Redesign calculator. */
export const modules = [
  {
    id: "landing",
    name: "More Sign-ups",
    screen: "Landing page",
    outcome: "More visitors sign up or book a demo",
    includes: "Hero, value proposition, features, social proof and CTA sections",
    days: 7,
    price: 1290,
  },
  {
    id: "onboarding",
    name: "More Trials Become Customers",
    screen: "Onboarding",
    outcome: "New users reach their “aha” moment faster and stay to pay",
    includes: "Sign-up, welcome, setup and first-value screens (up to 5)",
    days: 7,
    price: 1490,
  },
  {
    id: "pricing",
    name: "More Self-Serve Upgrades",
    screen: "Pricing & checkout",
    outcome: "Users upgrade on their own, without a sales call",
    includes: "Pricing page, in-app upgrade modal and checkout",
    days: 5,
    price: 990,
  },
  {
    id: "cancel",
    name: "Fewer Cancellations",
    screen: "Cancel flow",
    outcome: "Customers who want to cancel stay, pause or downgrade instead",
    includes: "Cancel reasons, pause option, save offer and confirmation",
    days: 5,
    price: 690,
  },
] as const;

export const addOn = {
  id: "demo",
  name: "Impress Investors",
  screen: "Investor demo kit",
  outcome: "Your product looks impressive in your deck, demo and website",
  includes: "Your redesigned screens as polished device mockups for your deck and website",
  price: 490,
} as const;

export const SPRINT_PRICE = 4900;
export const BUNDLE_DISCOUNT = 0.1; // 2–3 modules
export const ALL_FOUR_PRICE = 3490; // all 4 modules, instead of €4,460
export const QUICK_WINS = { name: "Quick-Wins list", value: 290, text: "10 fixes your team can ship this week" }; // free with 2+ modules
