/** An on/off switch named after what it shows ("Tiếng Việt"), never after the action. */
export function TextSwitch({
  label,
  checked,
  onChange
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="inline-flex min-h-11 items-center gap-1.5 rounded-xl px-0.5 text-sm font-semibold text-ink"
    >
      <span
        aria-hidden
        className={
          "inline-flex h-5 w-7 shrink-0 items-center rounded-full px-0.5 " +
          (checked ? "justify-end bg-action" : "justify-start bg-muted/50")
        }
      >
        <span className="size-3.5 rounded-full bg-white" />
      </span>
      {label}
    </button>
  );
}
