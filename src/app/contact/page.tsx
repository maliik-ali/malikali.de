import type { Metadata } from "next";
import { PageBanner } from "@/components/site/page-banner";
import { LimeButton } from "@/components/site/buttons";
import { Reveal } from "@/components/site/reveal";
import { SectionTag } from "@/components/site/section-tag";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageBanner tag="Say Hi!" lines={["Contact", "today!"]} className="md:pb-20" />
      <section className="py-24 md:py-40">
        <Reveal className="container-site flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionTag>Estimate Your Project</SectionTag>
            <h2 className="t-h2 mt-4 text-foreground">Get in touch</h2>
          </div>
          <LimeButton href={site.contactForm}>Contact</LimeButton>
        </Reveal>
      </section>
    </>
  );
}
