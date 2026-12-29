export default function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      {/* A route with three stops, the last one still open */}
      <svg
        viewBox="0 0 32 32"
        aria-hidden="true"
        className="size-8 text-primary"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      >
        <path d="M7 26h12a5 5 0 0 0 0-10h-6a5 5 0 0 1 0-10h8" />
        <circle cx="6" cy="26" r="3" fill="currentColor" stroke="none" />
        <circle cx="16" cy="16" r="3" fill="currentColor" stroke="none" />
        <circle cx="25" cy="6" r="3" />
      </svg>
      <span className="font-display text-subheading font-bold tracking-tight">
        Shinro
      </span>
    </div>
  );
}
