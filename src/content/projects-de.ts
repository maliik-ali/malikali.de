import type { Project } from "./projects";

/**
 * German text for the case studies. The English text lives in Supabase (case_studies) with
 * src/content/projects.ts as fallback; images, order and related links always come from there.
 * When you change a case study in Supabase, update its German text here too.
 * A slug that is missing here simply shows in English on /de.
 */
type DeText = Pick<Project, "card" | "eyebrow" | "title" | "summary" | "body"> & { info: string[] };

export const projectsDe: Record<string, DeText> = {
  aip: {
    card: "KI-SaaS-Plattform",
    eyebrow: "KI-basierte",
    title: ["SaaS-", "Plattform"],
    summary: "Produktdesign für eine responsive Web- und Mobile-App verantwortet, von User Flows über UX-Strategie bis zu UI-Systemen.",
    info: ["Nutzer in der MVP-Phase", "App-Downloads", "Zufriedene Studierende"],
    body: `<p>Verantwortlich für das gesamte Produktdesign einer KI-gestützten Lernplattform (Web und Mobile), ausgehend von einem leeren Blatt. Ich habe Produktstruktur, zentrale User Flows und skalierbare UI-Systeme definiert, um aus einer abstrakten Idee ein nutzbares MVP zu machen. Onboarding und Kern-Workflows wurden durch Nutzertests und Iteration verbessert. In einem cross-funktionalen Team habe ich entwicklungsfertige Figma-Designs geliefert und so geholfen, das Produkt auf über 1 Mio. Nutzer zu skalieren.</p><h4>Problem</h4><p>Studierende nutzen viele voneinander getrennte Tools (Notizen, Karteikarten, Nachhilfe). Das macht Lernen zersplittert, zeitaufwendig und schwer durchzuhalten. Bestehende Lösungen setzten auf mehr Funktionen statt auf ein einfacheres Lernerlebnis.</p><h4>Produktdefinition</h4><p>Von Grund auf habe ich das Produkt mitgestaltet:</p><ul><li>Zentrale Anwendungsfälle identifiziert (Prüfungsvorbereitung, Zusammenfassungen, Karteikarten, Nachhilfe)</li><li>Funktionen nach Nutzen für die Nutzer priorisiert, nicht nach Komplexität</li><li>Das Produkt als <strong>geführtes Lernsystem statt als Tool-Sammlung</strong> strukturiert</li></ul><p>👉 Ziel war nicht, mehr Funktionen zu bauen, sondern eine <strong>klare Lernreise</strong> zu schaffen</p><h4>Wichtigste Erkenntnis</h4><p>Die frühe Exploration zeigte:</p><ul><li>Nutzer brauchen nicht mehr Lerntools → sie brauchen <strong>Klarheit und Struktur</strong></li><li>Zu viele Optionen erhöhen die Absprungrate</li><li>Ein geführter Ablauf steigert das Engagement stärker als mehr Funktionstiefe</li></ul><h4>Lösung</h4><p>Ein Onboarding gestaltet, das Nutzer direkt in einen persönlichen Lernpfad führt</p><ul><li>Strukturierte Workflows für die Kernfunktionen entworfen (Karteikarten, Zusammenfassungen, Prüfungsvorbereitung)</li><li>Ein modulares UI-System gebaut, das viele Funktionen trägt, ohne Nutzer zu überfordern</li><li>Ein einheitliches Erlebnis über Web, Mobile und Tablet gestaltet</li><li>Ein skalierbares Design-System für künftiges Produktwachstum aufgebaut</li><li>Entwicklungsfertige Figma-Dateien für die Umsetzung geliefert</li></ul><h4>Wirkung</h4><p>Das MVP erreichte innerhalb von 90 Tagen nach dem Launch 5.000 Nutzer</p><ul><li>Beitrag zur Skalierung der Plattform auf über 1 Mio. Nutzer</li><li>Schnellere Produktiteration dank strukturiertem Design-System</li><li>Mehr Klarheit und Benutzerfreundlichkeit im zentralen Lernerlebnis</li></ul>`,
  },
  b2b: {
    card: "B2B-Plattform für Hausrenovierung",
    eyebrow: "Hausrenovierung",
    title: ["B2B-", "Plattform"],
    summary: "Web- und Mobile-Erlebnisse von Anfang bis Ende gestaltet und die Plattform in klare, skalierbare User Flows gegliedert.",
    info: ["Gestaltete Screens", "Mehr Conversion", "Zufriedene Dienstleister"],
    body: `<p>Home Gig ist eine B2B-Plattform für Hausrenovierung, die Eigentümer mit Dienstleistern für Renovierungsprojekte zusammenbringt. Ich habe die Nutzerforschung geleitet und die zentralen Web- und Mobile-Erlebnisse gestaltet, mit klaren, skalierbaren User Flows. Mit Material Design habe ich das Produkt über mehr als 100 Screens vereinheitlicht und die Conversion-Rate durch datenbasierte UX-Entscheidungen um 62 % gesteigert.</p><h4>Problem</h4><p>Anders als Freelancer-Marktplätze kämpfen Renovierungsplattformen mit:</p><ul><li>unklaren Projektanforderungen</li><li>uneinheitlichen Preisvorstellungen</li><li>chaotischer Kommunikation zwischen Eigentümern und Dienstleistern</li></ul><p>Das führt zu schlechten Matches, verlorener Zeit und wenig Vertrauen auf beiden Seiten.</p><h4>Wichtigste Erkenntnis</h4><p>Eine direkte Kopie von Freelancer-Marktplätzen funktioniert hier nicht.</p><p>👉 Eigentümer brauchen <strong>geführte Eingaben und Klarheit vor dem Matching</strong><br>👉 Dienstleister brauchen <strong>qualifizierte Anfragen statt Masse</strong></p><h4>Lösung</h4><p>Das Upwork-artige Bietermodell in ein <strong>strukturiertes Auftragssystem</strong> für Hausrenovierung umgewandelt</p><ul><li><strong>Geführte Projekterstellung</strong> gestaltet, die vage Anforderungen reduziert und Schätzungen genauer macht</li><li>Ein <strong>kontrolliertes Angebotsverfahren</strong> gebaut, das Spam und irrelevante Anfragen verhindert</li><li><strong>Faire Verteilung der Anfragen</strong> eingeführt, damit kein Ungleichgewicht zwischen Dienstleistern entsteht</li><li>Ein skalierbares Design-System über mehr als 100 Screens für einheitliches Produktwachstum geschaffen</li></ul><h4>Wirkung</h4><p>Conversion-Rate um <strong>62 %</strong> gesteigert, durch strukturierte Abläufe und bessere Matches</p><ul><li>Weniger Reibung in der Kommunikation, weil geführte Interaktionen unstrukturierte Nachrichten ersetzen</li><li>Eine skalierbare Grundlage für einen zweiseitigen Marktplatz geschaffen</li></ul>`,
  },
  sag: {
    card: "Rebranding einer SaaS-Designagentur",
    eyebrow: "SaaS",
    title: ["Agentur-", "Redesign"],
    summary: "Die Website einer SaaS-Agentur neu gestaltet, um das Nutzererlebnis zu verbessern und die Conversion-Rate zu steigern.",
    info: ["Kundenzufriedenheit", "Mehr Conversion", "Responsives Design"],
    body: `<p>Redesign und Rebranding der Website einer SaaS-Designagentur geleitet, um das Nutzererlebnis zu verbessern und mehr Kunden zu gewinnen. Aus einer optisch ansprechenden, aber schwach konvertierenden Seite wurde ein strukturiertes, auf Conversion ausgerichtetes Erlebnis. Die Conversion-Rate stieg um 30 %, dank besserer Navigation, klarer Botschaften und stärkerer Call-to-Actions.</p><h4>Problem</h4><p>Trotz starkem visuellem Design machte die Website kaum Besucher zu Kunden:</p><ul><li>niedrige Conversion-Rate trotz stabilem Traffic</li><li>unklare Navigation zwischen Leistungen und Portfolio</li><li>schwache oder fehlende Call-to-Actions</li><li>uneinheitliches Branding, das Vertrauen kostete</li></ul><p>👉 Die Seite sah gut aus, <strong>führte Nutzer aber nicht zur Handlung</strong></p><h4>Wichtigste Erkenntnis</h4><p>Analyse und Nutzerfeedback zeigten:</p><ul><li>Nutzer waren interessiert, <strong>wussten aber nicht, was sie als Nächstes tun sollten</strong></li><li>Portfolio und Leistungen fehlte <strong>eine klare Struktur und Hierarchie</strong></li><li>Visuelles Design allein reichte nicht → <strong>die Hürde bei der Entscheidung war hoch</strong></li></ul><p>👉 Das Problem war nicht die Ästhetik, sondern <strong>fehlende Klarheit und Richtung</strong></p><h4>Lösung</h4><p>Die Website mit einer <strong>Conversion-first-Struktur</strong> neu gestaltet, die Nutzer vom Einstieg über Vertrauen zur Handlung führt</p><ul><li>Navigation vereinfacht, damit Leistungen und Portfolio <strong>leichter zu entdecken und zu verstehen</strong> sind</li><li><strong>Klare, strategisch platzierte CTAs</strong> eingeführt, die Kundenanfragen fördern</li><li>Branding überarbeitet für eine <strong>einheitliche und vertrauenswürdige Identität</strong></li><li>High-Fidelity-Designs und Prototypen erstellt, validiert durch Usability- und A/B-Tests</li></ul><h4>Wirkung</h4><p>Conversion-Rate um <strong>30 %</strong> gesteigert</p><ul><li>Mehr Engagement und längere Verweildauer auf der Seite</li><li>Mehr Kundenanfragen und Projektabschlüsse</li><li>Stärkere Markenwahrnehmung und klarere Darstellung der Leistungen</li></ul>`,
  },
  mtb: {
    card: "Redesign einer EdTech-Plattform",
    eyebrow: "EdTech",
    title: ["Plattform-", "Redesign"],
    summary: "Mit einem Awwwards-Preis ausgezeichnete Mathe-Lernplattform, die weltweit über 1 Million Schülern hilft.",
    info: ["Nutzer der Plattform", "Weniger Absprünge", "Mehr Conversion"],
    body: `<p>Redesign einer preisgekrönten deutschen EdTech-Plattform geleitet und Benutzerfreundlichkeit, Lesbarkeit und Conversion in einem inhaltsreichen Erlebnis verbessert. Aus einer zersplitterten, werbelastigen Oberfläche wurde eine strukturierte, nutzerfreundliche Lernplattform. Die Absprungrate sank um 30 % und die Conversion-Rate stieg um 15 %, dank datenbasierter UX-Verbesserungen.</p><h4>Problem</h4><p>Trotz über 1 Mio. Nutzern litt die Plattform unter:</p><ul><li>hoher Absprungrate in den ersten Minuten</li><li>schlechter Lesbarkeit komplexer Mathe-Inhalte</li><li>zu viel Werbung und aufdringlichen Pop-ups</li><li>schwieriger Navigation und Inhaltssuche</li></ul><p>👉 Nutzer gingen schnell wieder, weil das <strong>Erlebnis voller Reibung</strong> war</p><h4>Wichtigste Erkenntnis</h4><p>Die Forschung zeigte:</p><ul><li>Das Problem waren nicht die Inhalte → sondern <strong>Darstellung und Klarheit</strong></li><li>Werbung und Pop-ups störten die Konzentration und kosteten Vertrauen</li><li>Schüler brauchten ein <strong>ruhiges, ablenkungsfreies Leseerlebnis</strong></li><li>Manche Nutzer waren bereit, für <strong>werbefreies Lernen</strong> zu bezahlen</li></ul><p>👉 Das eigentliche Problem war <strong>das Erlebnisdesign, nicht die Qualität der Inhalte</strong></p><h4>Lösung</h4><p>Die Plattform mit einer <strong>auf Lesbarkeit ausgerichteten UI</strong> neu gestaltet, optimiert fürs Lernen</p><ul><li>Aufdringliche Werbung reduziert und unnötige Pop-ups entfernt</li><li>Inhalte in <strong>klare Kategorien mit einfacher Navigation</strong> neu gegliedert</li><li><strong>PDF-basiertes Lernen (E-Books)</strong> eingeführt, für ein werbefreies Erlebnis und neue Einnahmen</li><li>Komplexe Mathe-Themen mit <strong>besserer Hierarchie und Visualisierung</strong> dargestellt</li><li>Responsive Designs geliefert und eng mit den Entwicklern zusammengearbeitet</li></ul><h4>Wirkung</h4><p>Absprungrate um <strong>30 %</strong> gesenkt</p><ul><li>Conversion-Rate um <strong>15 %</strong> gesteigert</li><li><strong>90 % positives Feedback</strong> zur Benutzerfreundlichkeit</li><li>Mehr Engagement durch ein aufgeräumtes, ablenkungsfreies Erlebnis</li></ul>`,
  },
};

/** Case study in German where a translation exists; English otherwise. */
export function toGerman(p: Project): Project {
  const de = projectsDe[p.slug];
  if (!de) return p;
  return {
    ...p,
    card: de.card,
    eyebrow: de.eyebrow,
    title: de.title,
    summary: de.summary,
    body: de.body,
    info: p.info.map((i, n) => ({ ...i, label: de.info[n] ?? i.label })),
  };
}
