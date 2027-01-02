import Tick from "./tick";

const units = [
  {
    name: "Arrays, stacks and queues",
    topics: [
      { name: "Arrays and strings", parts: ["Representation in memory", "Address calculation"], done: true },
      { name: "Stacks and queues", parts: ["Array implementation", "Circular queue"], done: true },
    ],
  },
  {
    name: "Linked lists",
    topics: [
      { name: "Singly linked lists", parts: ["Insertion", "Deletion", "Traversal"], done: true },
      { name: "Doubly and circular lists", parts: [], done: false },
    ],
  },
  {
    name: "Binary trees",
    topics: [
      { name: "Properties and traversals", parts: [], done: false },
      { name: "Search trees and heaps", parts: [], done: false },
    ],
  },
];

/** A roadmap drawn like the route in the logo: one stop per unit. */
export default function Example() {
  return (
    <section
      aria-labelledby="example"
      className="grid gap-x-16 gap-y-10 py-20 sm:py-28 lg:grid-cols-[1fr_1.15fr]"
    >
      <div className="self-start lg:sticky lg:top-28">
        <h2 id="example" className="font-display text-display font-bold tracking-tight text-balance">
          Know what to study next
        </h2>
        <p className="mt-4 max-w-md text-subheading text-pretty text-muted">
          A syllabus is one dense paragraph. Shinro splits it into units, topics and the parts
          of each topic, in the order your course lists them.
        </p>
      </div>

      <figure>
        <figcaption className="mb-6 text-label text-muted">
          Example: a Data Structures roadmap, halfway through
        </figcaption>
        <ol>
          {units.map(({ name, topics }, index) => {
            const done = topics.every((topic) => topic.done);
            const last = index === units.length - 1;
            return (
              <li key={name} className={`relative pl-12 ${last ? "" : "pb-10"}`}>
                {!last && (
                  <span
                    aria-hidden="true"
                    className={`absolute top-4 -bottom-4 left-[0.6875rem] w-0.5 ${done ? "bg-primary" : "bg-border"}`}
                  />
                )}
                <span
                  aria-hidden="true"
                  className={`absolute top-1.5 left-0 size-6 rounded-full border-3 border-primary ${done ? "bg-primary" : "bg-background"}`}
                />
                <h3 className="font-display text-heading font-bold tracking-tight">{name}</h3>
                <ul className="mt-3 space-y-3">
                  {topics.map((topic) => (
                    <li key={topic.name} className="flex gap-3 text-body">
                      <span className="mt-1">
                        <Tick done={topic.done} />
                      </span>
                      <span>
                        {topic.name}
                        {topic.done && <span className="sr-only"> (done)</span>}
                        {topic.parts.length > 0 && (
                          <span className="block text-label text-muted">
                            {topic.parts.join(", ")}
                          </span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>
      </figure>
    </section>
  );
}
