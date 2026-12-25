/** Shared parts of the site's forms (/redesign and /contact), readable in both themes. */

export const labelClass = "font-display text-base font-semibold";
export const fieldClass = "mt-2 w-full rounded-[14px] bg-background px-4 font-sans text-base placeholder:text-foreground/60 focus:outline-2 focus:outline-foreground";

export function Choice({ name, legend, options }: { name: string; legend: string; options: string[] }) {
  return (
    <fieldset>
      <legend className={labelClass}>{legend}</legend>
      <div className={`mt-2.5 grid gap-1.5 rounded-[18px] bg-background p-1.5 ${options.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
        {options.map((o, i) => (
          <label key={o} className="relative cursor-pointer">
            <input type="radio" name={name} value={o} defaultChecked={i === 0} className="peer sr-only" />
            <span className="flex h-full min-h-12 items-center justify-center rounded-[14px] px-3 py-2 text-balance text-center font-sans text-foreground/70 transition-colors peer-checked:bg-foreground peer-checked:text-background peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-foreground">{o}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Trap for bots: people never see or reach this field. /api/lead drops every message that fills it. */
export function BotTrap() {
  return (
    <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
      <label>Company <input name="company" tabIndex={-1} autoComplete="off" /></label>
    </div>
  );
}
