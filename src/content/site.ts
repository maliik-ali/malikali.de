import { ASSETS, framer } from "@/lib/utils";
import type { T } from "@/lib/i18n";

export const site = {
  name: "Malik Ali",
  url: "https://www.malikali.de",
  email: "hello.malikali@gmail.com",
  contactForm: "https://forms.gle/Jn3nLZUcn5d6kyWv7",
  socials: [
    { href: "https://www.linkedin.com/in/maliik-ali/", label: "LinkedIn", icon: framer("jMSsOJPq9OlousUC1LU8db2VS4.svg") },
    { href: "https://www.figma.com/@malik_ali", label: "Figma", icon: framer("6jAjmH3lPkhBlYr0mQy7im3YUJk.svg") },
  ],
};

/** Every text below comes in English and German: `t("English", "Deutsch")`. */
export const siteText = (t: T) => ({
  title: t("✦ Malik Ali – Product UX/UI Designer | Stuttgart Germany", "✦ Malik Ali – Product UX/UI Designer | Stuttgart"),
  description: t(
    "Malik Ali is a Product UX/UI Designer in Stuttgart, Germany. I help SaaS founders and startups in Stuttgart, Baden-Württemberg and across Germany with UX audits, product redesign and design systems. Fixed price, delivered in days.",
    "Malik Ali ist Product UX/UI Designer in Stuttgart. Ich unterstütze SaaS-Gründer und Startups in Stuttgart, Baden-Württemberg und ganz Deutschland mit UX-Audits, Produkt-Redesigns und Design-Systemen. Zum Festpreis, geliefert in Tagen."
  ),
  nav: [
    { href: "/", label: t("Home", "Start") },
    { href: "/about", label: t("About", "Über mich") },
    { href: "/project", label: t("Projects", "Projekte") },
  ],
  contact: t("Contact", "Kontakt"),
});

export const heroVideo = `${ASSETS}/assets/IZvIX5B57EIO6pFbqxDXK6hYoXs.mp4`;
export const aboutImage = framer("IxZBufqSlRqdrHIxGxZ0X7vps.jpeg");

export const stats = (t: T) => [
  { value: "10+", label: t("Years designing SaaS products", "Jahre SaaS-Produktdesign") },
  { value: "132+", label: t("Projects delivered", "Abgeschlossene Projekte") },
  { value: "5.0★", label: t("Client rating", "Kundenbewertung") },
];

/** Service names stay English in both languages (common terms in German SaaS too). */
export const coreFocus = ["Design Systems", "Product Redesign", "UX Audit"];

export const services = (t: T) => [
  { title: t("Full Product Design", "Komplettes Produktdesign"), image: framer("dhLRCfOQqTKVqQo1oL5oVq9p4I.webp") },
  { title: t("MVP for Startups", "MVP für Startups"), image: framer("YAzRFQBQAHmLnbB5VEzabCogE2Y.webp") },
  { title: t("UX Audit & Redesign", "UX-Audit & Redesign"), image: framer("QAxb0AcNLxodgAEIBZlDZXIyRAs.webp") },
];

export const awards = (t: T) => [
  {
    year: "2021",
    title: t("Top Rated Designer", "Top Rated Designer"),
    text: t("Awarded Top Rated Plus status on Upwork for top-tier client deliverables.", "Mit dem Status „Top Rated Plus“ auf Upwork für herausragende Kundenergebnisse ausgezeichnet."),
  },
  {
    year: "2022",
    title: t("Top 3% Talent", "Top-3-%-Talent"),
    text: t("Vetted and accepted into Toptal’s exclusive global network of top 3% design talent.", "Geprüft und aufgenommen in Toptals exklusives globales Netzwerk der besten 3 % im Design."),
  },
  {
    year: "2022",
    title: t("MSc in User Experience Design", "M.Sc. in User Experience Design"),
    text: t("Graduated with a Master’s degree in UX Design from a leading university of Ingolstadt, Germany.", "Masterabschluss in UX Design an einer führenden Hochschule in Ingolstadt."),
  },
  {
    year: "2024",
    title: t("Certified Designer", "Zertifizierter Designer"),
    text: t("Earned an advanced Product Design certification from the University of Maryland.", "Fortgeschrittenes Product-Design-Zertifikat der University of Maryland."),
  },
];
export const awardIcon = framer("P4fMAnoenbNMtQbXsxozMi9gkc.svg");

