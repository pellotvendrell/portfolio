import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Flow } from "@/components/flow";
import { Frame } from "@/components/frame";
import { getStudy, studies } from "@/lib/site";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return studies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = getStudy(slug);
  if (!study) {
    return { title: "Work" };
  }
  return {
    title: `${study.title} · Saul Pellot Vendrell`,
    description: study.summary,
  };
}

export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const study = getStudy(slug);
  if (!study) {
    notFound();
  }

  const index = studies.findIndex((item) => item.slug === study.slug);
  const next = studies[(index + 1) % studies.length];

  return (
    <Frame>
      <article className="px-6 py-12 sm:px-10 lg:px-16 lg:py-14">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-quiet">
          <Link href="/#work" className="underline-offset-4 hover:text-bone hover:underline">
            All work
          </Link>
          <span className="px-2 text-bone/30" aria-hidden>
            /
          </span>
          <span className="text-signal">{study.index}</span>
        </p>
        <h1 className="mt-6 max-w-3xl font-serif text-4xl leading-[0.95] tracking-[-0.035em] sm:text-5xl lg:text-6xl">
          {study.title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-quiet">{study.lede}</p>

        <div className="relative mt-8 aspect-[16/9] overflow-hidden border border-bone/15">
          <Image
            src={study.image}
            alt={study.imageAlt}
            fill
            priority
            sizes="(min-width: 1024px) 70vw, 100vw"
            className="object-cover"
          />
        </div>

        {study.liveShots?.length ? (
          <div className="mt-8">
            <div className="flex items-baseline justify-between gap-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-quiet">
                On the live site
              </p>
              {study.links?.[0] ? (
                <a
                  href={study.links[0].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[11px] uppercase tracking-[0.16em] text-bone underline-offset-4 hover:underline"
                >
                  {study.links[0].label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : null}
            </div>
            <ul
              className={`mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 lg:grid lg:overflow-visible ${
                study.liveShots.length > 2 ? "lg:grid-cols-3" : "lg:grid-cols-2"
              }`}
            >
              {study.liveShots.map((shot) => (
                <li
                  key={shot.src}
                  className="relative aspect-[16/10] w-[min(78vw,22rem)] shrink-0 snap-start overflow-hidden border border-bone/15 lg:w-auto"
                >
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    sizes="(min-width: 1024px) 24vw, 78vw"
                    className="object-cover object-top"
                  />
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <dl className="mt-10 grid gap-6 border-y border-bone/15 py-6 sm:grid-cols-3">
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-quiet">
              Role
            </dt>
            <dd className="mt-2 text-bone">{study.role}</dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-quiet">
              When
            </dt>
            <dd className="mt-2 text-bone">{study.period}</dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-quiet">
              Where
            </dt>
            <dd className="mt-2 text-bone">{study.org}</dd>
          </div>
        </dl>

        <div className="mt-8">
          <Flow steps={study.flow} />
        </div>

        <ul className="mt-6 flex flex-wrap gap-2">
          {study.tags.map((tag) => (
            <li
              key={tag}
              className="border border-bone/15 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-quiet"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-14 max-w-2xl space-y-12">
          {study.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-serif text-3xl tracking-[-0.03em]">{section.heading}</h2>
              <div className="mt-4 space-y-4 text-base leading-7 text-quiet">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        {study.links?.length ? (
          <ul className="mt-12 flex flex-wrap gap-4 font-mono text-[11px] uppercase tracking-[0.16em]">
            {study.links.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-bone underline-offset-4 hover:underline"
                >
                  {item.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-16 border-t border-bone/15 pt-8">
          <Link
            href={`/work/${next.slug}`}
            className="group inline-flex flex-col gap-2"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-quiet">
              Next
            </span>
            <span className="font-serif text-3xl tracking-tight group-hover:text-white">
              {next.title} →
            </span>
          </Link>
        </div>
      </article>
    </Frame>
  );
}
