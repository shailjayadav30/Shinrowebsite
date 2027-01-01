import Link from "next/link";

/** The filled button that leads to the spaces, where roadmaps are made. */
export default function CreateLink() {
  return (
    <Link
      href="/spaces"
      className="inline-block self-start rounded-full bg-primary px-7 py-4 text-body font-medium whitespace-nowrap text-on-primary shadow-subtle hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      Create roadmap
    </Link>
  );
}
