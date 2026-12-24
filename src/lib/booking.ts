"use client";

import { useSyncExternalStore } from "react";

/** What the visitor chose in the calculator. "Book now" hands it to the form at the end of the page. */
export type Booking = { results: string[]; total: string; days: number };

let booking: Booking | null = null;
const listeners = new Set<() => void>();

export function setBooking(next: Booking | null) {
  booking = next;
  listeners.forEach((l) => l());
}

export const useBooking = () =>
  useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => booking,
    () => null
  );
