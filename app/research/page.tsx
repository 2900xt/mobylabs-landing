import type { Metadata } from "next";
import { conferences, papers, patents, projects, recognition, type Entry } from "./data";

export const metadata: Metadata = {
  title: "Research | Moby Labs",
  description:
    "Papers, patents, projects, conferences and recognition from Moby Labs.",
};

const row =
  "flex flex-col gap-x-8 gap-y-1 py-4 sm:flex-row sm:items-baseline sm:justify-between";

function Row({ entry }: { entry: Entry }) {
  return (
    <>
      <span className="max-w-[68ch]">
        <span className="text-sm text-foreground transition-colors group-hover:text-accent">
          {entry.title}
        </span>
        {entry.note && (
          <span className="mt-1 block text-muted">{entry.note}</span>
        )}
      </span>
      <span className="shrink-0 text-xs text-muted">{entry.meta}</span>
    </>
  );
}

function Section({
  title,
  entries,
}: {
  title: string;
  entries: Entry[];
}) {
  return (
    <section className="mt-14 grid gap-x-10 gap-y-4 md:grid-cols-[14rem_1fr]">
      <h2 className="display text-xl leading-tight">{title}</h2>
      <ul className="border-t border-rule">
        {entries.map((entry) => (
          <li key={entry.title} className="border-b border-rule">
            {entry.href ? (
              <a
                href={entry.href}
                target="_blank"
                rel="noreferrer"
                className={`group ${row}`}
              >
                <Row entry={entry} />
              </a>
            ) : (
              <div className={row}>
                <Row entry={entry} />
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Research() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 pb-20 pt-12 sm:pt-16">
      <h1 className="display text-5xl leading-none sm:text-7xl">Research</h1>
      <Section title="Papers" entries={papers} />
      <Section title="Patents" entries={patents} />
      <Section title="Projects" entries={projects} />
      <Section title="Conferences" entries={conferences} />
      <Section title="Recognition" entries={recognition} />
    </main>
  );
}
