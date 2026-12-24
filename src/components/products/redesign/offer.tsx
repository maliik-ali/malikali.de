import { ModuleCalculator } from "@/components/products/module-calculator";
import { Reveal } from "@/components/site/reveal";
import { getT } from "@/lib/i18n-server";
import { Included } from "./included";
import { Head, Sheet } from "./sheet";

/** The whole decision in one place: pick a result, see the price and book, then what is included. */
export async function Offer() {
  const t = await getT();
  return (
    <Sheet tone="grey" id="calculator">
      <div className="container-site">
        <Head label={t("The Offer", "Das Angebot")} title={t("Which result", "Welches Ergebnis")} tone={t("do you want first?", "möchten Sie zuerst?")}>
          {t("Pick the one you need most, or combine them and pay less.", "Nehmen Sie das dringendste oder kombinieren Sie und zahlen Sie weniger.")}
        </Head>
        <ModuleCalculator initial="onboarding" bookHref="#ask" />

        <Reveal className="mt-3.5 lg:mt-5">
          <Included />
        </Reveal>
      </div>
    </Sheet>
  );
}
