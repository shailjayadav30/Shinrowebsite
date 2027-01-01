type Props = {
  topic: string;
  checked: boolean;
  disabled?: boolean;
  /** Ticked means picked here, not finished, so the name is not crossed out */
  picking?: boolean;
  onChange: () => void;
};

export default function TopicCheckbox({ topic, checked, disabled, picking, onChange }: Props) {
  return (
    <label className="flex cursor-pointer items-center gap-4 px-2 py-3.5 text-body hover:bg-highlight/50 has-disabled:cursor-default has-disabled:opacity-60">
      <span className="relative size-6 shrink-0">
        <input
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={onChange}
          className="size-6 cursor-[inherit] appearance-none rounded-lg border-2 border-muted bg-paper checked:border-primary checked:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        />
        {checked && (
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 stroke-on-primary"
            fill="none"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m7 12.5 3.5 3.5L17 8.5" />
          </svg>
        )}
      </span>
      <span className={checked && !picking ? "text-muted line-through" : ""}>{topic}</span>
    </label>
  );
}
