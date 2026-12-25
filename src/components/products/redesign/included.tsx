"use client";

import { Check, MousePointer2, Play, X } from "lucide-react";
import { AnimatePresence, MotionConfig, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/components/site/lang";
import { aboutImage } from "@/content/site";
import { tr } from "@/lib/i18n";
import { SiteImage } from "@/components/site/site-image";
import { cn } from "@/lib/utils";

/*
 * What is included: six panels in one row, one of them open with its picture.
 * The next panel opens by itself while the card is on screen, also under the mouse. A click opens a
 * panel at once and it stays a little longer. Keyboard focus pauses it; reduced motion turns it off.
 * Below lg the same six are a list. Every open item there has the same height, so the page never jumps.
 */

const ease = [0.22, 1, 0.36, 1] as const;
const STEP = 3000;
const STEP_AFTER_CLICK = 7000;

export type IncludedItem = { picture: keyof typeof pictures; title: string; text: string; /** names in the "files" picture */ files?: string[] };

/** `title` + `tone`: the two-part heading, `note`: the line on the right. */
export function Included({ title: heading, tone, note, items }: { title: string; tone: string; note: string; items: IncludedItem[] }) {

  const card = useRef<HTMLDivElement>(null);
  const inView = useInView(card, { amount: 0.35 });
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(0);
  const [held, setHeld] = useState(false);
  const [picked, setPicked] = useState(false);
  const playing = inView && !held && !reduced;
  const count = items.length;

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      setPicked(false);
      setOpen((i) => (i + 1) % count);
    }, picked ? STEP_AFTER_CLICK : STEP);
    return () => clearTimeout(timer);
  }, [playing, open, picked, count]);

  const pick = (i: number) => {
    setPicked(true);
    setOpen(i);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={card}
        className="r-card bg-ink p-2.5 text-white md:p-3"
        onFocus={(e) => setHeld(e.target.matches(":focus-visible"))}
        onBlur={() => setHeld(false)}
      >
        <div className="flex flex-col gap-1.5 px-4 pb-6 pt-5 md:flex-row md:items-center md:justify-between md:px-6">
          <h3 className="t-h3 text-balance">
            {heading} <span className="text-white/55">{tone}</span>
          </h3>
          <p className="font-sans text-base text-white/65">{note}</p>
        </div>

        {/* large screens: one row. Closed panels are 84px wide, the open one takes the rest. */}
        <div className="@container hidden lg:block">
          <ul className="flex h-[400px] gap-2.5">
            {items.map(({ title, text }, i) => {
              const on = i === open;
              return (
                <li
                  key={title}
                  className={cn(
                    "r-inner relative shrink-0 overflow-hidden transition-[width,background-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                    on ? "w-[calc(100cqw-470px)] bg-[#1b1b1b]" : "w-[84px] bg-[#161616] hover:bg-[#222]",
                  )}
                >
                  <div
                    id={`included-row-${i}`}
                    className={cn("absolute inset-y-0 left-0 grid w-[calc(100cqw-470px)] grid-cols-[210px_1fr] transition-opacity xl:grid-cols-[250px_1fr]", on ? "opacity-100 delay-300 duration-400" : "invisible opacity-0")}
                  >
                    <div className="flex flex-col justify-end p-6 xl:p-7">
                      <p className="t-h4">{title}</p>
                      <p className="mt-2 text-pretty font-sans text-base leading-relaxed text-white/65">{text}</p>
                    </div>
                    <PictureBox className="h-full" item={items[i]} show={on} size="scale-[0.6] xl:scale-[0.84]" />
                  </div>
                  <h4 className="absolute inset-0">
                    <button
                      type="button"
                      aria-expanded={on}
                      aria-controls={`included-row-${i}`}
                      onClick={() => pick(i)}
                      className={cn("r-inner relative size-full focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-primary", on ? "cursor-default" : "cursor-pointer")}
                    >
                      <Tick on={on} className="absolute left-6 top-6" />
                      <span className={cn("t-h4 absolute bottom-6 left-[42px] -translate-x-1/2 rotate-180 whitespace-nowrap text-white/80 transition-opacity [writing-mode:vertical-rl]", on ? "opacity-0 duration-100" : "delay-300 duration-300")}>{title}</span>
                    </button>
                  </h4>
                </li>
              );
            })}
          </ul>
        </div>

        {/* phone and tablet: the same six, one under the other */}
        <ul className="grid gap-2 lg:hidden">
          {items.map(({ title, text }, i) => {
            const on = i === open;
            return (
              <li key={title} className={cn("r-inner overflow-hidden transition-colors duration-500", on ? "bg-[#1b1b1b]" : "bg-[#161616]")}>
                <h4>
                  <button type="button" aria-expanded={on} aria-controls={`included-list-${i}`} onClick={() => pick(i)} className="r-inner flex w-full cursor-pointer items-center gap-3.5 px-4 py-4 text-left focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-primary">
                    <Tick on={on} />
                    <span className={cn("t-h4", !on && "text-white/80")}>{title}</span>
                  </button>
                </h4>
                <motion.div id={`included-list-${i}`} initial={false} animate={{ height: on ? "auto" : 0, visibility: on ? "visible" : "hidden" }} transition={{ duration: 0.45, ease }} className="overflow-hidden">
                  <p className="min-h-[98px] text-pretty px-4 pb-5 font-sans text-base leading-relaxed text-white/65 sm:min-h-[72px]">{text}</p>
                  <PictureBox className="h-[230px] sm:h-[330px]" item={items[i]} show={on} size="scale-[0.62] sm:scale-90" />
                </motion.div>
              </li>
            );
          })}
        </ul>
      </div>
    </MotionConfig>
  );
}

