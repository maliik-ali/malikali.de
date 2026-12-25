import { Crown, DoorOpen } from "lucide-react";
import { At, Person, Pill, Stage } from "@/components/products/redesign/problems";

/** Users go in, stop at the same point and leave. Nobody knows why. */
export function LeaveFlow({ gone, paid }: { gone: string; paid: string }) {
  const rows = [42, 110, 178];
  return (
    <Stage lines={[...rows.map((y, i) => ({ d: `M44 ${y}C104 ${y} 124 110 200 110`, delay: i * 0.7 })), { d: "M200 110V178", delay: 1.4 }, { d: "M200 110H340", blocked: true }]}>
      {rows.map((y) => <At key={y} x={44} y={y}><Person /></At>)}
      <At x={200} y={110}><span className="grid size-12 place-items-center rounded-full bg-primary font-display text-2xl font-semibold text-ink shadow-[0_0_44px_rgb(201_243_29/0.35)] lg:size-16 lg:text-3xl">?</span></At>
      <At x={200} y={184}><Pill icon={DoorOpen}>{gone}</Pill></At>
      <At x={380} y={110} end><Pill icon={Crown} off>{paid}</Pill></At>
    </Stage>
  );
}
