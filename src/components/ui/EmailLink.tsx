"use client";

import { useSyncExternalStore, type ReactNode } from "react";

const NAME = "founder";
const HOST = "sundram.tech";
const nothing = () => () => {};

/** The address, put together in the visitor's browser; empty in the page as it is sent. */
function useAddress() {
  return useSyncExternalStore(nothing, () => `${NAME}@${HOST}`, () => "");
}

/** The address as text, for use inside an EmailLink that has its own layout. */
export function EmailAddress({ className = "" }: { className?: string }) {
  const address = useAddress();
  return <span className={className}>{address || "Write to us"}</span>;
}

/**
 * A link to the company's email address. The address is not written into the page as sent, so programs that harvest
 * addresses from web pages for spam do not find it; a person sees and can click it as usual. Until the browser has
 * put it together (and for anyone without scripts) the link leads to the contact page.
 */
export function EmailLink({ className = "", children }: { className?: string; children?: ReactNode }) {
  const address = useAddress();
  return (
    <a href={address ? `mailto:${address}` : "/contact"} className={className}>
      {children ?? (address || "Write to us")}
    </a>
  );
}