function Tick({ on, className }: { on: boolean; className?: string }) {
  return (
    <span aria-hidden className={cn("grid size-9 shrink-0 place-items-center rounded-full transition-colors duration-500", on ? "bg-primary text-ink" : "bg-white/10 text-white/80", className)}>
      <Check className="size-4" strokeWidth={3} />
    </span>
  );
}

/* ---- the pictures: drawn, decorative, they play each time their panel opens ---- */

const pictures = {
  screens: ScreensPicture,
  note: NotePicture,
  prototype: PrototypePicture,
  specs: SpecsPicture,
  video: VideoPicture,
  files: FilesPicture,
  pins: PinsPicture,
  ranking: RankingPicture,
  wins: WinsPicture,
  contrast: ContrastPicture,
  library: LibraryPicture,
  tokens: TokensPicture,
  code: CodePicture,
  docs: DocsPicture,
};

function PictureBox({ item, show, size, className }: { item: IncludedItem; show: boolean; size: string; className?: string }) {
  const Picture = pictures[item.picture];
  return (
    <div aria-hidden className={cn("relative overflow-hidden bg-[radial-gradient(rgb(255_255_255/0.12)_1px,transparent_1px)] [background-size:18px_18px]", className)}>
      <AnimatePresence>
        {show && (
          <motion.div key="picture" exit={{ opacity: 0 }} transition={{ duration: 0.15 }} className={cn("absolute left-1/2 top-1/2 -translate-1/2", size)}>
            <Picture files={item.files ?? []} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const enter = (x: number, y: number, delay: number, scale = 1) => ({
  initial: { opacity: 0, x, y, scale },
  animate: { opacity: 1, x: 0, y: 0, scale: 1 },
  transition: { delay, duration: 0.6, ease },
});

const Bar = ({ className }: { className: string }) => <span className={cn("block rounded-full", className)} />;

function Desktop({ className }: { className?: string }) {
  return (
    <div className={cn("w-[400px] overflow-hidden rounded-[14px] bg-white", className)}>
      <div className="flex gap-1.5 bg-[#e9ece7] px-3.5 py-2.5">{[0, 1, 2].map((i) => <Bar key={i} className="size-2 bg-ink/20" />)}</div>
      <div className="grid grid-cols-[70px_1fr]">
        <div className="space-y-3 border-r border-ink/8 p-3.5">
          <Bar className="h-2.5 w-8 bg-ink" />
          {[0, 1, 2, 3, 4].map((i) => <Bar key={i} className={cn("h-2", i === 1 ? "bg-primary" : "bg-ink/12")} />)}
        </div>
        <div className="p-5">
          <Bar className="h-3.5 w-2/5 bg-ink" />
          <Bar className="mt-2.5 h-2 w-3/5 bg-ink/15" />
          <div className="mt-5 grid grid-cols-3 gap-2.5">
            {[0, 1, 2].map((i) => (
              <div key={i} className={cn("h-[104px] rounded-[10px] p-2.5", i === 1 ? "bg-ink" : "bg-[#f3f5f2]")}>
                <Bar className={cn("h-2 w-1/2", i === 1 ? "bg-white" : "bg-ink/35")} />
                <Bar className={cn("mt-14 h-3.5", i === 1 ? "bg-primary" : "bg-ink/12")} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ScreensPicture() {
  return (
    <div className="relative">
      <motion.div {...enter(0, 24, 0.2)}><Desktop /></motion.div>
      <motion.div {...enter(40, 0, 0.55)} className="absolute -bottom-12 -right-2 w-[118px] rounded-[22px] border-[5px] border-[#2b2b2b] bg-white p-3">
        <Bar className="mx-auto h-1.5 w-7 bg-ink/20" />
        <Bar className="mt-3 h-2.5 w-3/4 bg-ink" />
        <Bar className="mt-1.5 h-1.5 bg-ink/15" />
        <div className="mt-3 h-14 rounded-[8px] bg-[#f3f5f2]" />
        <Bar className="mt-3 h-5 bg-primary" />
      </motion.div>
    </div>
  );
}

function NotePicture() {
  const t = tr(useLang());
  return (
    <div className="relative">
      <Desktop className="opacity-45" />
      <motion.div {...enter(0, 16, 0.4, 0.85)} className="absolute left-[110px] top-[92px] w-[270px] rounded-[18px] rounded-tl-[4px] bg-white p-5 font-sans text-sm text-ink shadow-2xl">
        <p className="font-semibold">{t("Pricing page", "Preisseite")}</p>
        <p className="mt-1.5 leading-relaxed text-ink/70">{t("Users can’t tell the plans apart. Now one plan is marked as the best fit.", "Nutzer erkennen keinen Unterschied. Jetzt ist ein Tarif als passend markiert.")}</p>
      </motion.div>
    </div>
  );
}

function PrototypePicture() {
  return (
    <div className="relative">
      <Desktop />
      <motion.span initial={{ x: 90, y: 70 }} animate={{ x: 0, y: 0 }} transition={{ delay: 0.4, duration: 0.9, ease }} className="absolute left-[252px] top-[196px]">
        <motion.span className="block" animate={{ scale: [1, 0.8, 1] }} transition={{ delay: 1.4, duration: 0.3 }}><MousePointer2 className="size-9 fill-ink text-white" /></motion.span>
      </motion.span>
    </div>
  );
}

function SpecsPicture() {
  const specs = [["button", "primary"], ["height", "48px"], ["radius", "24px"], ["color", "#C9F31D"], ["states", "hover, focus, off"]];
  return (
    <div className="w-[360px] rounded-[18px] bg-[#262626] p-7 font-mono text-base leading-loose text-white/65">
      {specs.map(([name, value], i) => <motion.p key={name} {...enter(-12, 0, 0.3 + i * 0.15)}>{name}: <span className={i ? "text-white" : "text-primary"}>{value}</span></motion.p>)}
    </div>
  );
}

function VideoPicture() {
  return (
    <div className="relative">
      <Desktop className="opacity-60" />
      <span className="absolute left-1/2 top-[42%] grid size-16 -translate-1/2 place-items-center rounded-full bg-primary text-ink"><Play className="size-6 fill-current" /></span>
      <SiteImage src={aboutImage} alt="" sizes="96px" loading="lazy" className="absolute bottom-10 left-4 size-16 rounded-full border-[3px] border-white object-cover object-[50%_20%]" />
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/20">
        <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 0.6 }} transition={{ delay: 0.3, duration: 2.6, ease: "linear" }} className="h-full origin-left bg-primary" />
      </div>
    </div>
  );
}

function FilesPicture({ files }: { files: string[] }) {
  const t = tr(useLang());
  return (
    <div className="grid w-[340px] gap-2.5 font-sans">
      {files.map((file, i) => (
        <motion.p key={file} {...enter(0, 16, 0.3 + i * 0.14)} className="flex items-center justify-between rounded-[18px] bg-[#262626] px-5 py-4 font-semibold">
          {file}<span className="rounded-full bg-primary px-3 py-1 text-xs text-ink">{t("Yours", "Ihres")}</span>
        </motion.p>
      ))}
    </div>
  );
}

/* ---- UX audit ---- */

const Pin = ({ n, className }: { n: number; className?: string }) => <span className={cn("grid size-9 place-items-center rounded-full bg-primary font-display text-base font-semibold text-ink shadow-[0_6px_18px_rgb(0_0_0/0.35)]", className)}>{n}</span>;

function PinsPicture() {
  return (
    <div className="relative">
      <Desktop />
      {["left-[176px] top-[42px]", "left-[330px] top-[120px]", "left-[60px] top-[92px]"].map((at, i) => (
        <motion.span key={at} {...enter(0, -18, 0.35 + i * 0.35, 0.5)} className={cn("absolute", at)}><Pin n={i + 1} /></motion.span>
      ))}
    </div>
  );
}

function RankingPicture() {
  const t = tr(useLang());
  const [high, medium, low] = [t("High", "Hoch"), t("Medium", "Mittel"), t("Low", "Gering")];
  const rows = [[t("Yearly price is hidden", "Jahrespreis versteckt"), high, low], [t("Three equal buttons", "Drei gleiche Buttons"), high, low], [t("Long sign-up form", "Langes Formular"), high, medium], [t("Text too light", "Text zu hell"), medium, low]];
  return (
    <div className="w-[430px] rounded-[18px] bg-white p-5 font-sans text-sm text-ink">
      <p className="grid grid-cols-[1fr_70px_70px] gap-2 border-b border-ink/10 pb-3 text-xs text-ink/65"><span>{t("Finding", "Befund")}</span><span>{t("Impact", "Wirkung")}</span><span>{t("Effort", "Aufwand")}</span></p>
      {rows.map(([name, impact, effort], i) => (
        <motion.p key={name} {...enter(0, 14, 0.25 + i * 0.2)} className="grid grid-cols-[1fr_70px_70px] items-center gap-2 border-b border-ink/10 py-3 font-medium last:border-0 last:pb-0">
          <span>{i + 1}. {name}</span>
          <span><span className={cn("rounded-full px-2.5 py-1 text-xs", impact === high ? "bg-ink text-white" : "bg-ink/10")}>{impact}</span></span>
          <span><span className={cn("rounded-full px-2.5 py-1 text-xs", effort === low ? "bg-primary" : "bg-ink/10")}>{effort}</span></span>
        </motion.p>
      ))}
    </div>
  );
}

function WinsPicture() {
  return (
    <div className="grid w-[340px] grid-cols-5 gap-3 font-display text-lg font-semibold">
      {Array.from({ length: 10 }, (_, i) => (
        <motion.span key={i} {...enter(0, 16, 0.2 + i * 0.1, 0.6)} className="grid aspect-square place-items-center rounded-[14px] bg-primary text-ink"><Check className="size-6" strokeWidth={3} /></motion.span>
      ))}
    </div>
  );
}

function ContrastPicture() {
  const t = tr(useLang());
  const rows = [["text-[#a3a3a3]", "2.5 : 1", false], ["text-[#595959]", "7 : 1", true]] as const;
  return (
    <div className="grid w-[380px] gap-3 font-sans">
      {rows.map(([color, ratio, ok], i) => (
        <motion.div key={ratio} {...enter(0, 18, 0.3 + i * 0.5)} className="flex items-center justify-between rounded-[18px] bg-white p-5">
          <span className={cn("text-lg", color)}>{t("Cancel anytime", "Jederzeit kündbar")}</span>
          <span className={cn("flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold", ok ? "bg-primary text-ink" : "bg-[#f8e3e4] text-[#9c3f4a]")}>{ok ? <Check className="size-4" strokeWidth={3} /> : <X className="size-4" strokeWidth={3} />}{ratio}</span>
        </motion.div>
      ))}
    </div>
  );
}

/* ---- design system ---- */

function LibraryPicture() {
  const t = tr(useLang());
  const box = "rounded-[16px] bg-white p-5";
  return (
    <div className="grid w-[430px] grid-cols-2 gap-3 font-sans text-sm font-semibold text-ink">
      <motion.div {...enter(0, 18, 0.2)} className={cn(box, "col-span-2 flex items-center justify-between")}>
        <span className="rounded-full bg-primary px-5 py-2.5">{t("Save", "Speichern")}</span>
        <span className="rounded-full bg-ink px-5 py-2.5 text-white">{t("Save", "Speichern")}</span>
        <span className="rounded-full px-5 py-2.5 inset-ring inset-ring-ink/25">{t("Save", "Speichern")}</span>
      </motion.div>
      <motion.div {...enter(0, 18, 0.4)} className={box}>
        <p className="font-normal text-ink/65">{t("Company", "Firma")}</p>
        <p className="mt-2 rounded-[10px] px-3 py-2.5 font-normal inset-ring-2 inset-ring-ink">Acme GmbH</p>
      </motion.div>
      <motion.div {...enter(0, 18, 0.6)} className={cn(box, "grid content-between gap-3")}>
        <span className="flex items-center justify-between font-normal">{t("Invoices", "Rechnungen")}<span className="flex h-7 w-12 items-center justify-end rounded-full bg-ink p-1"><span className="size-5 rounded-full bg-primary" /></span></span>
        <span className="flex items-center justify-between font-normal">{t("Reports", "Berichte")}<span className="flex h-7 w-12 items-center rounded-full bg-ink/20 p-1"><span className="size-5 rounded-full bg-white" /></span></span>
      </motion.div>
    </div>
  );
}

function TokensPicture() {
  const colors = ["bg-primary", "bg-ink inset-ring inset-ring-white/25", "bg-white", "bg-[#6f9c00]", "bg-[#b4525c]"];
  return (
    <div className="w-[380px] rounded-[18px] bg-[#262626] p-7 text-white">
      <div className="flex gap-3">{colors.map((c, i) => <motion.span key={c} {...enter(0, 14, 0.2 + i * 0.1, 0.6)} className={cn("size-14 rounded-full", c)} />)}</div>
      <motion.p {...enter(0, 14, 0.8)} className="mt-6 flex items-baseline gap-5 font-display font-semibold"><span className="text-4xl">Aa</span><span className="text-2xl">Aa</span><span className="text-lg">Aa</span><span className="text-sm">Aa</span></motion.p>
      <div className="mt-6 flex items-end gap-3">{[8, 16, 24, 32, 48].map((size, i) => <motion.span key={size} {...enter(0, 14, 1 + i * 0.08)} className="rounded-[4px] bg-primary/80" style={{ width: size, height: size }} />)}</div>
    </div>
  );
}

function CodePicture() {
  const props = [["variant", "primary"], ["size", "md"], ["state", "loading"]];
  return (
    <div className="grid w-[380px] gap-3">
      <div className="rounded-[18px] bg-[#262626] p-6 font-mono text-base leading-loose text-white/65">
        <p>&lt;<span className="text-primary">Button</span></p>
        {props.map(([name, value], i) => <motion.p key={name} {...enter(-12, 0, 0.3 + i * 0.2)} className="pl-5">{name}=<span className="text-white">&quot;{value}&quot;</span></motion.p>)}
        <p>/&gt;</p>
      </div>
    </div>
  );
}

function DocsPicture() {
  const t = tr(useLang());
  const cards = [[true, t("One main button per screen", "Ein Haupt-Button pro Screen")], [false, t("Two main buttons side by side", "Zwei Haupt-Buttons nebeneinander")]] as const;
  return (
    <div className="grid w-[430px] grid-cols-2 gap-3 font-sans text-sm text-ink">
      {cards.map(([good, text], i) => (
        <motion.div key={text} {...enter(0, 18, 0.25 + i * 0.35)} className="rounded-[18px] bg-white p-5">
          <div className="grid h-24 content-center justify-items-center gap-2 rounded-[12px] bg-[#f3f5f2]">
            <Bar className="h-6 w-24 bg-primary" />
            <Bar className={cn("h-6 w-24", good ? "inset-ring inset-ring-ink/25" : "bg-primary")} />
          </div>
          <p className="mt-4 flex items-center gap-2 font-semibold">{good ? <Check className="size-4 text-[#4b6a00]" strokeWidth={3} /> : <X className="size-4 text-[#b4525c]" strokeWidth={3} />}{good ? t("Do", "Richtig") : t("Don’t", "Falsch")}</p>
          <p className="mt-1 leading-relaxed text-ink/70">{text}</p>
        </motion.div>
      ))}
    </div>
  );
}
