import type { T } from "@/lib/i18n";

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

export const offers = (t: T): Offer[] => [
  {
    slug: "bfsg-ready-check",
    number: "03",
    label: t("For Clarity", "Für Klarheit"),
    name: t("Fix What's Holding Your SaaS Back", "Beheben, was Ihre SaaS ausbremst"),
    what: t("UX/UI Audit + European Accessibility Act Check", "UX/UI-Audit + Barrierefreiheits-Check (BFSG / EAA)"),
    outcome: t(
      "Know exactly what to fix first. Get a prioritized list of quick wins that lift conversions and make your SaaS accessible, before it becomes a legal problem.",
      "Wissen, was Sie zuerst beheben sollten. Sie erhalten eine priorisierte Liste von Quick Wins, die Ihre Conversion steigern und Ihre SaaS barrierefrei machen, bevor daraus ein rechtliches Problem wird."
    ),
    price: t("€490", "490 €"),
    time: "",
    bullets: [
      t("Quick wins you can ship this week", "Quick Wins, die Sie diese Woche umsetzen"),
      t("Fewer drop-offs", "Weniger Absprünge"),
      t("Accessible for every user (WCAG 2.2 AA)", "Barrierefrei für alle Nutzer (WCAG 2.2 AA)"),
      t("Ready for enterprise and public-sector clients", "Bereit für Enterprise- und Behördenkunden"),
    ],
    href: "/contact",
    cta: t("Get my audit", "Audit anfragen"),
    pillar: t("Stay Compliant", "Rechtssicher bleiben"),
    save: t("Prioritized fix list in 3 days", "Priorisierte Fix-Liste in 3 Tagen"),
  },
  {
    slug: "product-redesign",
    number: "01",
    label: t("For Revenue", "Für mehr Umsatz"),
    name: t("Get More Paying Customers", "Mehr zahlende Kunden gewinnen"),
    what: t("Product Redesign that wins new customers and keeps existing ones", "Produkt-Redesign, das neue Kunden gewinnt und bestehende hält"),
    outcome: t(
      "Turn more trials into paying customers and keep existing users longer. Redesigned in 5–7 days.",
      "Mehr Testnutzer werden zu zahlenden Kunden und bestehende Nutzer bleiben länger. Redesign in 5–7 Tagen."
    ),
    price: t("€3,490", "3.490 €"),
    time: "",
    listTitle: t("Choose one result, or all four:", "Wählen Sie ein Ergebnis oder alle vier:"),
    bullets: [
      t("More sign-ups", "Mehr Registrierungen"),
      t("More trials become paying customers", "Mehr Testnutzer werden zahlende Kunden"),
      t("More self-serve upgrades", "Mehr Upgrades ohne Sales-Call"),
      t("Fewer cancellations", "Weniger Kündigungen"),
    ],
    href: "/redesign",
    cta: t("Get my redesign", "Redesign anfragen"),
    highlight: true,
    badge: t("Most popular", "Am beliebtesten"),
    pillar: t("Convert More", "Mehr konvertieren"),
    save: t("All 4 together: you save €970", "Alle 4 zusammen: Sie sparen 970 €"),
  },
  {
    slug: "ship-faster-design-system",
    number: "02",
    label: t("For Team Speed", "Für Team-Tempo"),
    name: t("Be Consistent Everywhere", "Überall einheitlich"),
    what: t("Get a scalable Design System for your product", "Ein skalierbares Design-System für Ihr Produkt"),
    outcome: t(
      "One design language in Figma and in code. Designers and developers use the same components, so your team ships faster and nothing looks inconsistent.",
      "Eine Designsprache in Figma und im Code. Designer und Entwickler nutzen dieselben Komponenten, so liefert Ihr Team schneller und nichts wirkt uneinheitlich."
    ),
    price: t("€5,990", "5.990 €"),
    time: "",
    listTitle: t("What your team gets:", "Was Ihr Team bekommt:"),
    bullets: [
      t("Faster feature releases", "Schnellere Feature-Releases"),
      t("One consistent look on every screen", "Ein einheitlicher Look auf jedem Screen"),
      t("Developers who stop guessing", "Entwickler, die nicht mehr raten müssen"),
      t("New team members productive from week one", "Neue Teammitglieder ab Woche eins produktiv"),
    ],
    href: "/contact",
    cta: t("Get my design system", "Design-System anfragen"),
    pillar: t("Ship Faster", "Schneller liefern"),
    save: t("Figma library + developer docs", "Figma-Bibliothek + Entwickler-Doku"),
  },
];

