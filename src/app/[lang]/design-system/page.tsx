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
import type { T } from "@/lib/i18n";
import { getT, pageMeta } from "@/lib/i18n-server";

/*
 * Service page: design system in Figma and React. Same layout and shared sections as /redesign.
 * Only true claims: the before/after screen is labelled as an example, the case facts are those of /b2b.
 */

const SERVICE = "Design System";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return pageMeta("/design-system", {
    title: t("Design System for SaaS in Figma and React", "Design-System für SaaS in Figma und React"),
    description: t("One set of components for designers and developers, in Figma and in React. Ready in 10 working days, €5,990 fixed. Late? You get your money back.", "Ein Satz Komponenten für Designer und Entwickler, in Figma und in React. Fertig in 10 Werktagen, 5.990 € Festpreis. Zu spät? Sie bekommen Ihr Geld zurück."),
    robots: { index: false, follow: false }, // hidden until Ali launches it
  });
}

const faq = (t: T) => [
  [t("Is this right for your product?", "Passt das zu Ihrem Produkt?"), t("Yes, if your SaaS is live, it keeps growing and more than one person designs or builds it. No, if you don’t have a product yet, or if your screens need a redesign first.", "Ja, wenn Ihre SaaS online ist, weiter wächst und mehr als eine Person daran gestaltet oder entwickelt. Nein, wenn Sie noch kein Produkt haben oder Ihre Screens zuerst ein Redesign brauchen.")],
  [t("Will this really make us faster?", "Werden wir damit wirklich schneller?"), t("Your team stops drawing and building the same parts again. A new screen starts with finished buttons, forms and tables, so the time goes into the feature itself. How much you save depends on how often you ship.", "Ihr Team gestaltet und baut dieselben Teile nicht mehr jedes Mal neu. Ein neuer Screen beginnt mit fertigen Buttons, Formularen und Tabellen, und die Zeit fließt in das Feature selbst. Wie viel Sie sparen, hängt davon ab, wie oft Sie Neues veröffentlichen.")],
  [t("We don’t use React. Does it still work?", "Wir nutzen kein React. Geht das trotzdem?"), t("The coded components are made with React and Tailwind. If you work with something else, tell me before you book. The Figma library and the design tokens work with any technology.", "Die Komponenten im Code sind mit React und Tailwind gebaut. Wenn Sie mit etwas anderem arbeiten, sagen Sie es mir vor der Buchung. Die Figma-Bibliothek und die Design-Tokens funktionieren mit jeder Technologie.")],
  [t("Do you need access to our code?", "Brauchen Sie Zugriff auf unseren Code?"), t("It helps, but it isn’t required. Your developers get components they can add to your project and adapt.", "Das hilft, ist aber nicht nötig. Ihre Entwickler bekommen Komponenten, die sie in Ihr Projekt übernehmen und anpassen können.")],
  [t("Do you redesign our product too?", "Gestalten Sie unser Produkt auch neu?"), t("No. You get the parts and the rules, based on how your product looks today. If important screens need a new design, the Product Redesign is the better first step.", "Nein. Sie bekommen die Teile und die Regeln, auf Basis Ihres heutigen Designs. Wenn wichtige Screens ein neues Design brauchen, ist das Produkt-Redesign der bessere erste Schritt.")],
  [t("What do I need from you?", "Was brauche ich von Ihnen?"), t("Your product link, a test login, your Figma file if you have one, and a short note on the technology you use.", "Ihren Produktlink, einen Test-Login, Ihre Figma-Datei, falls vorhanden, und eine kurze Info zu Ihrer Technologie.")],
  [t("Is an NDA possible?", "Ist eine NDA möglich?"), t("Yes. Send it with the intake form.", "Ja. Schicken Sie sie einfach mit dem Formular.")],
];

