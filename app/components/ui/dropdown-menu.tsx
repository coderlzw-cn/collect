"use client";

import {
  type CSSProperties,
  type ReactNode,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { cn } from "@/app/lib/utils";

type DropdownMenuRenderProps = {
  close: () => void;
  contentId: string;
  open: boolean;
  toggle: () => void;
};

type DropdownMenuProps = {
  align?: "center" | "end" | "start";
  boundaryPadding?: number;
  children: (props: DropdownMenuRenderProps) => ReactNode;
  className?: string;
  contentClassName?: string;
  offset?: number;
  trigger: (props: DropdownMenuRenderProps) => ReactNode;
};

type MenuPosition = {
  left: number;
  top: number;
};

const animationDuration = 160;
type DropdownMenuPhase = "closed" | "closing" | "open";

export function DropdownMenu({
  align = "center",
  boundaryPadding = 8,
  children,
  className,
  contentClassName,
  offset = 8,
  trigger,
}: DropdownMenuProps) {
  const contentId = useId();
  const triggerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [phase, setPhase] = useState<DropdownMenuPhase>("closed");
  const [position, setPosition] = useState<MenuPosition | null>(null);
  const open = phase === "open";
  const mounted = phase !== "closed";

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const updatePosition = useCallback(() => {
    const triggerRect = triggerRef.current?.getBoundingClientRect();

    if (!triggerRect) {
      return;
    }

    const contentRect = contentRef.current?.getBoundingClientRect();
    const contentWidth = contentRect?.width ?? 0;
    const contentHeight = contentRect?.height ?? 0;
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const minLeft = boundaryPadding;
    const maxLeft = Math.max(
      boundaryPadding,
      viewportWidth - contentWidth - boundaryPadding,
    );
    let left = triggerRect.left;
    let top = triggerRect.bottom + offset;

    if (align === "center") {
      left = triggerRect.left + triggerRect.width / 2 - contentWidth / 2;
    }

    if (align === "end") {
      left = triggerRect.right - contentWidth;
    }

    if (contentWidth > 0) {
      left = Math.min(Math.max(left, minLeft), maxLeft);
    }

    if (
      contentHeight > 0 &&
      top + contentHeight + boundaryPadding > viewportHeight &&
      triggerRect.top - contentHeight - offset >= boundaryPadding
    ) {
      top = triggerRect.top - contentHeight - offset;
    }

    if (contentHeight > 0) {
      top = Math.min(
        Math.max(top, boundaryPadding),
        Math.max(
          boundaryPadding,
          viewportHeight - contentHeight - boundaryPadding,
        ),
      );
    }

    setPosition({
      left,
      top,
    });
  }, [align, boundaryPadding, offset]);

  const show = useCallback(() => {
    clearCloseTimer();
    setPosition(null);
    setPhase("open");
  }, [clearCloseTimer]);

  const close = useCallback(() => {
    if (phase === "closed") {
      return;
    }

    clearCloseTimer();
    setPhase("closing");
    closeTimerRef.current = setTimeout(() => {
      setPhase("closed");
      closeTimerRef.current = null;
    }, animationDuration);
  }, [clearCloseTimer, phase]);

  function toggle() {
    if (open) {
      close();
      return;
    }

    show();
  }

  useEffect(() => {
    return () => {
      clearCloseTimer();
    };
  }, [clearCloseTimer]);

  useEffect(() => {
    if (!mounted) {
      return;
    }

    const frame = window.requestAnimationFrame(updatePosition);
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [mounted, updatePosition]);

  useEffect(() => {
    if (!mounted) {
      return;
    }

    function handlePointerDown(event: PointerEvent) {
      const target = event.target as Node;

      if (
        triggerRef.current?.contains(target) ||
        contentRef.current?.contains(target)
      ) {
        return;
      }

      close();
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        close();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [close, mounted]);

  const renderProps = {
    close,
    contentId,
    open,
    toggle,
  };

  const portalStyles: CSSProperties = position
    ? {
        left: position.left,
        top: position.top,
      }
    : {
        opacity: 0,
        pointerEvents: "none",
      };

  return (
    <div className={className} ref={triggerRef}>
      {trigger(renderProps)}

      {typeof document !== "undefined" && mounted
        ? createPortal(
            <div
              className={cn(
                "fixed z-50 origin-top transform-gpu transition duration-150 ease-out",
                open
                  ? "translate-y-0 scale-100 opacity-100"
                  : "-translate-y-1 scale-95 opacity-0",
                contentClassName,
              )}
              id={contentId}
              ref={contentRef}
              role="menu"
              style={portalStyles}
            >
              {children(renderProps)}
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