/** Modules for the Product Redesign calculator. */
export const modules = (t: T) => [
  {
    id: "landing",
    name: t("More sign-ups", "Mehr Registrierungen"),
    screen: t("Landing page", "Landingpage"),
    outcome: t("More visitors sign up or book a demo", "Mehr Besucher registrieren sich oder buchen eine Demo"),
    includes: t("Hero, value proposition, features, social proof and CTA sections", "Hero, Nutzenversprechen, Features, Social Proof und CTA-Bereiche"),
    days: 7,
    price: 1290,
  },
  {
    id: "onboarding",
    name: t("More trials become customers", "Mehr Testnutzer werden Kunden"),
    screen: t("Onboarding", "Onboarding"),
    outcome: t("New users see the value sooner and start paying", "Neue Nutzer sehen den Nutzen früher und werden zahlende Kunden"),
    includes: t("Sign-up, welcome, setup and first-value screens (up to 5)", "Registrierung, Willkommen, Einrichtung und erste Erfolgserlebnisse (bis zu 5 Screens)"),
    days: 7,
    price: 1490,
  },
  {
    id: "pricing",
    name: t("More self-serve upgrades", "Mehr Upgrades ohne Sales-Call"),
    screen: t("Pricing & checkout", "Preise & Checkout"),
    outcome: t("Users upgrade on their own, without a sales call", "Nutzer upgraden selbstständig, ohne Verkaufsgespräch"),
    includes: t("Pricing page, in-app upgrade modal and checkout", "Preisseite, In-App-Upgrade-Dialog und Checkout"),
    days: 5,
    price: 990,
  },
  {
    id: "cancel",
    name: t("Fewer cancellations", "Weniger Kündigungen"),
    screen: t("Cancel flow", "Kündigungsprozess"),
    outcome: t("Customers who want to cancel stay, pause or downgrade instead", "Kunden, die kündigen wollen, bleiben, pausieren oder wechseln stattdessen den Tarif"),
    includes: t("Cancel reasons, pause option, save offer and confirmation", "Kündigungsgründe, Pausieren-Option, Halteangebot und Bestätigung"),
    days: 5,
    price: 690,
  },
];

/** Sum of all module prices (same in every language). */
export const MODULES_TOTAL = 1290 + 1490 + 990 + 690;

export const addOn = (t: T) => ({
  id: "demo",
  name: t("Impress investors", "Investoren überzeugen"),
  screen: t("Investor demo kit", "Investoren-Demo-Kit"),
  outcome: t("Your product looks impressive in your deck, demo and website", "Ihr Produkt überzeugt in Pitch-Deck, Demo und auf der Website"),
  includes: t("Your redesigned screens as polished device mockups for your deck and website", "Ihre neu gestalteten Screens als hochwertige Geräte-Mockups für Deck und Website"),
  price: 490,
});

export const SPRINT_PRICE = 4900;
export const BUNDLE_DISCOUNT = 0.1; // 2–3 modules
export const ALL_FOUR_PRICE = 3490; // all 4 modules, instead of €4,460
export const QUICK_WINS_VALUE = 290;
export const quickWins = (t: T) => ({
  name: t("Quick-wins list", "Quick-Wins-Liste"),
  value: QUICK_WINS_VALUE,
  text: t("10 fixes your team can ship this week", "10 Verbesserungen, die Ihr Team diese Woche umsetzen kann"),
}); // free with 2+ modules

/** Bonus on /redesign: every booking gets quick fixes, two or more results get more of them. */
export const bonusFixes = (results: number) => (results >= 2 ? 10 : 3);
/** Real limit, set by Ali on 2026-12-25. Change it here when his capacity changes. */
export const PROJECTS_PER_MONTH = 3;
/** Example plan price behind "customers pay this back in a year". */
export const EXAMPLE_PLAN = 49;
