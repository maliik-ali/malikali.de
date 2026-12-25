import { EmailLink, EmailText } from "@/components/site/email";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { ContactForm } from "@/components/site/contact-form";
import { PageBanner } from "@/components/site/page-banner";
import { Reveal } from "@/components/site/reveal";
import { getT, pageMeta } from "@/lib/i18n-server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return pageMeta("/contact", { title: t("Contact", "Kontakt") });
}

/** One headline, one form. The footer leaves out its big "Let's Talk" here, so nothing is asked twice. */
export default async function ContactPage() {
  const t = await getT();
  return (
    <PageBanner tag={t("Say Hi!", "Hallo!")} lines={t(["Contact", "today!"], ["Melden", "Sie sich!"])} className="pb-24 md:pt-20 md:pb-40">
      {/* On phones the form comes right after the intro, the email address below it */}
      <div className="mt-12 grid items-start gap-10 md:mt-16 lg:grid-cols-[0.85fr_1.15fr] lg:grid-rows-[auto_1fr] lg:gap-x-20">
        <Reveal delay={0.1}>
          <p className="t-lead max-w-[460px] text-pretty">
            {t("Tell me what you are building and what should get better. I read every message myself.", "Erzählen Sie mir, woran Sie arbeiten und was besser werden soll. Ich lese jede Nachricht selbst.")}
          </p>
          <div className="mt-8 flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/malik-ali-portrait.webp" alt="" width={256} height={256} className="size-16 shrink-0 rounded-full object-cover" />
            <p className="font-sans text-muted-foreground"><span className="t-h4 block text-foreground">Malik Ali</span>Senior Product Designer</p>
          </div>
        </Reveal>
        <Reveal delay={0.2} className="lg:col-start-2 lg:row-span-2 lg:row-start-1"><ContactForm /></Reveal>
        <Reveal delay={0.1}>
          <EmailLink className="group flex items-center justify-between gap-4 border-y border-foreground/15 py-5">
            <span className="min-w-0">
              <span className="block font-sans text-sm text-muted-foreground">{t("Or write an email", "Oder per E-Mail")}</span>
              <span className="t-h4 block break-words text-foreground transition-colors group-hover:text-accent"><EmailText /></span>
            </span>
            <ArrowUpRight aria-hidden className="size-5 shrink-0 text-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </EmailLink>
          <p className="mt-6 flex items-center gap-3 font-sans text-muted-foreground">
            <span aria-hidden className="size-2.5 shrink-0 rounded-full bg-[#3db24b] ring-4 ring-[#3db24b]/20" />
            {t("Reply within 24 hours, Mon–Fri, Germany time", "Antwort innerhalb von 24 Stunden, Mo–Fr")}
          </p>
        </Reveal>
      </div>
    </PageBanner>
  );
}
