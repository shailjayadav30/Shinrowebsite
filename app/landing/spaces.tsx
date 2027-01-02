import Tick from "./tick";

const subjects = [
  { name: "Operating Systems", picked: true },
  { name: "Computer Networks", picked: true },
  { name: "Database Systems", picked: true },
  { name: "Environmental Studies", picked: false },
];

const spaces = [
  { name: "Semester 3", roadmaps: "3 roadmaps" },
  { name: "Semester 4", roadmaps: "5 roadmaps" },
  { name: "GATE", roadmaps: "1 roadmap" },
];

const panel = "flex flex-col justify-between gap-10 rounded-3xl p-7 sm:p-10";

/** What happens with a PDF that holds more than one subject. */
export default function Spaces() {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.25fr_1fr]">
      <section aria-labelledby="subjects" className={`${panel} bg-highlight`}>
        <div>
          <h2 id="subjects" className="font-display text-heading font-bold tracking-tight text-balance">
            One PDF for the whole semester is fine
          </h2>
          <p className="mt-3 max-w-md text-body text-pretty">
            Shinro lists every subject it finds. Pick the ones you need, and each becomes its own
            roadmap.
          </p>
        </div>
        <ul aria-hidden="true" className="rounded-2xl bg-paper px-5 py-2 shadow-popup">
          {subjects.map(({ name, picked }) => (
            <li
              key={name}
              className="flex items-center gap-3 border-b border-border py-3.5 text-body last:border-b-0"
            >
              <Tick done={picked} />
              {name}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="spaces" className={`${panel} bg-highlight/50`}>
        <div>
          <h2 id="spaces" className="font-display text-heading font-bold tracking-tight text-balance">
            A space for every exam
          </h2>
          <p className="mt-3 max-w-md text-body text-pretty">
            Keep this semester apart from the next one, and see how many roadmaps each space holds.
          </p>
        </div>
        <ul aria-hidden="true" className="space-y-3">
          {spaces.map(({ name, roadmaps }) => (
            <li
              key={name}
              className="flex items-baseline justify-between gap-4 rounded-2xl bg-paper px-5 py-4 shadow-card"
            >
              <span className="font-display text-subheading font-semibold">{name}</span>
              <span className="text-label whitespace-nowrap text-muted">{roadmaps}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
