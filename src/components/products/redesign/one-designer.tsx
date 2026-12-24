import { Reveal } from "@/components/site/reveal";
import { aboutImage } from "@/content/site";
import { getT } from "@/lib/i18n-server";
import { cn } from "@/lib/utils";
import { Mark } from "./mark";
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
          <figure className="r-card relative min-h-[420px] overflow-hidden bg-ink sm:max-lg:aspect-[6/7] text-white">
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
                <div key={text} className="flex flex-col-reverse items-center justify-end bg-ink p-6 text-center">
                  <dt className="mt-1.5 font-sans text-base text-white/70">{text}</dt>
                  <dd className="t-h3">{a} <span className="text-primary">{b}</span></dd>
                </div>
              ))}
            </dl>
            <table className="w-full border-separate border-spacing-0 text-left font-sans text-sm sm:text-base">
              <caption className="sr-only">{t("Working with me compared with a typical agency project", "Die Arbeit mit mir im Vergleich zum typischen Agenturprojekt")}</caption>
              <thead>
                <tr className="font-display">
                  <td className="w-[19%] sm:w-[20%]" />
                  <th scope="col" className="w-[42%] rounded-t-[22px] bg-primary px-3 pb-4 pt-5 align-bottom text-base font-semibold text-primary-foreground sm:px-6 sm:pt-7 sm:text-xl">{t("Working with me", "Arbeit mit mir")}</th>
                  <th scope="col" className="px-3 pb-4 pt-5 align-bottom text-base font-medium text-foreground/70 sm:px-6 sm:pt-7 sm:text-xl">{t("Typical agency", "Typische Agentur")}</th>
                </tr>
              </thead>
              <tbody>
                {compare.map(([k, them, me], i) => (
                  <tr key={k}>
                    <th scope="row" className="border-t border-foreground/15 py-4 pr-2 font-semibold text-foreground sm:py-5">{k}</th>
                    <td className={cn("border-t border-black/15 bg-primary px-3 py-4 font-semibold text-primary-foreground sm:px-6 sm:py-5", i === compare.length - 1 && "rounded-b-[22px]")}>
                      <span className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3"><Mark solid />{me}</span>
                    </td>
                    <td className="border-t border-foreground/15 px-3 py-4 text-foreground/70 sm:px-6 sm:py-5">
                      <span className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3"><Mark />{them}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </Sheet>
  );
}
