import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

/** Round list icon for light cards: soft green tick or soft red cross. `solid`: dark tick for lime boxes. */
export function Mark({ good, solid }: { good?: boolean; solid?: boolean }) {
  const Icon = good || solid ? Check : X;
  return (
    <span aria-hidden className={cn("grid size-[26px] shrink-0 place-items-center rounded-full", solid ? "bg-ink text-primary" : good ? "bg-[#dcf3de] text-[#2f8549]" : "bg-[#f8e3e4] text-[#b4525c]")}>
      <Icon className="size-3.5" strokeWidth={3} />
    </span>
  );
}
