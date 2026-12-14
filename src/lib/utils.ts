import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Site images and video, copied from Framer into the public Supabase Storage bucket "site". */
export const ASSETS = "https://ciqudcfzwxfviystcwqj.supabase.co/storage/v1/object/public/site";
/** Image by its original Framer file name (kept so names match the Framer project). */
export const framer = (file: string) => `${ASSETS}/images/${file}`;
