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
import type { T } from "@/lib/i18n";
import { getT, pageMeta } from "@/lib/i18n-server";

/*
 * Service page: UX/UI audit with accessibility check. Same layout and shared sections as /redesign.
 * Only true claims: the finding shown is labelled as an example, and the accessibility check is not legal advice.
 */

const SERVICE = "UX Audit";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return pageMeta("/ux-audit", {
    title: t("UX Audit for SaaS with Accessibility Check", "UX-Audit für SaaS mit Barrierefreiheits-Check"),
    description: t("A senior designer goes through your SaaS and shows you why users leave. Ranked list of fixes with accessibility check in 3 working days, €490 fixed.", "Ein Senior-Designer prüft Ihre SaaS und zeigt, warum Nutzer abspringen. Priorisierte Liste mit Lösungen und Barrierefreiheits-Check in 3 Werktagen, 490 € Festpreis."),
    robots: { index: false, follow: false }, // hidden until Ali launches it
  });
}

const faq = (t: T) => [
  [t("Is this right for your product?", "Passt das zu Ihrem Produkt?"), t("Yes, if your SaaS is live and you want to know what to fix first. No, if you don’t have a product yet, or if you already know which screens you want redesigned. Then the Product Redesign fits better.", "Ja, wenn Ihre SaaS online ist und Sie wissen möchten, was Sie zuerst verbessern sollten. Nein, wenn Sie noch kein Produkt haben oder schon wissen, welche Screens neu gestaltet werden sollen. Dann passt das Produkt-Redesign besser.")],
  [t("Will this really bring me more customers?", "Bringt mir das wirklich mehr Kunden?"), t("The audit shows you what stops people from signing up, paying or upgrading. The gain comes when your team ships the fixes, so the list starts with those that promise the most for the least work.", "Das Audit zeigt Ihnen, was Menschen davon abhält, sich zu registrieren, zu zahlen oder upzugraden. Der Gewinn kommt, wenn Ihr Team die Lösungen umsetzt. Deshalb steht oben auf der Liste, was mit wenig Aufwand am meisten verspricht.")],
  [t("Why not use an automated tool or AI?", "Warum nicht einfach ein Tool oder KI?"), t("Tools are good at finding technical errors, such as missing labels or weak contrast. They don’t know why a new user gives up in your onboarding. I go through your product by hand, like a customer would.", "Tools finden technische Fehler gut, zum Beispiel fehlende Beschriftungen oder schwache Kontraste. Sie wissen aber nicht, warum ein neuer Nutzer in Ihrem Onboarding aufgibt. Ich gehe Ihr Produkt von Hand durch, so wie es ein Kunde tun würde.")],
  [t("Does the European Accessibility Act apply to me?", "Gilt das Barrierefreiheitsstärkungsgesetz (BFSG) für mich?"), t("It depends on your product and your customers. It has applied since June 2025 to many digital services for consumers, and larger companies and public offices often ask their suppliers for it too. I show you where your product falls short of WCAG 2.2 AA. This is a design review, not legal advice.", "Das hängt von Ihrem Produkt und Ihren Kunden ab. Das Gesetz gilt seit Juni 2025 für viele digitale Angebote für Verbraucher, und auch größere Unternehmen und Behörden verlangen Barrierefreiheit oft von ihren Lieferanten. Ich zeige Ihnen, wo Ihr Produkt WCAG 2.2 AA nicht erfüllt. Das ist eine Design-Prüfung, keine Rechtsberatung.")],
  [t("Do you fix the problems too?", "Beheben Sie die Probleme auch?"), t("The audit gives your team the plan. If you want me to redesign the screens, book a Product Redesign within 30 days and I take the full €490 off its price.", "Das Audit gibt Ihrem Team den Plan. Soll ich die Screens neu gestalten? Buchen Sie innerhalb von 30 Tagen ein Produkt-Redesign, und ich ziehe die vollen 490 € vom Preis ab.")],
  [t("What do I need from you?", "Was brauche ich von Ihnen?"), t("Your product link, a test login and the numbers you have, such as sign-ups or trial-to-paid. No analytics? That’s fine, I work from your live product.", "Ihren Produktlink, einen Test-Login und die Zahlen, die Sie haben, zum Beispiel Registrierungen oder Trial-to-Paid. Keine Analytics? Kein Problem, ich arbeite direkt mit Ihrem Produkt.")],
  [t("Is an NDA possible?", "Ist eine NDA möglich?"), t("Yes. Send it with the intake form.", "Ja. Schicken Sie sie einfach mit dem Formular.")],
];

