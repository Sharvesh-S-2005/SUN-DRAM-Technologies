import { EmailLink } from "@/components/ui/EmailLink";
import Link from "next/link";
import { FLINT_APP_URL, FLINT_LINKS, INDUSTRY_LINKS } from "@/lib/nav";

const GROUPS = [
  { title: "Product", links: [{ label: "FLINT", href: "/flint" }, ...FLINT_LINKS.slice(1), { label: "Try FLINT", href: FLINT_APP_URL }] },
  { title: "Industries", links: INDUSTRY_LINKS },
  {
    title: "Company",
    links: [
      { label: "About SUN-DRAM", href: "/about" },
      { label: "FLINT in brief", href: "/answers" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative px-6 py-12 text-sm text-zinc-500 sm:px-10 lg:px-16">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(220,188,115,0.85),transparent)]" />
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-white">SUN-DRAM Technologies</p>
          <p className="mt-4 max-w-sm text-zinc-400">
            Creators of FLINT and FLINT AI DB. Software for operational reporting, allocation and scheduling.
          </p>
        </div>

        {GROUPS.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <p className="text-white">{group.title}</p>
            <ul className="mt-4 flex flex-col gap-3">
              {group.links.map((link) => (
                <li key={link.href}>
                  {link.href.startsWith("/") ? (
                    <Link href={link.href} className="transition hover:text-white">
                      {link.label}
                    </Link>
                  ) : (
                    <a href={link.href} className="transition hover:text-white">
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
              {group.title === "Company" && (
                <li>
                  <EmailLink className="transition hover:text-white" />
                </li>
              )}
            </ul>
          </nav>
        ))}
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-xs text-zinc-500">
        © 2026 SUN-DRAM Technologies. All rights reserved.
      </div>
    </footer>
  );
}
