import type { Metadata } from "next";
import { Suspense } from "react";
import SignedIn from "../../signed-in";
import SpaceView from "./space-view";

export const metadata: Metadata = { title: "Space | Shinro" };

type Props = PageProps<"/spaces/[spaceId]">;

export default function SpacePage({ params }: Props) {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-5 pt-8 pb-16 font-sans sm:px-8 sm:pt-10">
      <Suspense>
        <Content params={params} />
      </Suspense>
    </main>
  );
}

async function Content({ params }: Pick<Props, "params">) {
  const { spaceId } = await params;
  return (
    <SignedIn>
      <SpaceView key={spaceId} spaceId={spaceId} />
    </SignedIn>
  );
}
