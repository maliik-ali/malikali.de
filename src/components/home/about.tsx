import { SiteImage } from "@/components/site/site-image";
import { CircleButton } from "@/components/site/buttons";
import { ZMark } from "@/components/site/icons";
import { CountUp } from "@/components/site/motion-bits";
import { Reveal } from "@/components/site/reveal";
import { SectionTag } from "@/components/site/section-tag";
import { aboutImage, stats } from "@/content/site";
import { getT } from "@/lib/i18n-server";

export async function HomeAbout() {
  const t = await getT();
  return (
    <section className="pb-24 md:pb-40">
      <div className="container-site">
        <Reveal className="flex items-start justify-between gap-8">
          <div>
            <SectionTag>{t("About Me", "Über mich")}</SectionTag>
            <h2 className="t-h2 mt-4 max-w-[1116px] text-foreground">{t("Product Designer Based in Stuttgart, Germany", "Product Designer aus Stuttgart")}</h2>
          </div>
          <ZMark className="hidden size-[98px] shrink-0 md:block" />
        </Reveal>

        <div className="mt-12 grid gap-12 md:mt-20 lg:grid-cols-[392px_1fr] lg:gap-[120px]">
          <Reveal className="relative mx-auto w-full max-w-[392px]">
            {/* The photo keeps its own shape; the card cuts it */}
            <div className="r-card relative aspect-[392/626] overflow-hidden">
              <SiteImage src={aboutImage} alt={t("Malik Ali, product designer in Stuttgart", "Malik Ali, Product Designer in Stuttgart")} sizes="470px" loading="lazy" className="absolute left-1/2 h-full w-auto max-w-none -translate-x-1/2" />
            </div>
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-[54%] bg-gradient-to-b from-transparent to-background light:hidden" />
            <ZMark className="absolute bottom-0 left-0 size-[55px]" />
          </Reveal>
          <Reveal delay={0.1} className="lg:pt-6">
            <div className="t-body space-y-4">
              {t(
                <>
                  <p>Hey Friends — I&apos;m Malik Ali. I design SaaS, AI products, and web platforms for startups and founders who want their product to be understood and loved by users.</p>
                  <p>
                    I&apos;ve spent the past several years helping founders turn complex ideas into <strong className="font-bold">clean, simple, and scaleable products</strong> — dashboards, platforms, marketplaces, and AI-powered tools across Fintech, Edtech, SaaS, and beyond.
                  </p>
                  <p>
                    My goal is simple: <strong className="font-bold">design products users understand, and developers can build with confidence.</strong>
                  </p>
                </>,
                <>
                  <p>Hallo zusammen, ich bin Malik Ali. Ich gestalte SaaS, KI-Produkte und Webplattformen für Startups und Gründer, die wollen, dass Nutzer ihr Produkt verstehen und lieben.</p>
                  <p>
                    Seit vielen Jahren helfe ich Gründern, komplexe Ideen in <strong className="font-bold">klare, einfache und skalierbare Produkte</strong> zu verwandeln: Dashboards, Plattformen, Marktplätze und KI-gestützte Tools in Fintech, Edtech, SaaS und darüber hinaus.
                  </p>
                  <p>
                    Mein Ziel ist einfach: <strong className="font-bold">Produkte gestalten, die Nutzer verstehen und die Entwickler mit Sicherheit umsetzen können.</strong>
                  </p>
                </>
              )}
            </div>
            <dl className="mt-10 grid grid-cols-3 gap-4 divide-x divide-foreground/10">
              {stats(t).map((s) => (
                <div key={s.label} className="pl-4 first:pl-0">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="t-h3 text-accent">{s.value.endsWith("★") ? (
                      <>
                        <CountUp value={s.value.slice(0, -1)} />
                        <svg viewBox="0 0 24 24" aria-hidden className="ml-0.5 inline-block size-[0.55em] -translate-y-[0.3em] fill-current">
                          <path d="M12 1.5l2.9 7.6 8.1.5-6.3 5.1 2.1 7.8L12 18l-6.8 4.5 2.1-7.8L1 9.6l8.1-.5z" />
                        </svg>
                      </>
                    ) : (
                      <CountUp value={s.value} />
                    )}</dd>
                  <dd className="font-sans text-base text-foreground">{s.label}</dd>
                </div>
              ))}
            </dl>
            <CircleButton href="/contact" className="mt-10">{t("Contact me", "Kontakt")}</CircleButton>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