export default async function UxAuditPage() {
  const t = await getT();
  return (
    <>
      <ServiceHero eyebrow={t("For SaaS founders who don’t know why users leave", "Für SaaS-Gründer, die nicht wissen, warum Nutzer gehen")} title={t("Find What’s Holding", "Sehen Sie, was Ihre")} accent={t("Your SaaS Back", "SaaS ausbremst")} sizeClass="sm:text-[calc(100cqw/9)]" accentClass={t("", "sm:block")} cta={t("Get Your Audit", "Audit wählen")}>
        {t("I go through your product like a new customer and show you where people get stuck. You get a ranked list of fixes in 3 working days, for a fixed €490.", "Ich gehe Ihr Produkt wie ein neuer Kunde durch und zeige Ihnen, wo Nutzer hängen bleiben. In 3 Werktagen haben Sie eine priorisierte Liste mit Lösungen, zum Festpreis von 490 €.")}
      </ServiceHero>
      <OutcomeStrip label={t("What you will know", "Das wissen Sie danach")} outcomes={[t("Why new users leave", "Warum neue Nutzer gehen"), t("Why trials don’t pay", "Warum Testnutzer nicht zahlen"), t("Why your new feature gets ignored", "Warum Ihr neues Feature ignoriert wird"), t("What to fix first", "Was Sie zuerst verbessern sollten")]} />

      <ProblemCards
        label={t("Sound familiar?", "Kommt Ihnen das bekannt vor?")}
        title={t("Your numbers show that users leave.", "Ihre Zahlen zeigen, dass Nutzer gehen.")}
        tone={t("They don’t show why.", "Aber nicht, warum.")}
        problems={[
          {
            title: t("New users leave before they pay", "Neue Nutzer gehen, bevor sie zahlen"),
            flow: <LeaveFlow gone={t("They leave", "Abgesprungen")} paid={t("Paid plan", "Bezahlt")} />,
            signs: [t("People sign up, look around and never come back", "Nutzer registrieren sich, schauen sich um und kommen nie wieder"), t("Everyone on your team has a different idea why", "Jeder im Team hat eine andere Erklärung dafür"), t("You changed the page, and the numbers stayed the same", "Sie haben die Seite geändert, und die Zahlen blieben gleich")],
            fix: t("I go through every step like a new user and mark the exact spot where people give up.", "Ich gehe jeden Schritt wie ein neuer Nutzer und markiere genau, wo Menschen aufgeben."),
          },
          {
            title: t("Existing users ignore what you build", "Bestandskunden ignorieren Neues"),
            flow: <UpgradeFlow product={t("Your SaaS", "Ihre SaaS")} feature={t("New feature", "Neues Feature")} small={t("Small plan", "Kleiner Tarif")} big={t("Bigger plan", "Größerer Tarif")} />,
            signs: [t("You launched a new feature and hardly anyone opens it", "Sie haben ein neues Feature gelauncht und kaum jemand öffnet es"), t("Customers ask support for things your product can already do", "Kunden fragen den Support nach Dingen, die Ihr Produkt längst kann"), t("Almost nobody upgrades without a sales call", "Fast niemand upgradet ohne Verkaufsgespräch")],
            fix: t("I check how users find the feature and the bigger plan, and show you what is in the way.", "Ich prüfe, wie Nutzer das Feature und den größeren Tarif finden, und zeige Ihnen, was im Weg steht."),
          },
        ]}
      >
        {t("So every meeting ends with a new guess, and your team builds the wrong thing first.", "Also endet jedes Meeting mit einer neuen Vermutung, und Ihr Team baut zuerst das Falsche.")}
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
        title={t("Checked by a senior designer,", "Geprüft von einem Senior-Designer,")}
        tone={t("not by a scanner.", "nicht von einem Scanner.")}
        other={t("Automated tool", "Automatisches Tool")}
        compare={[
          [t("Who checks", "Wer prüft"), t("A script", "Ein Skript"), t("Me, by hand", "Ich, von Hand")],
          [t("What it finds", "Was gefunden wird"), t("Technical errors", "Technische Fehler"), t("Why users leave, plus accessibility", "Warum Nutzer gehen, plus Barrierefreiheit")],
          [t("What you get", "Was Sie bekommen"), t("A long list of errors", "Eine lange Fehlerliste"), t("A short list, best fixes first", "Eine kurze Liste, das Wichtigste zuerst")],
          [t("How it’s explained", "Wie es erklärt wird"), t("Codes for developers", "Codes für Entwickler"), t("Plain words on your screens", "Klare Worte auf Ihren Screens")],
          [t("If it’s no use", "Wenn es nichts bringt"), t("You keep looking", "Sie suchen weiter"), t("You get your money back", "Sie bekommen Ihr Geld zurück")],
        ]}
      >
        {t("You work directly with me, and every finding comes from using your product, not from a template.", "Sie arbeiten direkt mit mir. Jeder Befund entsteht beim Benutzen Ihres Produkts, nicht aus einer Vorlage.")}
      </WhyMe>

      <Steps
        title={t("Three steps", "Drei Schritte")}
        tone={t("to a clear plan.", "zu einem klaren Plan.")}
        steps={[
          { picture: { kind: "form", ask: t("What worries you most?", "Was beschäftigt Sie am meisten?"), answer: t("Trials don’t convert", "Testnutzer zahlen nicht") }, time: t("10 minutes", "10 Minuten"), title: t("Book and fill in the form", "Buchen & Formular ausfüllen"), text: t("Choose what I should check. You get an invoice and a short form: product link, test login and your main worry.", "Wählen Sie, was ich prüfen soll. Sie erhalten eine Rechnung und ein kurzes Formular: Produktlink, Test-Login und Ihr größtes Problem.") },
          { picture: { kind: "check" }, time: t("3 working days", "3 Werktage"), title: t("I go through your product", "Ich prüfe Ihr Produkt"), text: t("I use it like a new customer, mark every place where people get stuck, and test it for accessibility.", "Ich benutze es wie ein neuer Kunde, markiere jede Stelle, an der Nutzer hängen bleiben, und teste die Barrierefreiheit.") },
          { picture: { kind: "fixes" }, time: t("The same week", "In derselben Woche"), title: t("Your team ships the first fixes", "Ihr Team setzt die ersten Punkte um"), text: t("You get the ranked list, your marked screens and a video. The 10 quick fixes are ready to build right away.", "Sie bekommen die priorisierte Liste, Ihre markierten Screens und ein Video. Die 10 schnellen Verbesserungen kann Ihr Team sofort umsetzen.") },
        ]}
      />

      <Sheet tone="grey" id="calculator">
        <div className="container-site">
          <Head label={t("The offer", "Das Angebot")} title={t("What should I", "Was soll ich")} tone={t("check first?", "zuerst prüfen?")}>{t("Choose up to five parts of your product. The price stays the same.", "Wählen Sie bis zu fünf Bereiche Ihres Produkts. Der Preis bleibt gleich.")}</Head>
          <AuditPicker service={SERVICE} bookHref="#ask" />
          <Reveal className="mt-3.5 lg:mt-5">
            <Included
              title={t("Included", "Alles dabei")}
              tone={t("in every audit", "in jedem Audit")}
              note={t("Six things, one fixed price.", "Sechs Dinge, ein Festpreis.")}
              items={[
                { picture: "pins", title: t("Your screens, marked up", "Ihre Screens, markiert"), text: t("Every problem on the exact spot, with the reason behind it.", "Jedes Problem genau an seiner Stelle, mit dem Grund dahinter.") },
                { picture: "ranking", title: t("Ranked list of fixes", "Priorisierte Liste"), text: t("Sorted by impact and effort, so the next step is clear.", "Sortiert nach Wirkung und Aufwand, damit der nächste Schritt klar ist.") },
                { picture: "wins", title: t("10 quick fixes", "10 schnelle Verbesserungen"), text: t("Small changes your team can ship within a week.", "Kleine Änderungen, die Ihr Team in einer Woche umsetzen kann.") },
                { picture: "contrast", title: t("Accessibility check", "Barrierefreiheits-Check"), text: t("Contrast, keyboard, labels and focus, tested against WCAG 2.2 AA.", "Kontrast, Tastatur, Beschriftungen und Fokus, geprüft nach WCAG 2.2 AA.") },
                { picture: "video", title: t("10-minute video walkthrough", "Video-Erklärung, 10 Minuten"), text: t("Recorded, so nobody needs a meeting.", "Aufgezeichnet, damit niemand ein Meeting braucht.") },
                { picture: "files", title: t("You own everything", "Alles gehört Ihnen"), text: t("Share it with your team and your developers as you like.", "Teilen Sie alles mit Ihrem Team und Ihren Entwicklern."), files: [t("Marked screens", "Markierte Screens"), t("List of fixes", "Liste mit Lösungen"), "Video"] },
              ]}
            />
          </Reveal>
        </div>
      </Sheet>

      <Questions items={faq(t)} />

      <GuaranteeCard
        title={t("A useful audit,", "Ein nützliches Audit,")}
        tone={t("or your money back.", "oder Geld zurück.")}
        name={t("The “useful or it’s free” guarantee", "Die Garantie: „Nützlich oder gratis“")}
        seal={t("Useful or it’s free · 100% money back · ", "Nützlich oder gratis · 100 % Geld zurück · ")}
        cta={t("Get Your Audit", "Audit wählen")}
        promises={[
          [t("At least 10 fixes your team can act on.", "Mindestens 10 Verbesserungen, die Ihr Team umsetzen kann."), t("If your audit has fewer than 10 clear fixes, you get every cent back.", "Enthält Ihr Audit weniger als 10 klare Verbesserungen, bekommen Sie jeden Cent zurück.")],
          [t("Delivered on time.", "Pünktlich geliefert."), t("If your audit isn’t there within 3 working days after your form is complete and the invoice is paid, you get a full refund.", "Ist Ihr Audit nicht innerhalb von 3 Werktagen nach vollständigem Formular und Zahlungseingang da, erhalten Sie den vollen Betrag zurück.")],
        ]}
      >
        {t("The whole process runs online. You spend about 10 minutes on a form. I handle the rest.", "Alles läuft online. Sie brauchen etwa 10 Minuten für ein Formular. Den Rest übernehme ich.")}
      </GuaranteeCard>

      <Ask
        copy={{
          service: SERVICE,
          title: t("Not sure if you", "Nicht sicher, ob Sie"),
          tone: t("need an audit?", "ein Audit brauchen?"),
          text: t("Send me your link. I look at your product and tell you if an audit helps you, or if something else should come first. Free, by email, no call.", "Schicken Sie mir Ihren Link. Ich sehe mir Ihr Produkt an und sage Ihnen, ob ein Audit hilft oder etwas anderes zuerst kommen sollte. Kostenlos, per E-Mail, ohne Call."),
          subject: t("Do I need a UX audit?", "Brauche ich ein UX-Audit?"),
          question: t("Where do you lose them?", "Wo verlieren Sie sie?"),
          options: [t("New users don’t pay", "Neue Nutzer zahlen nicht"), t("Existing users don’t upgrade", "Bestandskunden upgraden nicht"), t("Other issue", "Anderes Problem")],
          example: t("e.g. Many people start the trial, but few come back on day two", "z. B. Viele starten die Testphase, aber wenige kommen am zweiten Tag wieder"),
        }}
      />
    </>
  );
}