/** Client quotes stay in their original language (English); only roles are translated. */
export const featuredTestimonial = (t: T) => ({
  quote:
    "This was the second time I hired Malik and it wasn't the last time. He is definitely my favorite UX/UI designer. Malik is very passionate about his work and he loves to solve complex tasks. I am surprised by his speed: I have no idea how someone can come up with so many good ideas in such a short amount of time. Malik is a true talent. You are always welcome in my team!",
  name: "Andreas",
  role: t("Founder, Mathebibel", "Gründer, Mathebibel"),
  image: framer("ga0yDXNgJGOLg45RM3JIEPPOnZo.jpeg"),
});

export const testimonials = (t: T) => [
  {
    quote:
      "Malik is a great designer. I worked with him over the course of a month and a half to come up with new UI for our app, and he was great to work with. His English is great and he communicates really well. His designs are neat and well organized, and I really like his creative style. Sometimes slow to respond but he was moving at the time so very understandable.",
    name: "Jhon Fig",
    role: t("🚀 Co-Founder & CEO", "🚀 Mitgründer & CEO"),
  },
  {
    quote:
      "This was the second time I hired Malik and it wasn't the last time. He is definitely my favorite UX/UI designer on Upwork. Malik is very passionate about his work and he loves to solve complex tasks. I am surprised by his speed: I have no idea how someone can come up with so many good ideas in such a short amount of time. Malik is a true talent.",
    name: "Andreas",
    role: t("Founder", "Gründer"),
  },
  {
    quote:
      "Malik is a highly talented UX/UI designer. His designs are modern and clean. But what I liked most working with Malik was his perfectionism: He's very detail-oriented and passionate. The communication was great and I am looking forward to work with him again in the future. If you want someone extraordinary in your team, he's your man!",
    name: "Ismail Metaich",
    role: t("Founder", "Gründer"),
  },
];

export const process = (t: T) => [
  {
    title: t("Discovery & Strategy", "Discovery & Strategie"),
    icon: framer("NTWHQVtWVu0fmqz9P3Hwd88LMhQ.svg"),
    text: t(
      "As a UX designer, I see market research as the backbone of smart product design. It's my systematic way of understanding the market, pinpointing opportunities, and minimizing risks before we even start building.",
      "Als UX-Designer sehe ich Marktforschung als Rückgrat von gutem Produktdesign. So verstehe ich den Markt systematisch, erkenne Chancen und senke Risiken, bevor wir überhaupt mit dem Bauen beginnen."
    ),
  },
  {
    title: t("Design & Prototyping", "Design & Prototyping"),
    icon: framer("d3jF5pZrOK02eNqbKb16ibfLs8.png"),
    text: t(
      "Bring the strategy to life. Create flows, wireframes, and test fast.Start by mapping how users will move through your product. I suggest creating sitemaps and flow diagrams for your top use cases. This helps you prioritize and simplify your navigation.",
      "Die Strategie wird greifbar: Flows, Wireframes und schnelle Tests. Zuerst zeichne ich auf, wie sich Nutzer durch Ihr Produkt bewegen. Sitemaps und Flow-Diagramme für die wichtigsten Anwendungsfälle helfen, Prioritäten zu setzen und die Navigation zu vereinfachen."
    ),
  },
  {
    title: t("Development & Iteration", "Entwicklung & Iteration"),
    icon: framer("9TBT69uKv5cNbKy0SwTr6DsykPA.svg"),
    text: t(
      "Ship with confidence. Improve with data. Repeat. This phase focuses on collaboration with developers, validating what you’ve built, and making improvements based on real feedback and data.",
      "Mit Sicherheit launchen, mit Daten verbessern, wiederholen. In dieser Phase arbeite ich eng mit den Entwicklern zusammen, prüfe das Gebaute und verbessere es anhand von echtem Feedback und echten Daten."
    ),
  },
];

