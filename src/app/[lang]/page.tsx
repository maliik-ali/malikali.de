import { HomeHero } from "@/components/home/hero";
import { HomeAbout } from "@/components/home/about";
import { CoreFocus } from "@/components/sections/core-focus";
import { ProductCards } from "@/components/products/product-cards";
// Offer card for /offer, hidden for now (Ali, 2026-12-18). Re-enable by uncommenting here and below.
// import { HomeOffer } from "@/components/home/offer";
import { getProjects } from "@/lib/content";
import { PortfolioGrid } from "@/components/sections/portfolio";
import { FeaturedTestimonial } from "@/components/sections/testimonials";
import { Awards } from "@/components/sections/awards";
import { CircleButton } from "@/components/site/buttons";
import { Sparkle } from "@/components/site/icons";
import { Reveal } from "@/components/site/reveal";
import { getLang, pageMeta } from "@/lib/i18n-server";
import { tr } from "@/lib/i18n";
import { site } from "@/content/site";

export const generateMetadata = () => pageMeta("/");

/** Tells search engines who the site is about. */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: "Senior UX/UI Designer",
  url: site.url,
  address: { "@type": "PostalAddress", addressLocality: "Stuttgart", addressCountry: "DE" },
  sameAs: [
    "https://www.malik-ali.com",
    "https://www.linkedin.com/in/maliik-ali/",
    "https://www.toptal.com/designers/resume/malik-ali",
    "https://www.figma.com/@malik_ali",
    "https://www.youtube.com/@maliik-ali",
    "https://www.instagram.com/maliik.asad.ali/",
    "https://www.tiktok.com/@maliik.ali",
    "https://www.facebook.com/maliik.asad.ali",
  ],
};

export default async function HomePage() {
  const lang = await getLang();
  const t = tr(lang);
  const projects = await getProjects(lang);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      <HomeHero />
      <CoreFocus />
      <ProductCards />
      <HomeAbout />
      {/* <HomeOffer /> */}
      <section className="bg-card py-24 md:py-40">
        <div className="container-site">
          <Reveal className="flex items-center justify-center gap-6">
            <h2 className="t-giant text-foreground">{t("Portfolio", "Portfolio")}</h2>
            <Sparkle className="hidden size-[100px] shrink-0 animate-float md:block md:size-[134px]" />
          </Reveal>
          <div className="mt-14 md:mt-20">
            <PortfolioGrid list={projects} />
          </div>
          <div className="mt-20 flex justify-center">
            <CircleButton href="/project">{t("All Projects", "Alle Projekte")}</CircleButton>
          </div>
        </div>
      </section>
      <FeaturedTestimonial />
      <Awards />
    </>
  );
}
