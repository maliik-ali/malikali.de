import "../service-pages.css";
import type { Metadata } from "next";
import { ServiceHero } from "@/components/products/redesign-hero";
import { Ask } from "@/components/products/redesign/ask";
import { GuaranteeCard } from "@/components/products/redesign/guarantee";
import { Included } from "@/components/products/redesign/included";
import { OutcomeStrip } from "@/components/products/redesign/intro-strip";
import { WhyMe } from "@/components/products/redesign/one-designer";
import { ProblemCards } from "@/components/products/redesign/problems";
import { Steps } from "@/components/products/redesign/process";
import { Proof } from "@/components/products/redesign/proof";
import { Questions } from "@/components/products/redesign/questions";
import { Head, Sheet } from "@/components/products/redesign/sheet";
import { DriftPicture, RepeatFlow } from "@/components/products/system/problem-pictures";
import { SameScreen } from "@/components/products/system/same-screen";
import { SystemOffer } from "@/components/products/system/system-offer";
import { Reveal } from "@/components/site/reveal";
import { pageMeta } from "@/lib/i18n-server";

/*
 * Service page: design system in Figma and React. Same layout and shared sections as /redesign.
 * English only until Ali approves it (englishOnly in lib/i18n.ts), so its own texts are plain English.
 * Only true claims: the before/after screen is labelled as an example, the case facts are those of /b2b.
 */

const SERVICE = "Design System";

export function generateMetadata(): Promise<Metadata> {
  return pageMeta("/design-system", {
    title: "Design System for SaaS in Figma and React",
    description: "One set of components for designers and developers, in Figma and in React. Ready in 10 working days, €5,990 fixed. Late? You get your money back.",
    robots: { index: false, follow: false }, // hidden until Ali launches it
  });
}

const faq = [
  ["Is this right for your product?", "Yes, if your SaaS is live, it keeps growing and more than one person designs or builds it. No, if you don’t have a product yet, or if your screens need a redesign first."],
  ["Will this really make us faster?", "Your team stops drawing and building the same parts again. A new screen starts with finished buttons, forms and tables, so the time goes into the feature itself. How much you save depends on how often you ship."],
  ["We don’t use React. Does it still work?", "The coded components are made with React and Tailwind. If you work with something else, tell me before you book. The Figma library and the design tokens work with any technology."],
  ["Do you need access to our code?", "It helps, but it isn’t required. Your developers get components they can add to your project and adapt."],
  ["Do you redesign our product too?", "No. You get the parts and the rules, based on how your product looks today. If important screens need a new design, the Product Redesign is the better first step."],
  ["What do I need from you?", "Your product link, a test login, your Figma file if you have one, and a short note on the technology you use."],
  ["Is an NDA possible?", "Yes. Send it with the intake form."],
];

