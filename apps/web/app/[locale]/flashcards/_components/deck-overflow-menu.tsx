"use client";

import { cn } from "@nihongo-bjt/ui";
import { useEffect, useId, useRef, useState } from "react";

export interface DeckOverflowAction {
  danger?: boolean;
  label: string;
  onSelect: () => void;
}

/**
 * A "…" button that keeps rarely used or destructive deck actions (such as
 * removing a deck) out of the main row, so they are not pressed by accident.
 */
export function DeckOverflowMenu({
  actions,
  className,
  label
}: {
  actions: DeckOverflowAction[];
  className?: string;
  label: string;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className={cn("relative shrink-0", className)} ref={rootRef}>
      <button
        aria-controls={open ? menuId : undefined}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={label}
        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-ink/12 bg-paper/80 px-3 text-base font-bold leading-none text-muted outline-none ring-offset-2 transition hover:border-ink/20 hover:text-ink focus-visible:ring-2 focus-visible:ring-accent"
        data-deck-overflow-trigger
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          setOpen((value) => !value);
        }}
        title={label}
        type="button"
      >
        <span aria-hidden="true">…</span>
      </button>
      {open ? (
        <div
          className="absolute right-0 z-30 mt-2 min-w-44 rounded-xl border border-ink/10 bg-surface p-1 shadow-lg"
          id={menuId}
          role="menu"
        >
          {actions.map((action) => (
            <button
              className={cn(
                "flex min-h-11 w-full items-center rounded-lg px-3 text-left text-sm font-semibold outline-none transition focus-visible:ring-2 focus-visible:ring-accent",
                action.danger ? "text-sakura hover:bg-sakura/10" : "text-ink hover:bg-ink/5"
              )}
              key={action.label}
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                setOpen(false);
                action.onSelect();
              }}
              role="menuitem"
              type="button"
            >
              {action.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
