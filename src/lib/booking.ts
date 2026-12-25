"use client";

import { useSyncExternalStore } from "react";

/** What the visitor chose in the offer. "Book now" hands it to the form at the end of the same page (`service`). */
export type Booking = { service: string; results: string[]; total: string; days: number };

let booking: Booking | null = null;
const listeners = new Set<() => void>();

export function setBooking(next: Booking | null) {
  booking = next;
  listeners.forEach((l) => l());
}

/** The open booking of this service, so a choice made on one service page never shows up on another. */
export function useBooking(service: string) {
  const current = useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => booking,
    () => null
  );
  return current?.service === service ? current : null;
}
