import { CreditCard, Crown, Package, Sparkles, UserRound, X } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { getT } from "@/lib/i18n-server";
import { cn } from "@/lib/utils";
import { Mark } from "./mark";
import { Head, Sheet } from "./sheet";

/** The two goals clients come with, in the words of a founder who sees the symptoms. */
export async function Problems() {
  const t = await getT();
  const problems = [
    {
      title: t("New users never pay", "Neue Nutzer zahlen nie"),
      flow: <PayFlow product={t("Your SaaS", "Ihre SaaS")} paid={t("Paid plan", "Bezahlt")} />,
      signs: [
        t("They sign up, click around and don’t come back", "Sie registrieren sich, klicken herum und kommen nicht wieder"),
        t("The trial ends before they see what your product can do for them", "Der Test endet, bevor sie den Nutzen Ihres Produkts sehen"),
        t("Your pricing page gets visits, but no upgrades", "Ihre Preisseite bekommt Besuche, aber keine Upgrades"),
      ],
      fix: t("I get new users to their first win faster, then ask for the payment.", "Ich bringe neue Nutzer schneller zum ersten Erfolg und frage erst dann nach der Zahlung."),
    },
    {
      title: t("Existing users never upgrade", "Bestandskunden upgraden nie"),
      flow: <UpgradeFlow product={t("Your SaaS", "Ihre SaaS")} feature={t("New feature", "Neues Feature")} small={t("Small plan", "Kleiner Tarif")} big={t("Bigger plan", "Größerer Tarif")} />,
      signs: [
        t("You launched a new feature and almost nobody opens it", "Sie haben ein neues Feature gelauncht und kaum jemand öffnet es"),
        t("Loyal users still pay for the smallest plan", "Treue Nutzer zahlen noch immer den kleinsten Tarif"),
        t("When they cancel, your product just lets them go", "Wenn sie kündigen, lässt Ihr Produkt sie einfach gehen"),
      ],
      fix: t("I put the feature where they already work, let them try it, and make the upgrade the next step.", "Ich zeige das Feature dort, wo sie arbeiten, lasse sie es testen und mache das Upgrade zum nächsten Schritt."),
    },
  ];
  return (
    <ProblemCards label={t("Sound Familiar?", "Kommt Ihnen das bekannt vor?")} title={t("Your SaaS works.", "Ihre SaaS funktioniert.")} tone={t("It just doesn’t sell.", "Sie verkauft nur nicht.")} problems={problems}>
      {t("Look at the signs. If you nod twice, your screens are losing you money. Visitors leave, trials go quiet and customers cancel.", "Achten Sie auf die Anzeichen. Wenn Sie zweimal nicken, kosten Ihre Screens Sie Geld. Besucher gehen, Testphasen schlafen ein und Kunden kündigen.")}
    </ProblemCards>
  );
}

type Problem = { title: string; flow: React.ReactNode; signs: string[]; fix: string };

