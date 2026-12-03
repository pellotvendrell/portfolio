import Link from "next/link";
import { links, profile } from "@/lib/site";

const nav = [
  { href: "/#work", label: "Work" },
  { href: "/#practice", label: "Practice" },
  { href: "/#experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
];

export function Frame({
  home = false,
  children,
}: {
  home?: boolean;
  children: React.ReactNode;
}) {
  const name = "Saul Pellot Vendrell";

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[minmax(280px,340px)_1fr]">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-paper focus:px-3 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <aside className="paper-panel text-ink lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:flex-col lg:overflow-y-auto">
        <div className="flex flex-1 flex-col px-6 py-8 sm:px-8 lg:px-10 lg:py-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/60">
            {profile.role}
          </p>
          {home ? (
            <h1 className="mt-4 max-w-[8ch] font-serif text-5xl leading-[0.9] tracking-[-0.035em]">
              {name}
            </h1>
          ) : (
            <Link
              href="/"
              className="mt-4 block max-w-[8ch] font-serif text-5xl leading-[0.9] tracking-[-0.035em] underline-offset-4 hover:underline"
            >
              {name}
            </Link>
          )}
          <p className="mt-5 text-sm text-ink/70">{profile.location}</p>
          <p className="mt-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em]">
            <span className="size-1.5 bg-signal" aria-hidden />
            {profile.availability}
          </p>
          <nav className="mt-8" aria-label="Sections">
            <ul className="space-y-2">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-lg tracking-tight underline-offset-4 hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="mt-auto grid grid-cols-2 gap-x-3 gap-y-2 pt-8 font-mono text-[11px] uppercase tracking-[0.14em]">
            {links.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="underline-offset-4 hover:underline"
                  {...(item.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {item.label}
                  {item.external ? (
                    <span className="sr-only"> (opens in a new tab)</span>
                  ) : null}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </aside>
      <main id="content" className="field min-w-0">
        {children}
      </main>
    </div>
  );
}
