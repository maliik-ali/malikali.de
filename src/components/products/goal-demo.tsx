"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Check, Lock, Sparkles } from "lucide-react";
import { useT } from "@/components/site/lang";
import { cn } from "@/lib/utils";

const ids = ["pay", "upgrade"] as const;
type Goal = (typeof ids)[number];

/**
 * The two goals SaaS founders come with, each as a small before/after of an invented support-inbox app.
 * Illustration only: no client product, no result numbers.
 */
export function GoalDemo() {
  const t = useT();
  const [goal, setGoal] = useState<Goal>("pay");
  const labels: Record<Goal, string> = {
    pay: t("New users pay", "Neue Nutzer zahlen"),
    upgrade: t("Existing users upgrade", "Bestandskunden upgraden"),
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const next = goal === "pay" ? "upgrade" : "pay";
    setGoal(next);
    document.getElementById(`goal-tab-${next}`)?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label={t("Your goal", "Ihr Ziel")} onKeyDown={onKey} className="flex rounded-full border border-foreground/15 bg-background p-1">
        {ids.map((id) => (
          <button
            key={id}
            id={`goal-tab-${id}`}
            type="button"
            role="tab"
            aria-selected={goal === id}
            aria-controls={`goal-panel-${id}`}
            tabIndex={goal === id ? 0 : -1}
            onClick={() => setGoal(id)}
            className={cn(
              "relative min-h-11 flex-1 cursor-pointer rounded-full px-3 py-2 font-display text-sm font-semibold leading-tight transition-colors sm:text-base",
              goal === id ? "text-primary-foreground" : "text-foreground hover:text-accent"
            )}
          >
            {goal === id && <motion.span layoutId="goal-pill" className="absolute inset-0 rounded-full bg-primary" transition={{ type: "spring", stiffness: 380, damping: 34 }} />}
            <span className="relative">{labels[id]}</span>
          </button>
        ))}
      </div>

      {/* Both panels share one grid cell, so switching never changes the height */}
      <div className="mt-5 grid">
        {ids.map((id) => (
          <div
            key={id}
            id={`goal-panel-${id}`}
            role="tabpanel"
            aria-labelledby={`goal-tab-${id}`}
            inert={goal !== id}
            className={cn("col-start-1 row-start-1 flex flex-col transition-[opacity,translate] duration-500", goal === id ? "opacity-100" : "translate-y-3 opacity-0")}
          >
            {id === "pay" ? <PayDemo /> : <UpgradeDemo />}
          </div>
        ))}
      </div>
      <p className="mt-4 font-sans text-sm text-foreground/60">{t("Example screens to show the idea, not a client project.", "Beispiel-Screens zur Veranschaulichung, kein Kundenprojekt.")}</p>
    </div>
  );
}

function Before({ children }: { children: React.ReactNode }) {
  const t = useT();
  return (
    <div className="r-inner mr-10 border border-foreground/15 bg-card px-5 pb-11 pt-4 sm:mr-20">
      <p className="font-sans text-sm font-semibold text-foreground/60">{t("Before", "Vorher")}</p>
      <div className="mt-2 flex items-center gap-3 font-sans text-base text-foreground/80">{children}</div>
    </div>
  );
}

function After({ children }: { children: React.ReactNode }) {
  const t = useT();
  return (
    <div className="r-card relative -mt-7 ml-4 flex flex-1 flex-col bg-white p-6 text-ink shadow-[0_24px_60px_-20px_rgb(0_0_0/0.45)] inset-ring inset-ring-black/10 sm:ml-10 sm:p-7">
      <p className="font-sans text-sm font-semibold text-[#4b6a00]">{t("After", "Nachher")}</p>
      {children}
    </div>
  );
}

/** Looks like a button in the picture, but is not one. */
const FakeButton = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex h-11 items-center justify-center rounded-full bg-ink px-5 font-sans text-sm font-semibold text-white">{children}</span>
);

function PayDemo() {
  const t = useT();
  const steps = [
    [t("Connect your inbox", "Postfach verbinden"), true],
    [t("Answer your first customer", "Ersten Kunden beantworten"), true],
    [t("Invite a teammate", "Teammitglied einladen"), false],
  ] as const;
  return (
    <>
      <Before>
        <Lock className="size-5 shrink-0" />
        {t("Your trial has expired. Upgrade to continue.", "Ihr Test ist abgelaufen. Bitte upgraden.")}
      </Before>
      <After>
        <p className="mt-2 font-display text-2xl font-bold leading-tight">{t("You answered your first customer", "Ihr erster Kunde ist beantwortet")}</p>
        <ul className="mt-5 space-y-3">
          {steps.map(([label, done]) => (
            <li key={label} className="flex items-center gap-3 font-sans text-base">
              <span className={cn("grid size-6 shrink-0 place-items-center rounded-full", done ? "bg-primary" : "border-2 border-black/25")}>
                {done && <Check className="size-3.5" strokeWidth={3.5} />}
              </span>
              <span className={done ? "text-black/60" : "font-semibold"}>{label}</span>
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">
          <p className="max-w-[210px] font-sans text-sm text-black/70">{t("5 trial days left. Keep your inbox and history.", "Noch 5 Testtage. Postfach und Verlauf behalten.")}</p>
          <FakeButton>{t("Continue with Pro", "Mit Pro weiter")}</FakeButton>
        </div>
      </After>
    </>
  );
}

function UpgradeDemo() {
  const t = useT();
  return (
    <>
      <Before>
        <span className="shrink-0 rounded-full bg-foreground/15 px-2 py-0.5 text-sm font-semibold">{t("New", "Neu")}</span>
        {t("AI replies, hidden in Settings", "KI-Antworten, versteckt in den Einstellungen")}
      </Before>
      <After>
        <p className="mt-2 font-display text-2xl font-bold leading-tight">{t("“Can I change my plan?”", "„Kann ich meinen Tarif ändern?“")}</p>
        <div className="r-inner mt-5 bg-[#f1f8d6] p-4">
          <p className="flex items-center gap-2 font-sans text-sm font-semibold"><Sparkles className="size-4" /> {t("AI wrote a reply for you", "KI-Antwort für Sie")}</p>
          <p className="mt-2 font-sans text-base leading-relaxed text-black/80">
            {t("Hi Anna, yes, you can switch any time. Your data stays exactly as it is.", "Hallo Anna, ja, Sie können jederzeit wechseln. Ihre Daten bleiben erhalten.")}
          </p>
        </div>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">
          <p className="max-w-[210px] font-sans text-sm text-black/70">{t("3 free AI replies left. Unlimited with Pro.", "Noch 3 kostenlose KI-Antworten. Unbegrenzt mit Pro.")}</p>
          <FakeButton>{t("Use this reply", "Antwort nutzen")}</FakeButton>
        </div>
      </After>
    </>
  );
}
