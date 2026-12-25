import { Reveal } from "@/components/site/reveal";
import { getT } from "@/lib/i18n-server";
import { AskIntro } from "./ask-intro";
import { LinkForm, type AskCopy } from "./link-form";
import { Sheet } from "./sheet";

/** Last section: the form for visitors who can't decide, and the last step after "Book now". */
export async function Ask({ copy }: { copy: AskCopy }) {
  const t = await getT();
  return (
    <Sheet tone="white" id="ask" className="md:pb-32">
      <div className="container-site">
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-12">
            <AskIntro copy={copy} />
            <p className="mt-6 flex items-center gap-3 font-sans text-foreground/70"><span aria-hidden className="size-2.5 rounded-full bg-[#3db24b] ring-4 ring-[#3db24b]/20" />{t("Reply within 24 hours, Mon–Fri, Germany time", "Antwort innerhalb von 24 Stunden, Mo⁠–⁠Fr")}</p>
            <div className="mt-9 flex items-center gap-4 border-t border-foreground/15 pt-7">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/malik-ali-portrait.webp" alt="" width={256} height={256} loading="lazy" className="size-16 shrink-0 rounded-full object-cover" />
              <p className="font-sans text-foreground/70"><span className="t-h4 block text-foreground">Malik Ali</span>Senior Product Designer</p>
            </div>
          </Reveal>
          <Reveal delay={0.08}><LinkForm copy={copy} /></Reveal>
        </div>
      </div>
    </Sheet>
  );
}
