"use client";

import { RiArrowDownSLine } from "@remixicon/react";
import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/app/lib/utils";

export type SelectOption = {
  label: string;
  value: string;
};

type SelectProps = {
  ariaLabel: string;
  className?: string;
  options: readonly SelectOption[];
  value: string;
  onChange: (value: string) => void;
};

export function Select({
  ariaLabel,
  className,
  options,
  value,
  onChange,
}: SelectProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();
  const selectedOption = options.find((option) => option.value === value);

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div className={cn("relative", className)} ref={rootRef}>
      <button
        aria-expanded={open}
        aria-controls={listboxId}
        aria-label={ariaLabel}
        className="flex h-11 min-w-28 items-center justify-between gap-3 rounded-xl border border-[#45464d] bg-[#0e0e10] px-4 text-sm text-[#e4e2e4] outline-none transition hover:border-[#5c5d66] focus:border-[#bec6e0] focus:ring-1 focus:ring-[#bec6e0]"
        type="button"
        onClick={() => setOpen((currentOpen) => !currentOpen)}
      >
        <span>{selectedOption?.label ?? value}</span>
        <RiArrowDownSLine
          aria-hidden="true"
          className={cn("size-5 text-[#c6c6cd] transition", {
            "rotate-180": open,
          })}
        />
      </button>

      {open ? (
        <div
          className="absolute left-0 top-12 z-50 w-full overflow-hidden rounded-xl border border-[#45464d] bg-[#18181a] p-1 shadow-2xl"
          id={listboxId}
          role="listbox"
        >
          {options.map((option) => {
            const selected = option.value === value;

            return (
              <button
                aria-selected={selected}
                className={cn(
                  "flex h-9 w-full items-center rounded-lg px-3 text-left text-sm transition",
                  selected
                    ? "bg-[#bec6e0] font-bold text-[#283044]"
                    : "text-[#e4e2e4] hover:bg-[#2a2a2b]",
                )}
                key={option.value}
                role="option"
                type="button"
                onClick={() => {
                  onChange(option.value);
                  setOpen(false);
                }}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