/** Two problems side by side: a picture, the signs, and what I do about it. */
export function ProblemCards({ label, title, tone, problems, children }: { label: string; title: string; tone: string; problems: Problem[]; children: React.ReactNode }) {
  return (
    <Sheet tone="white">
      <div className="container-site">
        <Head label={label} title={title} tone={tone}>{children}</Head>
        <div className="grid gap-3.5 md:grid-cols-2">
          {problems.map((p, i) => (
            <Reveal key={p.title} delay={0.08 * i} className="h-full">
              <article className="r-card flex h-full flex-col bg-card p-3 md:p-4">
                {p.flow}
                <div className="flex flex-1 flex-col px-3 pb-3 pt-7 md:px-6 md:pb-6 md:pt-9">
                  <h3 className="t-h3">{p.title}</h3>
                  <ul className="mb-9 mt-6 grid gap-4 font-sans text-base leading-relaxed text-foreground/80">
                    {p.signs.map((s) => (
                      <li key={s} className="flex gap-3.5">
                        <Mark />
                        {s}
                      </li>
                    ))}
                  </ul>
                  <p className="r-inner mt-auto flex gap-3.5 bg-primary p-5 font-sans text-base font-semibold leading-relaxed text-ink"><Mark solid />{p.fix}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </Sheet>
  );
}

/*
 * Pictures after Magic UI's Animated Beam. Lines and nodes share one 400 × 220 grid:
 * a lit line is a step users take, a dashed line with a cross is the step they never take.
 */
const W = 400;
const H = 220;

export function Stage({ children, lines }: { children: React.ReactNode; lines: { d: string; blocked?: boolean; delay?: number }[] }) {
  return (
    <div aria-hidden className="r-inner relative aspect-[400/220] overflow-hidden bg-background">
      <div className="absolute inset-0 bg-[radial-gradient(rgb(13_13_13/0.12)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:radial-gradient(closest-side,#000,transparent)]" />
      <svg viewBox={`0 0 ${W} ${H}`} fill="none" className="absolute inset-0 size-full">
        {lines.map(({ d, blocked, delay = 0 }) => (
          <g key={d}>
            <path d={d} stroke="currentColor" strokeWidth={1.5} strokeDasharray={blocked ? "4 6" : undefined} className={blocked ? "text-foreground/35" : "text-accent/45"} />
            {!blocked && <path d={d} pathLength={100} stroke="#6f9c00" strokeWidth={2.5} strokeLinecap="round" strokeDasharray="22 200" className="animate-beam motion-reduce:hidden" style={{ animationDelay: `${delay}s` }} />}
          </g>
        ))}
      </svg>
      {children}
    </div>
  );
}

/** Places its content on a grid point: centered, or with its right edge there. */
export function At({ x, y, end, children }: { x: number; y: number; end?: boolean; children: React.ReactNode }) {
  return <span className={cn("absolute -translate-y-1/2", end ? "-translate-x-full" : "-translate-x-1/2")} style={{ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` }}>{children}</span>;
}

export const Person = () => <span className="grid size-8 place-items-center rounded-full bg-card text-foreground/85 inset-ring inset-ring-foreground/20 lg:size-12"><UserRound className="size-4 lg:size-5" /></span>;
export const Product = ({ children }: { children: string }) => <span className="grid h-10 place-items-center whitespace-nowrap rounded-full bg-primary px-3 font-display text-xs font-semibold text-ink shadow-[0_0_44px_rgb(201_243_29/0.35)] lg:h-14 lg:px-6 lg:text-base">{children}</span>;
export const Cross = () => <span className="grid size-5 place-items-center rounded-full bg-foreground text-background lg:size-6"><X className="size-3 lg:size-3.5" strokeWidth={3} /></span>;

export function Pill({ icon: Icon, off, children }: { icon: typeof X; off?: boolean; children: string }) {
  return (
    <span className={cn("flex h-8 items-center gap-1 whitespace-nowrap rounded-full bg-card px-2.5 font-sans text-xs font-semibold inset-ring lg:h-11 lg:gap-2 lg:px-4 lg:text-sm", off ? "text-foreground/60 inset-ring-foreground/20" : "text-foreground inset-ring-accent/60")}>
      <Icon className="size-3.5 lg:size-4" />{children}
    </span>
  );
}

function PayFlow({ product, paid }: { product: string; paid: string }) {
  const rows = [42, 110, 178];
  return (
    <Stage lines={[...rows.map((y, i) => ({ d: `M44 ${y}C104 ${y} 104 110 164 110`, delay: i * 0.7 })), { d: "M164 110H340", blocked: true }]}>
      {rows.map((y) => <At key={y} x={44} y={y}><Person /></At>)}
      <At x={164} y={110}><Product>{product}</Product></At>
      <At x={237} y={110}><Cross /></At>
      <At x={380} y={110} end><Pill icon={CreditCard} off>{paid}</Pill></At>
    </Stage>
  );
}

export function UpgradeFlow({ product, feature, small, big }: { product: string; feature: string; small: string; big: string }) {
  return (
    <Stage
      lines={[
        { d: "M36 110H134" },
        { d: "M134 110H320", delay: 0.7 },
        { d: "M134 110C230 110 200 42 320 42", blocked: true },
        { d: "M134 110C230 110 200 178 320 178", blocked: true },
      ]}
    >
      <At x={36} y={110}><Person /></At>
      <At x={134} y={110}><Product>{product}</Product></At>
      <At x={218} y={76}><Cross /></At>
      <At x={218} y={144}><Cross /></At>
      <At x={380} y={42} end><Pill icon={Sparkles} off>{feature}</Pill></At>
      <At x={380} y={110} end><Pill icon={Package}>{small}</Pill></At>
      <At x={380} y={178} end><Pill icon={Crown} off>{big}</Pill></At>
    </Stage>
  );
}
