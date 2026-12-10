"use client";

import { FlintLogo } from "@/components/ui/FlintLogo";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { NAV_LINKS, FLINT_APP_URL } from "@/lib/nav";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
  pathname: string;
};

export function MobileMenu({ open, onClose, pathname }: MobileMenuProps) {
  useEffect(() => {
    onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-30 flex flex-col bg-black/95 backdrop-blur-xl md:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="h-18 shrink-0" aria-hidden="true" />
          <nav className="flex flex-1 flex-col gap-6 overflow-y-auto px-8 pb-10 pt-6" aria-label="Primary">
            {NAV_LINKS.map((link, index) => {
              const isActive = pathname === link.href;
              return (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                >
                  <Link
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`text-2xl font-semibold tracking-[-0.02em] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 rounded ${
                      isActive ? "text-cyan-300" : "text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                  {link.children && (
                    <ul className="mt-3 flex flex-col gap-3 border-l border-white/10 pl-4">
                      {link.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            aria-current={pathname === child.href ? "page" : undefined}
                            className={`text-base transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 rounded ${
                              pathname === child.href ? "text-cyan-300" : "text-zinc-300"
                            }`}
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              );
            })}
            <div className="mt-2 flex flex-wrap gap-3">
              <Button href="/contact" variant="primary">
                Request a demo
              </Button>
              <Button href={FLINT_APP_URL} variant="secondary">
                <span className="inline-flex items-center gap-2">
                  <FlintLogo size={22} />
                  Try FLINT
                </span>
              </Button>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
