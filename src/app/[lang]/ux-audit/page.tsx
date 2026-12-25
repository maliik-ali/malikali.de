import "../service-pages.css";
import type { Metadata } from "next";
import { AuditPicker } from "@/components/products/audit/audit-picker";
import { LeaveFlow } from "@/components/products/audit/problem-pictures";
import { SampleFindings } from "@/components/products/audit/sample-findings";
import { ServiceHero } from "@/components/products/redesign-hero";
import { Ask } from "@/components/products/redesign/ask";
import { GuaranteeCard } from "@/components/products/redesign/guarantee";
import { Included } from "@/components/products/redesign/included";
import { OutcomeStrip } from "@/components/products/redesign/intro-strip";
import { WhyMe } from "@/components/products/redesign/one-designer";
import { ProblemCards, UpgradeFlow } from "@/components/products/redesign/problems";
import { Steps } from "@/components/products/redesign/process";
import { Proof } from "@/components/products/redesign/proof";
import { Questions } from "@/components/products/redesign/questions";
import { Head, Sheet } from "@/components/products/redesign/sheet";
import { Reveal } from "@/components/site/reveal";
import { pageMeta } from "@/lib/i18n-server";

/*
 * Service page: UX/UI audit with accessibility check. Same layout and shared sections as /redesign.
 * English only until Ali approves it (englishOnly in lib/i18n.ts), so its own texts are plain English.
 * Only true claims: the finding shown is labelled as an example, and the accessibility check is not legal advice.
 */

const SERVICE = "UX Audit";

export function generateMetadata(): Promise<Metadata> {
  return pageMeta("/ux-audit", {
    title: "UX Audit for SaaS with Accessibility Check",
    description: "A senior designer goes through your SaaS and shows you why users leave. Ranked list of fixes with accessibility check in 3 working days, €490 fixed.",
    robots: { index: false, follow: false }, // hidden until Ali launches it
  });
}

const faq = [
  ["Is this right for your product?", "Yes, if your SaaS is live and you want to know what to fix first. No, if you don’t have a product yet, or if you already know which screens you want redesigned. Then the Product Redesign fits better."],
  ["Will this really bring me more customers?", "The audit shows you what stops people from signing up, paying or upgrading. The gain comes when your team ships the fixes, so the list starts with those that promise the most for the least work."],
  ["Why not use an automated tool or AI?", "Tools are good at finding technical errors, such as missing labels or weak contrast. They don’t know why a new user gives up in your onboarding. I go through your product by hand, like a customer would."],
  ["Does the European Accessibility Act apply to me?", "It depends on your product and your customers. It has applied since June 2025 to many digital services for consumers, and larger companies and public offices often ask their suppliers for it too. I show you where your product falls short of WCAG 2.2 AA. This is a design review, not legal advice."],
  ["Do you fix the problems too?", "The audit gives your team the plan. If you want me to redesign the screens, book a Product Redesign within 30 days and I take the full €490 off its price."],
  ["What do I need from you?", "Your product link, a test login and the numbers you have, such as sign-ups or trial-to-paid. No analytics? That’s fine, I work from your live product."],
  ["Is an NDA possible?", "Yes. Send it with the intake form."],
];

