import Account from "./account";
import ModeToggle from "./mode-toggle";

export default function ProfileMenu() {
  return (
    <>
      <button
        type="button"
        popoverTarget="profile-menu"
        aria-label="Profile"
        className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-highlight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        >
          <circle cx="12" cy="8" r="3.75" />
          <path d="M5 20a7 7 0 0 1 14 0" />
        </svg>
      </button>
      <div
        id="profile-menu"
        popover="auto"
        className="inset-auto m-0 mt-2 min-w-40 rounded-xl border border-border bg-surface p-1 text-foreground shadow-popup [position-area:bottom_span-left]"
      >
        <Account />
        <ModeToggle />
      </div>
    </>
  );
}
