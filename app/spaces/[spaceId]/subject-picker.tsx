"use client";

import { useState } from "react";
import type { Subject } from "../../api";
import { count } from "../../count";
import TopicCheckbox from "../../roadmap/topic-checkbox";

const MAX_AT_ONCE = 10; // the back end refuses more

type Props = {
  fileName: string;
  /** The subjects that have no roadmap yet */
  subjects: Subject[];
  startOpen: boolean;
  disabled: boolean;
  onCreate: (subjectIndexes: number[]) => void;
};

/** The subjects found in one PDF, to choose which ones become roadmaps. */
export default function SubjectPicker({ fileName, subjects, startOpen, disabled, onCreate }: Props) {
  const [picked, setPicked] = useState<number[]>([]);
  // Subjects leave the list once their roadmap is made
  const chosen = picked.filter((index) => subjects.some((subject) => subject.index === index));
  const full = chosen.length >= MAX_AT_ONCE;
  const groups = [...new Set(subjects.map((subject) => subject.group))];

  return (
    <details open={startOpen} className="rounded-3xl bg-surface p-6 shadow-card">
      <summary className="cursor-pointer rounded-sm break-words focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
        <span className="text-body font-semibold">{fileName}</span>{" "}
        <span className="text-label text-muted">
          {count(subjects.length, "subject")} without a roadmap
        </span>
      </summary>

      {groups.map((group) => (
        <fieldset key={group ?? ""} className="mt-5">
          <legend className={group ? "text-label font-semibold" : "sr-only"}>
            {group ?? "Subjects"}
          </legend>
          {subjects
            .filter((subject) => subject.group === group)
            .map(({ index, name }) => {
              const checked = chosen.includes(index);
              return (
                <div key={index} className="border-b border-border">
                  <TopicCheckbox
                    picking
                    topic={name}
                    checked={checked}
                    disabled={disabled || (full && !checked)}
                    onChange={() =>
                      setPicked(checked ? chosen.filter((other) => other !== index) : [...chosen, index])
                    }
                  />
                </div>
              );
            })}
        </fieldset>
      ))}

      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
        <button
          type="button"
          disabled={disabled || chosen.length === 0}
          onClick={() => onCreate(chosen)}
          className="cursor-pointer rounded-full bg-primary px-6 py-3 text-body font-medium text-on-primary shadow-subtle hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-default disabled:opacity-60"
        >
          {chosen.length === 0 ? "Create roadmaps" : `Create ${count(chosen.length, "roadmap")}`}
        </button>
        {full && (
          <p className="text-label text-muted">You can create {MAX_AT_ONCE} at a time.</p>
        )}
      </div>
    </details>
  );
}