export default function UxAuditPage() {
  return (
    <>
      <ServiceHero eyebrow="For SaaS founders who don’t know why users leave" title="Find What’s Holding" accent="Your SaaS Back" sizeClass="sm:text-[calc(100cqw/9)]" cta="Get Your Audit">
        I go through your product like a new customer and show you where people get stuck. You get a ranked list of fixes in 3 working days, for a fixed €490.
      </ServiceHero>
      <OutcomeStrip label="What you will know" outcomes={["Why new users leave", "Why trials don’t pay", "Why your new feature gets ignored", "What to fix first"]} />

      <ProblemCards
        label="Sound familiar?"
        title="Your numbers show that users leave."
        tone="They don’t show why."
        problems={[
          {
            title: "New users leave before they pay",
            flow: <LeaveFlow gone="They leave" paid="Paid plan" />,
            signs: ["People sign up, look around and never come back", "Everyone on your team has a different idea why", "You changed the page, and the numbers stayed the same"],
            fix: "I go through every step like a new user and mark the exact spot where people give up.",
          },
          {
            title: "Existing users ignore what you build",
            flow: <UpgradeFlow product="Your SaaS" feature="New feature" small="Small plan" big="Bigger plan" />,
            signs: ["You launched a new feature and hardly anyone opens it", "Customers ask support for things your product can already do", "Almost nobody upgrades without a sales call"],
            fix: "I check how users find the feature and the bigger plan, and show you what is in the way.",
          },
        ]}
      >
        So every meeting ends with a new guess, and your team builds the wrong thing first.
      </ProblemCards>

      <SampleFindings />

      <Proof
        lead={{
          name: "Andrew Bennet",
          title: "He identified critical conversion friction points that we hadn't noticed and provided very clear, practical solutions.",
          text: "The roadmap he provided made it super easy for our team to start fixing issues right away.",
        }}
      />

      <WhyMe
        title="Checked by a senior designer,"
        tone="not by a scanner."
        other="Automated tool"
        compare={[
          ["Who checks", "A script", "Me, by hand"],
          ["What it finds", "Technical errors", "Why users leave, plus accessibility"],
          ["What you get", "A long list of errors", "A short list, best fixes first"],
          ["How it’s explained", "Codes for developers", "Plain words on your screens"],
          ["If it’s no use", "You keep looking", "You get your money back"],
        ]}
      >
        You work directly with me, and every finding comes from using your product, not from a template.
      </WhyMe>

      <Steps
        title="Three steps"
        tone="to a clear plan."
        steps={[
          { picture: { kind: "form", ask: "What worries you most?", answer: "Trials don’t convert" }, time: "10 minutes", title: "Book and fill in the form", text: "Choose what I should check. You get an invoice and a short form: product link, test login and your main worry." },
          { picture: { kind: "check" }, time: "3 working days", title: "I go through your product", text: "I use it like a new customer, mark every place where people get stuck, and test it for accessibility." },
          { picture: { kind: "fixes" }, time: "The same week", title: "Your team ships the first fixes", text: "You get the ranked list, your marked screens and a video. The 10 quick fixes are ready to build right away." },
        ]}
      />

      <Sheet tone="grey" id="calculator">
        <div className="container-site">
          <Head label="The offer" title="What should I" tone="check first?">Choose up to five parts of your product. The price stays the same.</Head>
          <AuditPicker service={SERVICE} bookHref="#ask" />
          <Reveal className="mt-3.5 lg:mt-5">
            <Included
              title="Included"
              tone="in every audit"
              note="Six things, one fixed price."
              items={[
                { picture: "pins", title: "Your screens, marked up", text: "Every problem on the exact spot, with the reason behind it." },
                { picture: "ranking", title: "Ranked list of fixes", text: "Sorted by impact and effort, so the next step is clear." },
                { picture: "wins", title: "10 quick fixes", text: "Small changes your team can ship within a week." },
                { picture: "contrast", title: "Accessibility check", text: "Contrast, keyboard, labels and focus, tested against WCAG 2.2 AA." },
                { picture: "video", title: "10-minute video walkthrough", text: "Recorded, so nobody needs a meeting." },
                { picture: "files", title: "You own everything", text: "Share it with your team and your developers as you like.", files: ["Marked screens", "List of fixes", "Video"] },
              ]}
            />
          </Reveal>
        </div>
      </Sheet>

      <Questions items={faq} />

      <GuaranteeCard
        title="A useful audit,"
        tone="or your money back."
        name="The “useful or it’s free” guarantee"
        seal="Useful or it’s free · 100% money back · "
        cta="Get Your Audit"
        promises={[
          ["At least 10 fixes your team can act on.", "If your audit has fewer than 10 clear fixes, you get every cent back."],
          ["Delivered on time.", "If your audit isn’t there within 3 working days after your form is complete and the invoice is paid, you get a full refund."],
        ]}
      >
        The whole process runs online. You spend about 10 minutes on a form. I handle the rest.
      </GuaranteeCard>

      <Ask
        copy={{
          service: SERVICE,
          title: "Not sure if you",
          tone: "need an audit?",
          text: "Send me your link. I look at your product and tell you if an audit helps you, or if something else should come first. Free, by email, no call.",
          subject: "Do I need a UX audit?",
          question: "Where do you lose them?",
          options: ["New users don’t pay", "Existing users don’t upgrade", "Other issue"],
          example: "e.g. Many people start the trial, but few come back on day two",
        }}
      />
    </>
  );
}
