import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Image hosted on the Framer CDN (same files the Framer site uses). */
export const framer = (file: string) => `https://framerusercontent.com/images/${file}`;
