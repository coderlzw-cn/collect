"use client";

import { RiCloseLine } from "@remixicon/react";
import { useEffect, type ReactNode } from "react";
import { cn } from "@/app/lib/utils";

type DialogProps = {
  children: ReactNode;
  className?: string;
  description?: string;
  open: boolean;
  title: string;
  onClose: () => void;
};

export function Dialog({
  children,
  className,
  description,
  open,
  title,
  onClose,
}: DialogProps) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    if (!open) {
      return;
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, open]);

  if (!open) {
    return null;
  }

  return (
    <div
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm"
      role="dialog"
    >
      <div
        className={cn(
          "w-full max-w-md rounded-3xl border border-[#45464d] bg-[#18181a] p-6 text-[#e4e2e4] shadow-[0_24px_80px_rgb(0_0_0/0.45)]",
          className,
        )}
      >
        <div className="mb-6 flex items-start justify-between gap-4 border-b border-[#45464d]/70 pb-5">
          <div>
            <h2 className="text-xl font-bold tracking-normal">{title}</h2>
            {description ? (
              <p className="mt-1 text-sm leading-6 text-[#c6c6cd]">
                {description}
              </p>
            ) : null}
          </div>
          <button
            aria-label="关闭"
            className="rounded-xl p-2 text-[#c6c6cd] transition hover:bg-[#2a2a2b] hover:text-[#e4e2e4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#bec6e0]"
            type="button"
            onClick={onClose}
          >
            <RiCloseLine aria-hidden="true" className="size-5" />
          </button>
        </div>

        {children}
      </div>
    </div>
  );
}
