import { framer } from "@/lib/utils";

export type Project = {
  slug: string;
  card: string; // title on the lime label
  cover: string;
  banner: string; // wide image under the case-study header
  eyebrow: string;
  title: [string, string];
  summary: string;
  info: { label: string; value: string }[];
  body: string; // trusted HTML authored here
  gallery: string[];
  related: string[];
};

/** What a project card needs. Send only this to the browser, not the whole case study. */
export type ProjectCard = Pick<Project, "slug" | "card" | "cover">;
export const toCard = ({ slug, card, cover }: Project): ProjectCard => ({ slug, card, cover });

export const projects: Project[] = [
  {
    slug: "aip",
    card: "AI-SaaS Platform",
    cover: framer("OaHXqp7XgnMy3p8x2AKR1r78zQ.png"),
    banner: framer("g9c2gtOieqPd5XEghHVNsLPTaog.png"),
    eyebrow: "AI-Based",
    title: ["SaaS", "Platform"],
    summary: "Led product design for a responsive web and mobile app, covering user flows, UX strategy, and UI systems.",
    info: [
      { value: "5K+", label: "Users during MVP" },
      { value: "1M+", label: "App downloads" },
      { value: "85%", label: "Students satisfied" },
    ],
    body: `<p>Led end-to-end product design for an AI-powered learning platform (web and mobile), starting from a blank slate. Defined product structure, core user flows, and scalable UI systems to turn an abstract idea into a usable MVP. Improved onboarding and core workflows through user testing and iteration. Delivered developer-ready Figma designs within a cross-functional team, helping the product scale to 1M+ users.</p><h4>Problem</h4><p>Students rely on multiple disconnected tools (notes, flashcards, tutors), making learning: fragmented time-consuming hard to stay consistent Existing solutions focused on adding features instead of simplifying the learning experience.</p><h4>Product Definition</h4><p>Starting from scratch, I helped shape the product by:</p><ul><li>Identifying core use cases (test prep, summaries, flashcards, tutoring)</li><li>Prioritizing features based on user value, not complexity</li><li>Structuring the product into a <strong>guided learning system instead of a tool collection</strong></li></ul><p>👉 The goal was not to build more features, but to create a <strong>clear learning journey</strong></p><h4>Key Insight</h4><p>Early exploration showed:</p><ul><li>Users don’t need more study tools → they need <strong>clarity and structure</strong></li><li>Too many options increase drop-off</li><li>A guided flow improves engagement more than feature depth</li></ul><h4>Solution</h4><p>Designed onboarding to place users into a personalized learning path</p><ul><li>Created structured workflows for key features (flashcards, summaries, test prep)</li><li>Built a modular UI system to support multiple features without overwhelming users</li><li>Designed consistent experiences across web, mobile, and tablet</li><li>Established a scalable design system for future product growth</li><li>Delivered developer-ready Figma files for implementation</li></ul><h4>Impact</h4><p>MVP reached 5,000 users within 90 days of launch</p><ul><li>Contributed to scaling the platform to 1M+ users</li><li>Enabled faster product iteration through a structured design system</li><li>Improved clarity and usability across the core learning experience</li></ul>`,
    gallery: [
      "WZHalQcJIFoZi26A0BkJhRf0.png", "huirUNF6P3VM4G6TbqqAwABefk.png", "ZKhkk1HwNZRa0iY5fFBLUvdZUo.png",
      "0Cdt45ShSg2OiVS4tMVv9ljXdU.png", "DHuUOfgFdgFzq8pV0SxFbfBg0mE.png", "uSrE6R4KzudU16i0j6EIqMXefU.png",
      "Z4nsFLS7NI8D0UCs96LcRb9djeo.png", "BEseav3RexWlV3poHZL9rbrtyFQ.png", "OjBDrFJiQDhK7zliQazZzmjRlcI.png",
    ].map(framer),
    related: ["b2b", "sag"],
  },
  {
    slug: "b2b",
    card: "B2B Home Renovation Platform",
    cover: framer("DoI2PBhiOlOy6TmtkWZlXXOUZQ.png"),
    banner: framer("o4KfFjoCvI06UNfzSDt93PsljM.png"),
    eyebrow: "Home Renovation",
    title: ["B2B", "Platform"],
    summary: "Designed end to end web and mobile experiences, structuring the platform into clear, scalable user flows.",
    info: [
      { value: "500+", label: "Screens Designed" },
      { value: "62%", label: "Increased Conversion" },
      { value: "85%", label: "Service Providers satisfied" },
    ],
    body: `<p>Home Gig is a B2B Home Renovation Platform connecting homeowners with service providers for renovation projects. Led user research and designed core web and mobile experiences, structuring the platform into clear, scalable user flows. Unified the product using Material Design across 100+ screens and improved conversion rate by 62% through data-driven UX decisions.</p><h4>Problem</h4><p>Unlike freelance marketplaces, home renovation platforms face:</p><ul><li>unclear project requirements</li><li>inconsistent pricing expectations</li><li>chaotic communication between homeowners and providers</li></ul><p>This leads to poor matches, wasted time, and low trust on both sides.</p><h4>Key Insight</h4><p>A direct copy of freelance marketplaces doesn’t work here.</p><p>👉 Homeowners need <strong>guided input and clarity before matching</strong><br>👉 Service providers need <strong>qualified leads, not volume</strong></p><h4>Solution</h4><p>Transformed the Upwork-style bidding model into a <strong>structured job posting system</strong> tailored for home renovation</p><ul><li>Designed <strong>guided project creation flows</strong> to reduce vague requirements and improve estimate accuracy</li><li>Built a <strong>controlled bidding experience</strong> to prevent spam and irrelevant outreach</li><li>Introduced <strong>fair lead distribution logic</strong> to avoid provider competition imbalance</li><li>Created a scalable design system across 100+ screens for consistent product growth</li></ul><h4>Impact</h4><p>Increased conversion rate by <strong>62%</strong> through structured flows and improved matching quality</p><ul><li>Reduced communication friction by replacing unstructured messaging with guided interactions</li><li>Delivered a scalable foundation for a two-sided marketplace product</li></ul>`,
    gallery: [
      "4d2jP5pNfyMwmd5oNGOBfwGRk.png", "HbPqhrRP4TNDNVfXcEwwItfpJrc.png", "sWtsq1VXPTOiB7G91s8tP1YFq0s.png",
      "RHaXUOx7vjrxVZJ5FgdUORMfFXU.png", "KxlAupvcLVzQbyEhbr8NSyKs61Y.png", "yv0VU3vMkzrArZGUl6PmOFvklQ.png",
      "Loa7Gvz9jlThOhu7iBUREqfSPc.png", "f8u0r1ONjMXdCU8QXFllMnLFEUA.png", "p46pZ8TGXFAeL1TbvP9DMH2S7g.png",
      "DbwdXV9Lct2ol0NxsNf4q80ihGM.png", "pgHH83ZX9D8fPctr1KQ7EQ16GM.png", "j8UMtdjoQwiPMZLFDsiXLHTOYE.png",
    ].map(framer),
    related: ["aip", "mtb"],
  },
  {
    slug: "sag",
    card: "SaaS Design Agency Rebranded",
    cover: framer("1awGVfn2lW2BYezaROfAkTbkIKw.png"),
    banner: framer("1CjzmLVcFkv3x4SWN4YOOorkHJM.png"),
    eyebrow: "SaaS",
    title: ["Agency", "Redesign"],
    summary: "Redesigned the SaaS Agency website to enhance user experience and boost conversion rates.",
    info: [
      { value: "95%", label: "Client Satisfaction" },
      { value: "30%", label: "Conversion Increased" },
      { value: "100%", label: "Responsive Design" },
    ],
    body: `<p>Led the redesign and rebranding of a SaaS design agency website to improve user experience and increase client acquisition. Transformed a visually appealing but low-converting site into a structured, conversion-driven experience. Increased conversion rate by 30% through improved navigation, clear messaging, and stronger call-to-actions.</p><h4>Problem</h4><p>Despite strong visual design, the website struggled to convert visitors into clients:</p><ul><li>low conversion rate despite steady traffic</li><li>unclear navigation across services and portfolio</li><li>weak or missing call-to-actions</li><li>inconsistent branding that diluted trust</li></ul><p>👉 The site looked good, but <strong>failed to guide users toward action</strong></p><h4>Key Insight</h4><p>Analysis and user feedback showed:</p><ul><li>Users were interested, but <strong>didn’t know what to do next</strong></li><li>Portfolio and services lacked <strong>clear structure and hierarchy</strong></li><li>Visual design alone wasn’t enough → <strong>decision-making friction was high</strong></li></ul><p>👉 The problem wasn’t aesthetics—it was <strong>lack of clarity and direction</strong></p><h4>Solution</h4><p>Redesigned the website with a <strong>conversion-first structure</strong>, guiding users from landing → trust → action</p><ul><li>Simplified navigation to make services and portfolio <strong>easier to explore and understand</strong></li><li>Introduced <strong>clear, strategically placed CTAs</strong> to drive client inquiries</li><li>Reworked branding to create a <strong>consistent and trustworthy identity</strong></li><li>Built high-fidelity designs and prototypes, validated through usability and A/B testing</li></ul><h4>Impact</h4><p>Increased conversion rate by <strong>30%</strong></p><ul><li>Improved user engagement and time spent on site</li><li>Increased client inquiries and project sign-ups</li><li>Strengthened brand perception and clarity of services</li></ul>`,
    gallery: ["7KLcPYouVc5BJYPvkyzoMLSlp4.webp", "aVBHeTFzXkqZguhSlqajla6ojI.webp"].map(framer),
    related: ["aip", "mtb"],
  },
  {
    slug: "mtb",
    card: "ED Tech Platform Redesign",
    cover: framer("ribx5IjEpELa7snA0ZeG0FOY.png"),
    banner: framer("PrV1Ji1m3GhywS7Z1DZk5g556g.png"),
    eyebrow: "ED Tech",
    title: ["Platform", "Redesign"],
    summary: "Awwward-winning Mathematics learning platform, helping over 1 million students worldwide.",
    info: [
      { value: "1M+", label: "Platform users" },
      { value: "30%", label: "Bounce rate reduced" },
      { value: "15%", label: "Conversion Increased" },
    ],
    body: `<p>Led the redesign of an award-winning German EdTech platform, improving usability, readability, and conversion across a content-heavy experience. Transformed a fragmented, ad-heavy interface into a structured and user-friendly learning platform. Reduced bounce rate by 30% and increased conversion rate by 15% through data-driven UX improvements.</p><h4>Problem</h4><p>Despite having 1M+ users, the platform suffered from:</p><ul><li>high bounce rate within the first few minutes</li><li>poor readability of complex math content</li><li>excessive ads and intrusive popups</li><li>difficult navigation and content discovery</li></ul><p>👉 Users were leaving quickly due to a <strong>friction-heavy experience</strong></p><h4>Key Insight</h4><p>Research showed:</p><ul><li>The issue wasn’t the content → it was <strong>presentation and clarity</strong></li><li>Ads and popups disrupted focus and reduced trust</li><li>Students needed a <strong>clean, distraction-free reading experience</strong></li><li>Some users were willing to pay for <strong>ad-free learning</strong></li></ul><p>👉 The real problem was <strong>experience design, not content quality</strong></p><h4>Solution</h4><p>Redesigned the platform with a <strong>readability-first UI</strong>, optimized for learning</p><ul><li>Reduced intrusive ads and removed unnecessary popups</li><li>Re-structured content into <strong>clear categories and simplified navigation</strong></li><li>Introduced <strong>PDF-based learning (ebooks)</strong> for ad-free experience and monetization</li><li>Improved presentation of complex math topics using <strong>better hierarchy and visuals</strong></li><li>Delivered responsive designs and collaborated closely with developers</li></ul><h4>Impact</h4><p>Reduced bounce rate by <strong>30%</strong></p><ul><li>Increased conversion rate by <strong>15%</strong></li><li>Achieved <strong>90% positive feedback</strong> on usability</li><li>Improved engagement through a cleaner, distraction-free experience</li></ul>`,
    gallery: [
      "yG5O5f6uRh7puW5eF1RzPw4.png", "p6u39FZ2xCRqPa71L2UsjzDprU.png", "SKf8smSYeBk4i1ngW9xv3qH3RvM.png",
      "WEp4QatBwzNDQE2jskN1aPEOoLs.png", "ZAs8c7JMeeYOyVz9dPgdLuBZH9k.png", "sdIGdQDNqMFKaadZ5K1qXjcKI.png",
    ].map(framer),
    related: ["aip", "sag"],
  },
];

/**
 * Short loops that play when a project card is hovered. Animated in Figma (file "Case Studies", page "animations",
 * frames "Motion / …"); the first and last frame match the cover, so the card changes without a jump.
 */
export const hoverVideos: Record<string, string> = {
  aip: "/videos/work-plaito.mp4",
  b2b: "/videos/work-homegig.mp4",
  sag: "/videos/work-doitbig.mp4",
  mtb: "/videos/work-mathebibel.mp4",
};

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