export const skills = (t: T) => [
  t("Analytics & Strategy", "Analyse & Strategie"),
  t("Branding & Identity", "Branding & Identität"),
  t("SaaS UX/UI Design", "SaaS UX/UI Design"),
  t("Web Design & Dev", "Webdesign & Entwicklung"),
];

export const tools = [
  { name: "Figma", icon: framer("D83eTK6kEeP9m7v6b4fQLyWGM.svg") },
  { name: "Web Flow", icon: framer("lx2LsiMIZFTjnw9tKNd4q3QJMo.svg") },
  { name: "Framer", icon: framer("uQmkjYhXCoa6cGgpOgNCKvrTtc.svg") },
  { name: "Miro", icon: framer("HRVgxCgOagZoKn2QRNQYW1KI.svg") },
  { name: "Claude", icon: framer("dvPmv6L8uYkHvmv35TfFq9Xmjg4.svg") },
  { name: "Adobe", icon: framer("UTbKGOu76YCEBNyyT0DlTtbi4Ws.svg") },
];

export const experience = (t: T) => [
  { title: "Senior Product Designer", org: "Toptal", place: t("Germany", "Deutschland"), time: t("2022 - Present", "2022 - heute"), icon: framer("DMrVacWLqFQAp8hzU7hqWxmaA.svg") },
  { title: "Senior UX/UI Designer", org: "Upwork", place: "Remote", time: t("2019 - Present", "2019 - heute"), icon: framer("zpIQMbpZRB0a0NvzQfoebs21LSc.svg") },
  { title: t("MSc in User Experience Design", "M.Sc. in User Experience Design"), org: t("Technical University Ingolstadt", "Technische Hochschule Ingolstadt"), place: t("Germany", "Deutschland"), time: "2020 - 2022", icon: framer("fnRU16bKlHAeJLZM6FRIwkH8948.jpeg") },
  { title: t("BS in Computer Science", "B.Sc. in Informatik"), org: "University Of Wah", place: "Pakistan", time: "2012 - 2016", icon: "/images/university-of-wah.webp", padded: true },
];

export const products = (t: T) => [
  {
    name: "Deutli",
    subtitle: t("AI-Based SaaS for Learning German Language", "KI-basierte SaaS zum Deutschlernen"),
    body: [
      t(
        "Pass your German B1 exam. AI checks your writing in seconds and a real teacher confirms every correction, with timed Goethe and telc mock exams, a readiness score and explanations in multiple languages",
        "Bestehen Sie Ihre Deutschprüfung B1. Die KI prüft Ihre Texte in Sekunden und eine echte Lehrkraft bestätigt jede Korrektur, mit Goethe- und telc-Probeprüfungen auf Zeit, einem Readiness-Score und Erklärungen in mehreren Sprachen."
      ),
    ],
    tags: ["SaaS", "Ed Tech", "AI UX/UI Design"],
    href: "https://www.deutli.com",
    cta: t("Visit Deutli", "Deutli besuchen"),
    domain: "deutli.com",
    screenshot: framer("RBqiajZfnkiSbBpPUIdDfC4hVc.png"),
    theme: "dark" as const,
  },
  {
    name: "WerkUI",
    subtitle: t("Open Source Design System for Designers & Developers", "Open-Source-Design-System für Designer & Entwickler"),
    body: [
      t(
        "WerkUI provides components in Figma and you can copy into your code: heroes, pricing, testimonials and dashboard cards for SaaS and agency sites.",
        "WerkUI bietet Komponenten in Figma, die Sie direkt in Ihren Code übernehmen können: Hero-Bereiche, Preistabellen, Testimonials und Dashboard-Karten für SaaS- und Agentur-Websites."
      ),
      t("Built with React, Tailwind and the shadcn CLI. Free and MIT licensed.", "Gebaut mit React, Tailwind und der shadcn-CLI. Kostenlos und unter MIT-Lizenz."),
    ],
    tags: ["React", "Tailwind", "shadcn", "Figma", "Typescript"],
    href: "https://www.werkui.com",
    cta: t("Visit WerkUI", "WerkUI besuchen"),
    domain: "werkui.com",
    screenshot: framer("fUkDhSF1i1qubEFl31DRHw75kw.png"),
    theme: "light" as const,
  },
];
