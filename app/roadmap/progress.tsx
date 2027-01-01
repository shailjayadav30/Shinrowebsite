import type { Roadmap } from "../api";

/** The green panel: how much of the course is done and what comes next. */
export default function Progress({ roadmap, done }: { roadmap: Roadmap; done: string[] }) {
  const topics = roadmap.units.flatMap((unit) => unit.topics);
  const finished = topics.filter((topic) => done.includes(topic.id)).length;
  const next = topics.find((topic) => !done.includes(topic.id));

  return (
    <section aria-label="Progress" className="rounded-3xl bg-feature p-7 text-on-feature">
      <h1 className="font-display text-heading font-bold tracking-tight break-words">
        {roadmap.name}
      </h1>

      <p className="mt-10 font-display text-hero font-bold tabular-nums">
        {finished}{" "}
        <span className="font-sans text-body font-normal tracking-normal">
          of {topics.length} topics done
        </span>
      </p>

      {/* One bar per unit, as wide as its share of the topics */}
      <div aria-hidden="true" className="mt-5 flex gap-1.5">
        {roadmap.units
          .filter((unit) => unit.topics.length > 0)
          .map((unit) => (
            <div
              key={unit.id}
              className="h-2 overflow-hidden rounded-full bg-on-feature/25"
              style={{ flex: unit.topics.length }}
            >
              <div
                className="h-full rounded-full bg-on-feature transition-[width] motion-reduce:transition-none"
                style={{
                  width: `${(unit.topics.filter((topic) => done.includes(topic.id)).length / unit.topics.length) * 100}%`,
                }}
              />
            </div>
          ))}
      </div>

      {topics.length > 0 && (
        <p className="mt-6 text-body break-words">
          {next ? (
            <>
              Next: <span className="font-semibold">{next.name}</span>
            </>
          ) : (
            "You finished every topic."
          )}
        </p>
      )}
    </section>
  );
}
