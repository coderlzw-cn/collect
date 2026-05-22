import { type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/app/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
type ButtonSize = "sm" | "md" | "icon";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
};

const variantClassName: Record<ButtonVariant, string> = {
  danger:
    "border border-[#ffb4ab]/30 bg-[#ffb4ab] text-[#690005] shadow-[0_10px_28px_rgb(255_180_171/0.12)] hover:bg-[#ffd1cc]",
  ghost: "text-[#c6c6cd] hover:bg-[#2a2a2b]/80 hover:text-[#e4e2e4]",
  primary:
    "bg-[#bec6e0] text-[#283044] shadow-[0_10px_28px_rgb(190_198_224/0.12)] hover:bg-[#d4dbef]",
  secondary:
    "border border-[#45464d] bg-[#1b1b1d] text-[#c6c6cd] hover:border-[#bec6e0]/70 hover:bg-[#202024] hover:text-[#e4e2e4]",
};

const sizeClassName: Record<ButtonSize, string> = {
  icon: "size-11 p-0",
  md: "h-11 px-4 text-sm",
  sm: "h-9 px-3 text-sm",
};

export function Button({
  children,
  className,
  size = "md",
  type = "button",
  variant = "primary",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl font-bold outline-none transition duration-200 focus-visible:ring-1 focus-visible:ring-[#bec6e0] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50",
        variantClassName[variant],
        sizeClassName[size],
        className,
      )}
      type={type}
      {...props}
    >
      {children}
    </button>
  );
}
