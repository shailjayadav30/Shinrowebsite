import type { ReactNode } from "react";

const topics = [
  "Arrays and strings",
  "Stacks and queues",
  "Linked lists",
  "Binary trees",
  "Graph traversal",
];
const finished = 3;

/** The sheet of paper that each step changes a little further. */
function Sheet({ children, className = "h-60" }: { children: ReactNode; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`mx-6 mt-auto rounded-t-xl bg-paper px-5 pt-5 text-foreground shadow-popup ${className}`}
    >
      {children}
    </div>
  );
}

function SyllabusSheet() {
  return (
    <Sheet className="-mb-6 h-66 -rotate-3 overflow-hidden">
      <p className="text-label font-semibold">CS-201 Data Structures</p>
      <p className="mt-2 text-caption text-muted">
        UNIT I: Introduction, arrays and strings, representation in memory,
        address calculation; stacks and queues, array implementation, circular
        queue, applications. UNIT II: Linked lists, singly, doubly and circular,
        insertion, deletion and traversal. UNIT III: Binary trees, properties,
        traversals, search trees, heaps. UNIT IV: Graphs, representation, graph
        traversal, shortest paths, spanning trees.
      </p>
    </Sheet>
  );
}

function RoadmapSheet() {
  return (
    <Sheet>
      <p className="text-label font-semibold">Data Structures</p>
      <ul className="mt-3 space-y-2.5 text-label">
        {topics.map((topic) => (
          <li key={topic} className="flex items-center gap-3">
            <span className="size-1.5 rounded-full bg-primary" />
            {topic}
          </li>
        ))}
      </ul>
    </Sheet>
  );
}

function ProgressSheet() {
  return (
    <Sheet>
      <div className="flex justify-between gap-3 text-label">
        <p className="font-semibold">Data Structures</p>
        <p className="whitespace-nowrap text-muted tabular-nums">
          {finished} of {topics.length}
        </p>
      </div>
      <div className="mt-2.5 h-1.5 rounded-full bg-highlight">
        <div
          className="h-full rounded-full bg-primary"
          style={{ width: `${(finished / topics.length) * 100}%` }}
        />
      </div>
      <ul className="mt-3.5 space-y-2 text-label">
        {topics.map((topic, index) => {
          const done = index < finished;
          return (
            <li key={topic} className={`flex items-center gap-2.5 ${done ? "text-muted" : ""}`}>
              <svg viewBox="0 0 16 16" className="size-4 shrink-0" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <rect
                  x="1"
                  y="1"
                  width="14"
                  height="14"
                  rx="4"
                  strokeWidth="1.5"
                  className={done ? "fill-primary stroke-primary" : "stroke-muted"}
                />
                {done && <path d="M4.5 8.25 7 10.75l4.5-5" strokeWidth="1.75" className="stroke-on-primary" />}
              </svg>
              {topic}
            </li>
          );
        })}
      </ul>
    </Sheet>
  );
}

const steps = [
  {
    title: "Upload",
    text: "Start with the syllabus PDF from your course.",
    panel: "bg-highlight/50",
    sheet: <SyllabusSheet />,
  },
  {
    title: "Get your roadmap",
    text: "Every topic comes out as a clear point.",
    panel: "bg-highlight",
    sheet: <RoadmapSheet />,
  },
  {
    title: "Track progress",
    text: "Tick topics off and see what is left.",
    panel: "bg-feature text-on-feature",
    sheet: <ProgressSheet />,
  },
];

export default function Steps() {
  return (
    <ol aria-label="How it works" className="grid gap-4 md:grid-cols-3">
      {steps.map(({ title, text, panel, sheet }) => (
        <li
          key={title}
          className={`flex flex-col gap-7 overflow-hidden rounded-3xl pt-7 ${panel}`}
        >
          <div className="px-6">
            <h2 className="font-display text-subheading font-semibold">{title}</h2>
            <p className="mt-1 text-body">{text}</p>
          </div>
          {sheet}
        </li>
      ))}
    </ol>
  );
}