export default async function DesignSystemPage() {
  const t = await getT();
  return (
    <>
      <ServiceHero eyebrow={t("For SaaS teams whose product grew faster than its design", "Für SaaS-Teams, deren Produkt schneller wuchs als sein Design")} title={t("Ship Faster and Stay", "Schneller liefern,")} accent={t("Consistent Everywhere", "überall einheitlich")} sizeClass={t("sm:text-[calc(100cqw/10)]", "sm:text-[calc(100cqw/8.6)]")} accentClass={t("", "sm:block")} cta={t("Get Your Design System", "Design-System wählen")}>
        {t("I turn your product into one set of finished parts, in Figma and in React. Your team builds new screens from them. Ready in 10 working days, at a fixed price.", "Ich mache aus Ihrem Produkt einen Satz fertiger Teile, in Figma und in React. Daraus baut Ihr Team neue Screens. Fertig in 10 Werktagen, zum Festpreis.")}
      </ServiceHero>
      <OutcomeStrip label={t("What we aim for", "Unser Ziel")} outcomes={[t("New features go live sooner", "Neue Features gehen früher live"), t("Every screen looks like one product", "Jeder Screen gehört sichtbar zum selben Produkt"), t("Developers stop guessing", "Entwickler müssen nicht mehr raten"), t("New team members find their way fast", "Neue im Team finden sich schnell zurecht")]} />

      <ProblemCards
        label={t("Sound familiar?", "Kommt Ihnen das bekannt vor?")}
        title={t("Your product keeps growing.", "Ihr Produkt wächst.")}
        tone={t("And every screen looks different.", "Und jeder Screen sieht anders aus.")}
        problems={[
          {
            title: t("Your product looks patched together", "Ihr Produkt wirkt zusammengeflickt"),
            flow: <DriftPicture save={t("Save", "Senden")} long={t("save changes", "jetzt senden")} />,
            signs: [t("The same button exists in three versions", "Denselben Button gibt es in drei Versionen"), t("New features look like they come from another product", "Neue Features sehen aus wie aus einem anderen Produkt"), t("In demos, you hope nobody opens the old screens", "In Demos hoffen Sie, dass niemand die alten Screens öffnet")],
            fix: t("I collect every version, keep the best one and turn it into a part everyone uses.", "Ich sammle alle Versionen, behalte die beste und mache daraus ein Teil, das alle nutzen."),
          },
          {
            title: t("Every new feature takes too long", "Jedes neue Feature dauert zu lange"),
            flow: <RepeatFlow button="Button" form={t("Form", "Feld")} table={t("Table", "Tabelle")} feature={t("New feature", "Neues Feature")} release="Release" />,
            signs: [t("Developers build the same form again and again", "Entwickler bauen dasselbe Formular immer wieder"), t("They ask about every color, space and state", "Sie fragen bei jeder Farbe, jedem Abstand und jedem Zustand nach"), t("Users wait for the feature that would make them upgrade", "Nutzer warten auf das Feature, für das sie upgraden würden")],
            fix: t("I give your developers finished parts in code, so they only build what is new.", "Ich gebe Ihren Entwicklern fertige Teile im Code, damit sie nur noch das Neue bauen."),
          },
        ]}
      >
        {t("It happens to every team that ships fast. Users see it as a product they can’t quite trust.", "Das passiert jedem Team, das schnell liefert. Nutzer sehen ein Produkt, dem sie nicht ganz vertrauen.")}
      </ProblemCards>

      <SameScreen />

      <Proof />

      <WhyMe
        title={t("Done in 10 working days,", "Fertig in 10 Werktagen,")}
        tone={t("not some day.", "nicht irgendwann.")}
        other={t("On the side, in-house", "Intern, nebenbei")}
        compare={[
          [t("Price", "Preis"), t("Hidden in your team’s hours", "Versteckt in den Stunden Ihres Teams"), t("Fixed, €5,990", "Fest, 5.990 €")],
          [t("Delivery", "Lieferung"), t("When there is time", "Wenn mal Zeit ist"), t("10 working days", "10 Werktage")],
          [t("Who does it", "Wer es macht"), t("Whoever is free", "Wer gerade Zeit hat"), t("Me, a senior designer", "Ich, ein Senior-Designer")],
          [t("Your roadmap", "Ihre Roadmap"), t("Has to wait", "Muss warten"), t("Keeps moving", "Läuft weiter")],
          [t("If it’s late", "Bei Verspätung"), t("You wait", "Sie warten"), t("You get your money back", "Sie bekommen Ihr Geld zurück")],
        ]}
      >
        {t("You work directly with me, and your team keeps building features in the meantime.", "Sie arbeiten direkt mit mir, und Ihr Team baut in der Zeit weiter an Features.")}
      </WhyMe>

      <Steps
        title={t("Three steps", "Drei Schritte")}
        tone={t("to one shared system.", "zu einem gemeinsamen System.")}
        steps={[
          { picture: { kind: "form", ask: t("What do you build with?", "Womit entwickeln Sie?"), answer: t("React and Tailwind", "React und Tailwind") }, time: t("10 minutes", "10 Minuten"), title: t("Book and fill in the form", "Buchen & Formular ausfüllen"), text: t("You get an invoice and a short form: product link, test login, your Figma file and the technology you use.", "Sie erhalten eine Rechnung und ein kurzes Formular: Produktlink, Test-Login, Ihre Figma-Datei und Ihre Technologie.") },
          { picture: { kind: "parts" }, time: t("10 working days", "10 Werktage"), title: t("I build your system", "Ich baue Ihr System"), text: t("I collect what you have, set colors, type and spacing, and build every part in Figma and in React.", "Ich sammle, was Sie haben, lege Farben, Schrift und Abstände fest und baue jedes Teil in Figma und in React.") },
          { picture: { kind: "review", comment: t("Can we add a smaller button?", "Können wir einen kleineren Button ergänzen?") }, time: t("Your review", "Ihr Feedback"), title: t("Review and roll out", "Prüfen & einführen"), text: t("You comment in Figma and I revise once. Your team gets the rules for every part and a video to start with.", "Sie kommentieren in Figma, ich überarbeite einmal. Ihr Team bekommt Regeln für jedes Teil und ein Video für den Start.") },
        ]}
      />

      <Sheet tone="grey" id="calculator">
        <div className="container-site">
          <Head label={t("The offer", "Das Angebot")} title={t("All the parts", "Alle Teile,")} tone={t("your product needs.", "die Ihr Produkt braucht.")}>{t("These six groups are the core. We agree on the exact list in the form.", "Diese sechs Gruppen sind der Kern. Die genaue Liste legen wir im Formular fest.")}</Head>
          <SystemOffer service={SERVICE} bookHref="#ask" />
          <Reveal className="mt-3.5 lg:mt-5">
            <Included
              title={t("Included", "Alles dabei")}
              tone={t("in your system", "in Ihrem System")}
              note={t("Six things, one fixed price.", "Sechs Dinge, ein Festpreis.")}
              items={[
                { picture: "library", title: t("Figma library", "Figma-Bibliothek"), text: t("All parts with their variants and states, for desktop and mobile.", "Alle Teile mit Varianten und Zuständen, für Desktop und Mobile.") },
                { picture: "tokens", title: t("Design tokens", "Design-Tokens"), text: t("Colors, type, spacing and corners, set once for Figma and code.", "Farben, Schrift, Abstände und Ecken, einmal festgelegt für Figma und Code.") },
                { picture: "code", title: t("React components", "React-Komponenten"), text: t("Built with Tailwind, and they match the Figma library.", "Mit Tailwind gebaut und passend zur Figma-Bibliothek.") },
                { picture: "contrast", title: t("Accessible parts", "Barrierefreie Teile"), text: t("Contrast, focus and keyboard use follow WCAG 2.2 AA.", "Kontrast, Fokus und Tastaturbedienung nach WCAG 2.2 AA.") },
                { picture: "docs", title: t("Rules for every part", "Regeln für jedes Teil"), text: t("When to use it and when not, plus a video for your team.", "Wann man es nutzt und wann nicht, dazu ein Video für Ihr Team.") },
                { picture: "files", title: t("You own everything", "Alles gehört Ihnen"), text: t("All files and all code are yours, with no subscription.", "Alle Dateien und der gesamte Code gehören Ihnen, ohne Abo."), files: [t("Figma library", "Figma-Bibliothek"), t("React components", "React-Komponenten"), t("Rules and video", "Regeln und Video")] },
              ]}
            />
          </Reveal>
        </div>
      </Sheet>

      <Questions items={faq(t)} />

      <GuaranteeCard
        title={t("You take zero risk on timing.", "Sie tragen kein Zeitrisiko.")}
        tone={t("I take all of it.", "Das trage ich.")}
        name={t("The “on time or it’s free” guarantee", "Die Garantie: „Pünktlich oder gratis“")}
        seal={t("On time or it’s free · 100% money back · ", "Pünktlich oder gratis · 100 % Geld zurück · ")}
        cta={t("Get Your Design System", "Design-System wählen")}
        promises={[
          [t("Delivered on time, or you get every cent back.", "Pünktlich geliefert, oder Sie bekommen jeden Cent zurück."), t("If your design system isn’t there within 10 working days after your form is complete and the invoice is paid, you get a full refund.", "Ist Ihr Design-System nicht innerhalb von 10 Werktagen nach vollständigem Formular und Zahlungseingang da, erhalten Sie den vollen Betrag zurück.")],
          [t("One revision round is always included.", "Eine Korrekturrunde ist immer dabei."), t("Tell me what doesn’t fit your team and I revise it, so everyone can work with it from day one.", "Sagen Sie mir, was für Ihr Team nicht passt, und ich überarbeite es, damit alle vom ersten Tag an damit arbeiten können.")],
        ]}
      >
        {t("The whole process runs online. You spend about 10 minutes on a form and one review. I handle the rest.", "Alles läuft online. Sie brauchen etwa 10 Minuten für ein Formular und eine Feedback-Runde. Den Rest übernehme ich.")}
      </GuaranteeCard>

      <Ask
        copy={{
          service: SERVICE,
          title: t("Not sure if you", "Nicht sicher, ob Sie"),
          tone: t("need a system yet?", "schon ein System brauchen?"),
          text: t("Send me your link. I look at your product and tell you if a design system pays off now, or if something else should come first. Free, by email, no call.", "Schicken Sie mir Ihren Link. Ich sehe mir Ihr Produkt an und sage Ihnen, ob sich ein Design-System jetzt lohnt oder etwas anderes zuerst kommen sollte. Kostenlos, per E-Mail, ohne Call."),
          subject: t("Do we need a design system?", "Brauchen wir ein Design-System?"),
          question: t("What slows you down?", "Was bremst Sie aus?"),
          options: [t("Screens don’t match", "Screens passen nicht zusammen"), t("Features take too long", "Features dauern zu lange"), t("Other issue", "Anderes Problem")],
          example: t("e.g. Every developer builds forms in a different way", "z. B. Jeder Entwickler baut Formulare anders"),
        }}
      />
    </>
  );
}
