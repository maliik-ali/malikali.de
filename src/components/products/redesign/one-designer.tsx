import { SiteImage } from "@/components/site/site-image";
import { ZMark } from "@/components/site/icons";
import { Reveal } from "@/components/site/reveal";
import { aboutImage } from "@/content/site";
import { getT } from "@/lib/i18n-server";
import { cn } from "@/lib/utils";
import { Mark } from "./mark";
import { Head, Sheet } from "./sheet";

/** One side of the comparison. Rows share a minimum height, so both cards line up. */
function CompareList({ rows, good }: { rows: string[][]; good?: boolean }) {
  return (
    <ul className="mt-5 font-sans text-base">
      {rows.map(([label, text]) => (
        <li key={label} className="flex min-h-[66px] items-center gap-3.5 border-t border-ink/10 py-2.5 leading-snug">
          <Mark good={good} />
          <span>
            <span className="block text-sm text-ink/65">{label}</span>
            <span className={cn("block", good ? "font-semibold" : "text-ink/75")}>{text}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

/** The comparison on /redesign: me or an agency project. */
export async function OneDesigner() {
  const t = await getT();
  const compare = [
    [t("Price", "Preis"), t("An estimate that can grow", "Eine Schätzung, die wachsen kann"), t("Fixed, from €690", "Fest, ab 690 €")],
    [t("Delivery", "Lieferung"), t("Weeks or months", "Wochen oder Monate"), t("5–7 working days per result", "5–7 Werktage pro Ergebnis")],
    [t("Your contact", "Ihr Kontakt"), t("An account manager", "Ein Account-Manager"), t("Me, directly", "Direkt ich")],
    [t("Focus", "Fokus"), t("Every kind of client", "Kunden jeder Art"), t("SaaS and AI platforms", "SaaS- und KI-Plattformen")],
    [t("If it’s late", "Bei Verspätung"), t("You wait", "Sie warten"), t("You get your money back", "Sie bekommen Ihr Geld zurück")],
  ];
  return (
    <WhyMe
      title={t("From first look to final handoff,", "Vom ersten Blick bis zur Übergabe,")}
      tone={t("one point of contact.", "ein Ansprechpartner.")}
      other={t("Typical agency", "Typische Agentur")}
      compare={compare}
    >
      {t("You work directly with me. No account managers, no juniors.", "Sie arbeiten direkt mit mir. Keine Account-Manager, keine Junioren.")}
    </WhyMe>
  );
}

type WhyMeProps = { title: string; tone: string; other: string; /** [row, other way, with me] */ compare: string[][]; children: React.ReactNode };

/** Why me: the person who does the work, the credentials, and the comparison with the other way to get it done. */
export async function WhyMe({ title, tone, other, compare, children }: WhyMeProps) {
  const t = await getT();
  const creds = [
    ["Top", "Rated", t("Designer, Upwork", "Designer, Upwork")],
    ["Top", "3%", t("UI Designer, Toptal", "UI-Designer, Toptal")],
    ["MSc", "UX", t("Germany", "Deutschland")],
  ];
  return (
    <Sheet tone="grey">
      <div className="container-site">
        <Head label={t("One Senior Designer", "Ein Senior-Designer")} title={title} tone={tone}>{children}</Head>

        <Reveal className="grid gap-3.5 lg:grid-cols-[4fr_7fr]">
          <figure className="r-card relative min-h-[420px] overflow-hidden bg-ink sm:max-lg:aspect-[6/7] text-white">
            <SiteImage src={aboutImage} alt="Malik Ali" sizes="(min-width: 1024px) 440px, 92vw" loading="lazy" className="absolute inset-0 size-full object-cover object-top" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 to-transparent p-6 pt-24 md:p-8 md:pt-28">
              <span className="t-h3 block">Malik Ali</span>
              <span className="mt-1 block font-sans text-base text-white/80">{t("Senior Product Designer", "Senior Product Designer")}</span>
            </figcaption>
            <ZMark className="absolute bottom-6 right-6 size-16 md:bottom-8 md:right-8 md:size-20" />
          </figure>
          <div className="grid min-w-0 gap-3.5">
            <dl className="r-card grid gap-px overflow-hidden bg-[#2b2b2b] text-white sm:grid-cols-3">
              {creds.map(([a, b, text]) => (
                <div key={text} className="flex flex-col-reverse items-center justify-end bg-ink p-6 text-center">
                  <dt className="mt-1.5 font-sans text-base text-white/70">{text}</dt>
                  <dd className="t-h3">{a} <span className="text-primary">{b}</span></dd>
                </div>
              ))}
            </dl>
            <div className="grid gap-3.5 sm:grid-cols-[1.12fr_1fr] sm:items-center sm:gap-0">
              <div className="r-card relative z-10 bg-white p-6 text-ink shadow-[0_24px_50px_-22px_rgb(0_0_0/0.28)] sm:p-8">
                <h3 className="font-display text-xl font-semibold">{t("Working with me", "Arbeit mit mir")}</h3>
                <CompareList good rows={compare.map(([k, , me]) => [k, me])} />
              </div>
              <div className="rounded-[32px] bg-[#e4e7e2] p-6 text-ink sm:-ml-8 sm:rounded-l-none sm:py-6 sm:pl-16 sm:pr-7">
                <h3 className="font-display text-xl font-medium text-ink/70">{other}</h3>
                <CompareList rows={compare.map(([k, them]) => [k, them])} />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Sheet>
  );
}
