"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/content/site";

const never = () => () => {};
/** False in the server HTML, true once the page runs in a browser. */
const useInBrowser = () => useSyncExternalStore(never, () => true, () => false);

/** The address as text. The page source only has "(at)", so spam bots that read it find no address. */
export function EmailText() {
  return useInBrowser() ? site.email : site.email.replace("@", " (at) ");
}

/** Link that writes to Ali; the address is added in the browser. */
export function EmailLink({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <a href={useInBrowser() ? `mailto:${site.email}` : "/contact"} className={className}>
      {children}
    </a>
  );
}
