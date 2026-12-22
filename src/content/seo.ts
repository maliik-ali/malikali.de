import type { Lang } from "@/lib/i18n";

/** Search title (max ~60 characters) and description (max 155) for one page. */
export type Seo = { title: string; description: string };

/**
 * Case study titles and descriptions by slug. Every fact here is also on the case study page;
 * update both when a number changes. A slug that is missing falls back to its card title and summary.
 */
export const caseStudySeo: Record<string, Record<Lang, Seo>> = {
  aip: {
    en: {
      title: "AI-SaaS Platform: Web & Mobile App Design | Malik Ali",
      description: "End-to-end product design for an AI-powered learning platform: user flows, onboarding and design system. The MVP reached 5,000 users within 90 days.",
    },
    de: {
      title: "KI-SaaS-Plattform: Web- und App-Design | Malik Ali",
      description: "Produktdesign für eine KI-gestützte Lernplattform: User Flows, Onboarding und Design-System. Das MVP erreichte 5.000 Nutzer in 90 Tagen.",
    },
  },
  b2b: {
    en: {
      title: "Home Gig: B2B Platform UX/UI Design | Malik Ali",
      description: "User research, web and mobile design for Home Gig, a B2B home renovation platform. Structured user flows increased the conversion rate by 62%.",
    },
    de: {
      title: "Home Gig: UX/UI Design einer B2B-Plattform | Malik Ali",
      description: "Nutzerforschung, Web- und Mobile-Design für Home Gig, eine B2B-Plattform für Hausrenovierung. Klare User Flows steigerten die Conversion um 62 %.",
    },
  },
  sag: {
    en: {
      title: "SaaS Design Agency: Website Redesign | Malik Ali",
      description: "Website redesign and rebranding for a SaaS design agency. Better navigation, clear messaging and stronger CTAs increased the conversion rate by 30%.",
    },
    de: {
      title: "SaaS-Designagentur: Website-Redesign | Malik Ali",
      description: "Website-Redesign und Rebranding für eine SaaS-Designagentur. Bessere Navigation, klare Botschaften und stärkere CTAs: 30 % mehr Conversion.",
    },
  },
  mtb: {
    en: {
      title: "EdTech Math Platform: UX/UI Redesign | Malik Ali",
      description: "Redesign of an award-winning German EdTech platform with 1M+ users. A readability-first UI cut the bounce rate by 30% and raised conversion by 15%.",
    },
    de: {
      title: "EdTech-Matheplattform: UX/UI Redesign | Malik Ali",
      description: "Redesign einer preisgekrönten deutschen EdTech-Plattform mit über 1 Mio. Nutzern: 30 % weniger Absprünge und 15 % mehr Conversion.",
    },
  },
};
