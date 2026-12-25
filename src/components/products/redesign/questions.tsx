import { getT } from "@/lib/i18n-server";
import { Head, Sheet } from "./sheet";

/** Questions and answers, closed until clicked. `items`: [question, answer]. */
export async function Questions({ items }: { items: string[][] }) {
  const t = await getT();
  return (
    <Sheet tone="dark">
      <div className="container-site">
        <Head label={t("Questions", "Fragen")} title={t("Questions", "Fragen")} tone={t("before you book.", "vor der Buchung.")} />
        <div className="mx-auto max-w-[860px] border-t border-foreground/15">
          {items.map(([q, a]) => (
            <details key={q} className="group border-b border-foreground/15">
              <summary className="t-h4 flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-foreground [&::-webkit-details-marker]:hidden">
                {q}
                <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full text-2xl font-light transition-[rotate,background-color] inset-ring inset-ring-foreground/20 group-open:rotate-45 group-open:bg-primary group-open:text-ink">+</span>
              </summary>
              <p className="t-body pb-6 pr-14">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </Sheet>
  );
}
