import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { aboutImage } from "@/content/site";
import { getT } from "@/lib/i18n-server";
import { cn } from "@/lib/utils";
import { Head, Sheet } from "./sheet";

/** Why me: the person who does the work, the credentials, and the comparison with an agency project. */
export async function OneDesigner() {
  const t = await getT();
  const creds = [
    ["Top", "Rated", t("Designer, Upwork", "Designer, Upwork")],
    ["Top", "3%", t("UI Designer, Toptal", "UI-Designer, Toptal")],
    ["MSc", "UX", t("Germany", "Deutschland")],
  ];
  const compare = [
    [t("Price", "Preis"), t("An estimate that can grow", "Eine Schätzung, die wachsen kann"), t("Fixed, from €690", "Fest, ab 690 €")],
    [t("Start", "Start"), t("Calls, a brief, a proposal", "Calls, Briefing, Angebot"), t("One form, 10 minutes", "Ein Formular, 10 Minuten")],
    [t("Delivery", "Lieferung"), t("Weeks or months", "Wochen oder Monate"), t("5–7 working days per result", "5–7 Werktage pro Ergebnis")],
    [t("Your time", "Ihre Zeit"), t("Regular meetings", "Regelmäßige Meetings"), t("Comments in Figma", "Kommentare in Figma")],
    [t("If it’s late", "Bei Verspätung"), t("You wait", "Sie warten"), t("You get your money back", "Sie bekommen Ihr Geld zurück")],
  ];
  return (
    <Sheet tone="white">
      <div className="container-site">
        <Head label={t("One Senior Designer", "Ein Senior-Designer")} title={t("From idea to live product,", "Von der Idee bis zum fertigen Produkt,")} tone={t("one point of contact.", "ein Ansprechpartner.")}>
          {t("You work directly with me. No account managers, no juniors.", "Sie arbeiten direkt mit mir. Keine Account-Manager, keine Junioren.")}
        </Head>

        <Reveal className="grid gap-3.5 lg:grid-cols-[4fr_7fr]">
          <figure className="r-card relative min-h-[420px] overflow-hidden bg-ink text-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={aboutImage} alt="Malik Ali" loading="lazy" className="absolute inset-0 size-full object-cover object-top" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 to-transparent p-6 pt-24 md:p-8 md:pt-28">
              <span className="t-h3 block">Malik Ali</span>
              <span className="mt-1 block font-sans text-base text-white/80">{t("Senior Product Designer", "Senior Product Designer")}</span>
            </figcaption>
          </figure>
          <div className="grid min-w-0 gap-3.5">
            <dl className="r-card grid gap-px overflow-hidden bg-[#2b2b2b] text-white sm:grid-cols-3">
              {creds.map(([a, b, text]) => (
                <div key={text} className="flex flex-col-reverse justify-end bg-ink p-6">
                  <dt className="mt-1.5 font-sans text-base text-white/70">{text}</dt>
                  <dd className="t-h3">{a} <span className="text-primary">{b}</span></dd>
                </div>
              ))}
            </dl>
            <table className="w-full border-separate border-spacing-0 text-left font-sans text-sm sm:text-base">
              <caption className="sr-only">{t("Product Redesign compared with a typical agency project", "Produkt-Redesign im Vergleich zum typischen Agenturprojekt")}</caption>
              <thead>
                <tr className="font-display text-base">
                  <td className="w-[22%]" />
                  <th scope="col" className="p-3 align-bottom font-medium text-foreground/70 sm:p-5">{t("Typical agency project", "Typisches Agenturprojekt")}</th>
                  <th scope="col" className="rounded-t-[22px] bg-primary p-3 align-bottom font-semibold text-primary-foreground sm:p-5">{t("Product Redesign", "Produkt-Redesign")}</th>
                </tr>
              </thead>
              <tbody>
                {compare.map(([k, them, me], i) => (
                  <tr key={k}>
                    <th scope="row" className="border-t border-foreground/15 py-4 pr-2 font-semibold text-foreground sm:py-5">{k}</th>
                    <td className="border-t border-foreground/15 p-3 text-foreground/70 sm:p-5">{them}</td>
                    <td className={cn("border-t border-black/15 bg-primary p-3 font-semibold text-primary-foreground sm:p-5", i === compare.length - 1 && "rounded-b-[22px]")}>{me}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="r-inner flex flex-col gap-3 bg-foreground/[0.05] p-5 font-sans text-base text-foreground/70 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-6">
              <span className="text-balance">
                <strong className="font-semibold text-foreground">{t("Need developers too?", "Sie brauchen auch Entwickler?")}</strong>{" "}
                {t("My agency Rayvens can build it, and I stay your contact.", "Meine Agentur Rayvens setzt es um, und ich bleibe Ihr Ansprechpartner.")}
              </span>
              <a href="https://www.rayvens.com/contact" target="_blank" rel="noopener" className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-foreground underline underline-offset-4">
                {t("Contact Rayvens", "Rayvens kontaktieren")} <ArrowUpRight aria-hidden className="size-4" />
              </a>
            </p>
          </div>
        </Reveal>
      </div>
    </Sheet>
  );
}
