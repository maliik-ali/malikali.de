import { Reveal } from "@/components/site/reveal";
import { getT } from "@/lib/i18n-server";
import { cn } from "@/lib/utils";
import { Head, Marquee, Sheet } from "./sheet";

/** One point of contact: what the work covers as two running rows, then the comparison with an agency project. */
export async function OneDesigner() {
  const t = await getT();
  const rows: [string, boolean?][][] = [
    [[t("Product redesign", "Produkt-Redesign"), true], [t("Landing pages", "Landingpages")], [t("User flows", "User Flows")], [t("Onboarding", "Onboarding"), true], [t("Pricing pages", "Preisseiten")], [t("Checkout", "Checkout")]],
    [[t("Cancel flows", "Kündigungsprozesse")], [t("Upgrade screens", "Upgrade-Screens"), true], [t("SaaS dashboards", "SaaS-Dashboards")], [t("Mobile screens", "Mobile Screens")], [t("Developer handoff", "Entwickler-Übergabe"), true], [t("Prototypes", "Prototypen")]],
  ];
  const compare = [
    [t("Price", "Preis"), t("An estimate that can grow", "Eine Schätzung, die wachsen kann"), t("Fixed, from €690", "Fest, ab 690 €")],
    [t("Start", "Start"), t("Calls, a brief, a proposal", "Calls, Briefing, Angebot"), t("One form, 10 minutes", "Ein Formular, 10 Minuten")],
    [t("Delivery", "Lieferung"), t("Weeks or months", "Wochen oder Monate"), t("5–7 working days per result", "5–7 Werktage pro Ergebnis")],
    [t("Your time", "Ihre Zeit"), t("Regular meetings", "Regelmäßige Meetings"), t("Comments in Figma", "Kommentare in Figma")],
    [t("If it’s late", "Bei Verspätung"), t("You wait", "Sie warten"), t("You get your money back", "Sie bekommen Ihr Geld zurück")],
  ];
  return (
    <Sheet tone="dark">
      <div className="container-site">
        <Head n="05" label={t("One senior designer", "Ein Senior-Designer")} title={t("From first sketch to handoff,", "Vom ersten Entwurf bis zur Übergabe,")} tone={t("one point of contact.", "ein Ansprechpartner.")}>
          {t("No agency layers, no junior hand-offs. You work directly with the designer who does the work.", "Keine Agentur-Ebenen, keine Weitergabe an Junioren. Sie arbeiten direkt mit dem Designer, der die Arbeit macht.")}
        </Head>
      </div>
      <div className="grid gap-3">
        {rows.map((row, i) => (
          <Marquee key={i} reverse={i === 1} seconds={i ? 80 : 70}>
            {row.map(([label, on]) => (
              <span key={label} className={cn("mr-3 whitespace-nowrap rounded-full px-6 py-3.5 font-display text-lg tracking-[-0.025em] md:px-8 md:py-5 md:text-[28px] md:leading-8", on ? "bg-primary text-ink" : "text-foreground/85 inset-ring inset-ring-foreground/20")}>{label}</span>
            ))}
          </Marquee>
        ))}
      </div>
      <Reveal className="container-site mt-16 md:mt-24">
        <table className="mx-auto w-full max-w-[940px] border-separate border-spacing-0 text-left font-sans text-sm sm:text-base">
          <caption className="sr-only">{t("Product Redesign compared with a typical agency project", "Produkt-Redesign im Vergleich zum typischen Agenturprojekt")}</caption>
          <thead>
            <tr className="font-display text-base sm:text-lg">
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
      </Reveal>
    </Sheet>
  );
}
