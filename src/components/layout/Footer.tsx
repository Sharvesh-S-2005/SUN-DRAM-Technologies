import Link from "next/link";
import { NAV_LINKS } from "@/lib/nav";

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-12 text-sm text-zinc-500 sm:px-10 lg:px-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-white">SUN-DRAM Technologies</p>
          <p className="mt-4 max-w-sm text-zinc-400">
            Creators of FLINT, software for reporting and planning with your organisation&apos;s data.
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-3 sm:justify-end" aria-label="Footer">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-white">
              {link.label}
            </Link>
          ))}
          <a href="mailto:founder@sundram.tech" className="transition hover:text-white">
            founder@sundram.tech
          </a>
        </nav>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-xs text-zinc-500">
        © 2026 SUN-DRAM Technologies. All rights reserved.
      </div>
    </footer>
  );
}
