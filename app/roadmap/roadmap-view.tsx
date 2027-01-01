"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { errorText, getRoadmap, type Roadmap } from "../api";
import CreateLink from "../create-link";
import Progress from "./progress";
import { toggleTopic, useTicks } from "./store";
import TopicCheckbox from "./topic-checkbox";

/** "UNIT II: Trees" -> "Trees", since the page numbers the units itself. */
function withoutNumber(name: string) {
  return name.replace(/^(unit|module|chapter)\s*-?\s*[\divxlc]+\s*[:.\u2013-]\s*(?=\S)/i, "");
}

export default function RoadmapView({ roadmapId }: { roadmapId: string }) {
  const [roadmap, setRoadmap] = useState<Roadmap>();
  const [error, setError] = useState("");
  const done = useTicks()[roadmapId] ?? [];

  useEffect(() => {
    let left = false;
    getRoadmap(roadmapId).then(
      (found) => !left && setRoadmap(found),
      (failure) => !left && setError(errorText(failure)),
    );
    return () => {
      left = true;
    };
  }, [roadmapId]);

  if (error) {
    return (
      <>
        <p role="alert" className="mb-7 text-subheading text-muted">
          {error}
        </p>
        <CreateLink />
      </>
    );
  }

  if (!roadmap) {
    return (
      <p role="status" className="text-subheading text-muted">
        Loading your roadmap…
      </p>
    );
  }

  return (
    <div className="grid items-start gap-x-14 gap-y-10 lg:grid-cols-[22rem_minmax(0,1fr)]">
      <div className="lg:sticky lg:top-24">
        <Progress roadmap={roadmap} done={done} />
        <Link
          href={`/spaces/${roadmap.spaceId}`}
          className="mt-5 inline-block rounded-full border border-muted px-5 py-2.5 text-label font-medium hover:bg-highlight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Back to space
        </Link>
      </div>

      <ol className="space-y-12">
        {roadmap.units.map((unit, index) => {
          const finished = unit.topics.filter((topic) => done.includes(topic.id)).length;
          return (
            <li key={unit.id}>
              <div className="flex items-baseline justify-between gap-4 border-b-2 border-foreground pb-3">
                <h2 className="min-w-0 font-display text-heading font-bold tracking-tight break-words">
                  <span className="sr-only">Unit </span>
                  <span className="mr-3 text-primary">{index + 1}</span>
                  {withoutNumber(unit.name)}
                </h2>
                {unit.topics.length > 0 && (
                  <p className="text-label whitespace-nowrap text-muted tabular-nums">
                    {finished === unit.topics.length
                      ? "Done"
                      : `${finished} of ${unit.topics.length}`}
                  </p>
                )}
              </div>
              <ul>
                {unit.topics.map((topic) => (
                  <li key={topic.id} className="border-b border-border">
                    <TopicCheckbox
                      topic={topic.name}
                      checked={done.includes(topic.id)}
                      onChange={() => toggleTopic(roadmapId, topic.id)}
                    />
                    {topic.subTopics.length > 0 && (
                      <ul className="list-disc space-y-1 pr-2 pb-4 pl-16 text-label text-muted">
                        {topic.subTopics.map((subTopic) => (
                          <li key={subTopic.id}>{subTopic.name}</li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
