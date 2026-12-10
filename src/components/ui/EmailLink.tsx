"use client";

import { useSyncExternalStore } from "react";

const NAME = "founder";
const HOST = "sundram.tech";
const nothing = () => () => {};

/**
 * The company's email address, put together in the visitor's browser. It is not written into the page as sent, so
 * programs that harvest addresses from web pages for spam do not find it; a person sees and can click it as usual.
 * Until the browser has put it together (and for anyone without scripts) the link leads to the contact page.
 */
export function EmailLink({ className = "", children }: { className?: string; children?: (address: string) => React.ReactNode }) {
  const address = useSyncExternalStore(nothing, () => `${NAME}@${HOST}`, () => "");
  const shown = address || "Write to us";
  return (
    <a href={address ? `mailto:${address}` : "/contact"} className={className}>
      {children ? children(shown) : shown}
    </a>
  );
}