export default function DesignSystemPage() {
  return (
    <>
      <ServiceHero eyebrow="For SaaS teams whose product grew faster than its design" title="Ship Faster and Stay" accent="Consistent Everywhere" sizeClass="sm:text-[calc(100cqw/10)]" cta="Get Your Design System">
        I turn your product into one set of finished parts, in Figma and in React. Your team builds new screens from them. Ready in 10 working days, at a fixed price.
      </ServiceHero>
      <OutcomeStrip label="What we aim for" outcomes={["New features go live sooner", "Every screen looks like one product", "Developers stop guessing", "New team members find their way fast"]} />

      <ProblemCards
        label="Sound familiar?"
        title="Your product keeps growing."
        tone="And every screen looks different."
        problems={[
          {
            title: "Your product looks patched together",
            flow: <DriftPicture />,
            signs: ["The same button exists in three versions", "New features look like they come from another product", "In demos, you hope nobody opens the old screens"],
            fix: "I collect every version, keep the best one and turn it into a part everyone uses.",
          },
          {
            title: "Every new feature takes too long",
            flow: <RepeatFlow />,
            signs: ["Developers build the same form again and again", "They ask about every color, space and state", "Users wait for the feature that would make them upgrade"],
            fix: "I give your developers finished parts in code, so they only build what is new.",
          },
        ]}
      >
        It happens to every team that ships fast. Users see it as a product they can’t quite trust.
      </ProblemCards>

      <SameScreen />

      <Proof />

      <WhyMe
        title="Done in 10 working days,"
        tone="not some day."
        other="On the side, in-house"
        compare={[
          ["Price", "Hidden in your team’s hours", "Fixed, €5,990"],
          ["Delivery", "When there is time", "10 working days"],
          ["Who does it", "Whoever is free", "Me, a senior designer"],
          ["Your roadmap", "Has to wait", "Keeps moving"],
          ["If it’s late", "You wait", "You get your money back"],
        ]}
      >
        You work directly with me, and your team keeps building features in the meantime.
      </WhyMe>

      <Steps
        title="Three steps"
        tone="to one shared system."
        steps={[
          { picture: { kind: "form", ask: "What do you build with?", answer: "React and Tailwind" }, time: "10 minutes", title: "Book and fill in the form", text: "You get an invoice and a short form: product link, test login, your Figma file and the technology you use." },
          { picture: { kind: "parts" }, time: "10 working days", title: "I build your system", text: "I collect what you have, set colors, type and spacing, and build every part in Figma and in React." },
          { picture: { kind: "review", comment: "Can we add a smaller button?" }, time: "Your review", title: "Review and roll out", text: "You comment in Figma and I revise once. Your team gets the rules for every part and a video to start with." },
        ]}
      />

      <Sheet tone="grey" id="calculator">
        <div className="container-site">
          <Head label="The offer" title="All the parts" tone="your product needs.">These six groups are the core. We agree on the exact list in the form.</Head>
          <SystemOffer service={SERVICE} bookHref="#ask" />
          <Reveal className="mt-3.5 lg:mt-5">
            <Included
              title="Included"
              tone="in your system"
              note="Six things, one fixed price."
              items={[
                { picture: "library", title: "Figma library", text: "All parts with their variants and states, for desktop and mobile." },
                { picture: "tokens", title: "Design tokens", text: "Colors, type, spacing and corners, set once for Figma and code." },
                { picture: "code", title: "React components", text: "Built with Tailwind, and they match the Figma library." },
                { picture: "contrast", title: "Accessible parts", text: "Contrast, focus and keyboard use follow WCAG 2.2 AA." },
                { picture: "docs", title: "Rules for every part", text: "When to use it and when not, plus a video for your team." },
                { picture: "files", title: "You own everything", text: "All files and all code are yours, with no subscription.", files: ["Figma library", "React components", "Rules and video"] },
              ]}
            />
          </Reveal>
        </div>
      </Sheet>

      <Questions items={faq} />

      <GuaranteeCard
        title="You take zero risk on timing."
        tone="I take all of it."
        name="The “on time or it’s free” guarantee"
        seal="On time or it’s free · 100% money back · "
        cta="Get Your Design System"
        promises={[
          ["Delivered on time, or you get every cent back.", "If your design system isn’t there within 10 working days after your form is complete and the invoice is paid, you get a full refund."],
          ["One revision round is always included.", "Tell me what doesn’t fit your team and I revise it, so everyone can work with it from day one."],
        ]}
      >
        The whole process runs online. You spend about 10 minutes on a form and one review. I handle the rest.
      </GuaranteeCard>

      <Ask
        copy={{
          service: SERVICE,
          title: "Not sure if you",
          tone: "need a system yet?",
          text: "Send me your link. I look at your product and tell you if a design system pays off now, or if something else should come first. Free, by email, no call.",
          subject: "Do we need a design system?",
          question: "What slows you down?",
          options: ["Screens don’t match", "Features take too long", "Other issue"],
          example: "e.g. Every developer builds forms in a different way",
        }}
      />
    </>
  );
}
