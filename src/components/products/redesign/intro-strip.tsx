import { getT } from "@/lib/i18n-server";
import { cn } from "@/lib/utils";
import { Marquee } from "./sheet";

/** Background and line color of the drawn screens. */
const palettes = [
  ["#c9f31d", "#0d0d0d"],
  ["#1e1e1e", "#c9f31d"],
  ["#f3f5f2", "#0d0d0d"],
  ["#2a2a2a", "#f3f5f2"],
  ["#c9f31d", "#1a1a1a"],
  ["#f3f5f2", "#5a5a5a"],
];

const Bar = ({ className }: { className: string }) => <span className={cn("h-2 rounded bg-current opacity-70", className)} />;
const Block = () => <span className="flex-1 rounded-md bg-current opacity-[0.14]" />;

function Screen({ colors: [background, color], phone }: { colors: string[]; phone?: boolean }) {
  return (
    <div className={cn("mr-4 flex h-[200px] shrink-0 flex-col gap-2.5 rounded-[20px] bg-[#141414] p-3 inset-ring inset-ring-white/10 md:h-[240px]", phone ? "w-[112px] px-2 md:w-[130px]" : "w-[310px] md:w-[380px]")}>
      {!phone && <span className="flex gap-1.5">{[0, 1, 2].map((i) => <span key={i} className="size-[7px] rounded-full bg-[#2c2c2c]" />)}</span>}
      <div className="flex flex-1 flex-col gap-2 rounded-[10px] p-3.5" style={{ background, color }}>
        <Bar className={phone ? "w-3/5" : "w-2/5"} />
        <Bar className="w-5/6" />
        {phone ? <Block /> : <Bar className="w-3/5" />}
        <span className={cn("h-4 rounded-full bg-current", !phone && "w-16")} />
        {phone ? <Block /> : <span className="flex flex-1 gap-1.5"><Block /><Block /><Block /></span>}
      </div>
    </div>
  );
}

/** Under the hero: the promises as a running line, then a strip of drawn screens. */
export async function IntroStrip() {
  const t = await getT();
  const promises = [
    t("More trials become paying customers", "Mehr Testnutzer werden zahlende Kunden"),
    t("More users upgrade on their own", "Mehr Nutzer upgraden von selbst"),
    t("Screens in 5–7 working days", "Screens in 5–7 Werktagen"),
    t("Fixed price from €690", "Festpreis ab 690 €"),
    t("No sales calls", "Keine Verkaufsgespräche"),
    t("On time or your money back", "Pünktlich oder Geld zurück"),
  ];
  return (
    <section data-theme="dark" className="bg-background pb-16 text-foreground md:pb-20">
      <ul className="sr-only">{promises.map((p) => <li key={p}>{p}</li>)}</ul>
      <Marquee className="border-y border-foreground/10 py-6" seconds={70}>
        {promises.map((p) => (
          <span key={p} className="flex items-center whitespace-nowrap font-display text-lg tracking-[-0.02em] text-foreground/80 md:text-2xl">
            {p}<span className="mx-7 text-[0.7em] text-accent md:mx-9">✦</span>
          </span>
        ))}
      </Marquee>
      <Marquee className="mt-10 md:mt-16" seconds={90}>
        {palettes.map((colors, i) => (
          <div key={i} className="flex">
            <Screen colors={colors} />
            {i % 2 === 1 && <Screen phone colors={palettes[(i + 3) % palettes.length]} />}
          </div>
        ))}
      </Marquee>
    </section>
  );
}
