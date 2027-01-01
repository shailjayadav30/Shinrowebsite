import type { Metadata } from "next";
import { Suspense } from "react";
import SignedIn from "../../signed-in";
import RoadmapView from "../roadmap-view";

export const metadata: Metadata = { title: "Roadmap | Shinro" };

type Props = PageProps<"/roadmap/[roadmapId]">;

export default function RoadmapPage({ params }: Props) {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-5 pt-8 pb-16 font-sans sm:px-8 sm:pt-10">
      <Suspense>
        <Content params={params} />
      </Suspense>
    </main>
  );
}

async function Content({ params }: Pick<Props, "params">) {
  const { roadmapId } = await params;
  return (
    <SignedIn>
      <RoadmapView key={roadmapId} roadmapId={roadmapId} />
    </SignedIn>
  );
}
