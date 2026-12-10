import Image from "next/image";
import Link from "next/link";
import {
  experience,
  links,
  practice,
  principles,
  profile,
  stack,
  studies,
  type Study,
} from "@/lib/site";

function Label({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-quiet">
      <span className="text-signal">{index}</span>
      <span className="px-2 text-bone/30" aria-hidden>
        /
      </span>
      {children}
    </p>
  );
}

function WorkCard({ study }: { study: Study }) {
  return (
    <Link
      href={`/work/${study.slug}`}
      className="group flex flex-col border border-bone/15 bg-moss/40"
    >
      <span className="relative block aspect-[16/10] overflow-hidden border-b border-bone/15">
        <Image
          src={study.image}
          alt={study.imageAlt}
          fill
          sizes="(min-width: 1024px) 36vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </span>
      <span className="flex flex-1 flex-col p-5 sm:p-6">
        <span className="font-mono text-[11px] tracking-[0.14em] text-signal">
          {study.index}
        </span>
        <span className="mt-3 block font-serif text-3xl tracking-[-0.03em] text-bone group-hover:text-white">
          {study.title}
        </span>
        <span className="mt-3 block text-sm leading-6 text-quiet">{study.summary}</span>
        <span className="mt-4 flex flex-wrap gap-2">
          {study.tags.map((tag) => (
            <span
              key={tag}
              className="border border-bone/15 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-quiet"
            >
              {tag}
            </span>
          ))}
        </span>
        <span className="mt-4 block font-mono text-[11px] uppercase tracking-[0.14em] text-bone/70">
          {study.org}
        </span>
        <span className="mt-auto pt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-bone/50 group-hover:text-signal">
          Read →
        </span>
      </span>
    </Link>
  );
}

export function Home() {
  return (
    <div className="px-6 py-12 sm:px-10 lg:px-16 lg:py-14">
      <header className="max-w-3xl">
        <Label index="00">New Haven · Full-stack, e-commerce, custom platforms</Label>
        <p className="mt-6 font-serif text-[1.85rem] leading-[1.12] tracking-[-0.03em] text-bone sm:text-4xl sm:leading-[1.08] lg:text-[3.15rem]">
          {profile.summary}
        </p>
        <ul className="mt-8 max-w-xl space-y-2 text-sm text-quiet sm:text-base">
          {principles.map((item) => (
            <li key={item.index} className="grid grid-cols-[2.5rem_1fr] gap-2">
              <span className="font-mono text-[11px] tracking-[0.14em] text-signal">
                {item.index}
              </span>
              <span>{item.text}</span>
            </li>
          ))}
        </ul>
      </header>

      <section id="work" className="scroll-mt-10 mt-20">
        <Label index="01">Selected work</Label>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {studies.map((study) => (
            <WorkCard key={study.slug} study={study} />
          ))}
        </div>
        <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-quiet">
          <a
            href={links.find((item) => item.label === "GitHub")?.href}
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-4 hover:text-bone hover:underline"
          >
            More repositories on GitHub
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      </section>

      <section id="practice" className="scroll-mt-10 mt-20">
        <Label index="02">Practice</Label>
        <h2 className="mt-4 max-w-xl font-serif text-3xl tracking-[-0.03em] sm:text-4xl">
          {profile.hiring}
        </h2>
        <ul className="mt-8 grid gap-px bg-bone/15 sm:grid-cols-2">
          {practice.map((item) => (
            <li key={item.title} className="bg-moss p-6 sm:p-7">
              <h3 className="font-serif text-2xl tracking-tight">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-quiet">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="experience" className="scroll-mt-10 mt-20">
        <Label index="03">Experience</Label>
        <ol className="mt-8 border-l border-bone/15">
          {experience.map((item) => (
            <li key={`${item.org}-${item.period}`} className="relative pb-10 pl-6 last:pb-0">
              <span
                className="absolute -left-[4.5px] top-1.5 size-2 bg-signal"
                aria-hidden
              />
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">
                {item.period}
              </p>
              <h3 className="mt-2 font-serif text-2xl tracking-tight">
                {item.href ? (
                  <Link href={item.href} className="underline-offset-4 hover:underline">
                    {item.role}, {item.org}
                  </Link>
                ) : (
                  <>
                    {item.role}, {item.org}
                  </>
                )}
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-6 text-quiet">{item.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-20" aria-labelledby="stack-heading">
        <Label index="04">Stack</Label>
        <h2 id="stack-heading" className="sr-only">
          Stack
        </h2>
        <dl className="mt-6 divide-y divide-bone/15 border-y border-bone/15">
          {stack.map((group) => (
            <div
              key={group.label}
              className="grid gap-2 py-4 sm:grid-cols-[8rem_1fr] sm:items-baseline"
            >
              <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-quiet">
                {group.label}
              </dt>
              <dd className="text-sm leading-6 text-bone">{group.items.join("  ·  ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="contact" className="scroll-mt-10 mt-20 border-t border-bone/15 pt-12">
        <Label index="05">Contact</Label>
        <h2 className="mt-4 max-w-xl font-serif text-4xl tracking-[-0.03em] sm:text-5xl">
          If the role needs an owner, write me.
        </h2>
        <p className="mt-5 max-w-lg text-base leading-7 text-quiet">
          I read every note. Tell me what is breaking, what you are trying to ship, and
          how you will know it worked.
        </p>
        <a
          href={`mailto:${profile.email}?subject=Senior%20engineering%20role`}
          className="mt-8 inline-block font-serif text-2xl tracking-tight text-bone underline decoration-signal decoration-2 underline-offset-[6px] hover:text-white sm:text-3xl"
        >
          {profile.email}
        </a>
        <p className="mt-16 font-mono text-[11px] uppercase tracking-[0.16em] text-quiet">
          Saul Pellot Vendrell · 2026 · Next.js, React, Tailwind
        </p>
      </section>
    </div>
  );
}
