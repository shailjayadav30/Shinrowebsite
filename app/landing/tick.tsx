/** A drawn checkbox for the pictures of the app; it can't be clicked. */
export default function Tick({ done }: { done: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className="size-4 shrink-0"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect
        x="1"
        y="1"
        width="14"
        height="14"
        rx="4"
        strokeWidth="1.5"
        className={done ? "fill-primary stroke-primary" : "stroke-muted"}
      />
      {done && (
        <path d="M4.5 8.25 7 10.75l4.5-5" strokeWidth="1.75" className="stroke-on-primary" />
      )}
    </svg>
  );
}
