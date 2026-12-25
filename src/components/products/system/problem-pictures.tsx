import { RotateCw, Rocket } from "lucide-react";
import { At, Cross, Pill, Product, Stage } from "@/components/products/redesign/problems";

/** The same button and field, built by different people at different times. */
export function DriftPicture({ save, long }: { save: string; long: string }) {
  return (
    <Stage lines={[]}>
      <div className="absolute inset-0 grid grid-cols-3 place-items-center gap-2 px-[5%] py-[8%] font-sans text-xs text-ink lg:text-sm">
        <span className="rounded-full bg-ink px-4 py-2 font-semibold text-white lg:px-6 lg:py-3">{save}</span>
        <span className="rounded-[3px] bg-[#3f6fd8] px-3 py-1.5 font-bold uppercase tracking-wider text-white lg:px-5 lg:py-2">{save}</span>
        <span className="whitespace-nowrap rounded-[10px] border-2 border-[#b4525c] px-2 py-1.5 font-medium text-[#9c3f4a] lg:px-5 lg:py-2.5">{long}</span>
        <span className="w-full rounded-full bg-white px-3 py-2 text-ink/60 inset-ring inset-ring-ink/20">Email</span>
        <span className="w-full border-b-2 border-ink/40 px-1 py-1.5 font-serif text-ink/70">E-mail*</span>
        <span className="w-full rounded-[6px] bg-ink/10 px-2.5 py-2.5 font-semibold text-ink/70">EMAIL</span>
      </div>
    </Stage>
  );
}

/** Every feature builds its own parts again, so the release waits. */
export function RepeatFlow({ button, form, table, feature, release }: { button: string; form: string; table: string; feature: string; release: string }) {
  const rows = [42, 110, 178];
  return (
    <Stage lines={[...rows.map((y, i) => ({ d: `M52 ${y}C116 ${y} 116 110 180 110`, delay: i * 0.7 })), { d: "M180 110H340", blocked: true }]}>
      <At x={52} y={rows[0]}><Pill icon={RotateCw}>{button}</Pill></At>
      <At x={52} y={rows[1]}><Pill icon={RotateCw}>{form}</Pill></At>
      <At x={52} y={rows[2]}><Pill icon={RotateCw}>{table}</Pill></At>
      <At x={180} y={110}><Product>{feature}</Product></At>
      <At x={264} y={110}><Cross /></At>
      <At x={384} y={110} end><Pill icon={Rocket} off>{release}</Pill></At>
    </Stage>
  );
}
