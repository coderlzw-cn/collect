"use client";

import { type MouseEvent, type ReactNode, useRef } from "react";

type LibraryGridProps = {
  children: ReactNode;
  className?: string;
};

const GLOW_DISTANCE = 320;

function distanceFromPointToRect(
  pointX: number,
  pointY: number,
  rect: DOMRect,
) {
  const closestX = Math.max(rect.left, Math.min(pointX, rect.right));
  const closestY = Math.max(rect.top, Math.min(pointY, rect.bottom));
  const deltaX = pointX - closestX;
  const deltaY = pointY - closestY;

  return Math.hypot(deltaX, deltaY);
}

export function LibraryGrid({ children, className }: LibraryGridProps) {
  const frame = useRef<number | null>(null);

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    if (frame.current) {
      cancelAnimationFrame(frame.current);
    }

    const pointX = event.clientX;
    const pointY = event.clientY;
    const cards = event.currentTarget.querySelectorAll<HTMLElement>(
      "[data-library-card]",
    );

    frame.current = requestAnimationFrame(() => {
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const distance = distanceFromPointToRect(pointX, pointY, rect);
        const intensity = Math.max(0, 1 - distance / GLOW_DISTANCE);

        card.style.setProperty("--card-glow-x", `${pointX - rect.left}px`);
        card.style.setProperty("--card-glow-y", `${pointY - rect.top}px`);
        card.style.setProperty("--card-glow-opacity", intensity.toFixed(3));
      });
    });
  }

  function handleMouseLeave(event: MouseEvent<HTMLDivElement>) {
    event.currentTarget
      .querySelectorAll<HTMLElement>("[data-library-card]")
      .forEach((card) => {
        card.style.setProperty("--card-glow-opacity", "0");
      });
  }

  return (
    <div
      className={className}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
    >
      {children}
    </div>
  );
}
