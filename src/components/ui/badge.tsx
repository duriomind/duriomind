import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "outline" | "solid" | "accent" | "alert" | "subtle";
  dot?: boolean;
}

export function Badge({
  className,
  variant = "default",
  dot = false,
  children,
  ...props
}: BadgeProps) {
  const variantStyles = {
    default: "bg-[#FFFFFF] text-[#282914] border border-[#000000]",
    outline: "bg-transparent text-[#282914] border border-[#000000]/30",
    solid: "bg-[#282914] text-[#F2F2F2] border border-[#000000]",
    accent: "bg-[#e5e4c4] text-[#1c1d09] border border-[#000000]",
    alert: "bg-[#ffdad6] text-[#ba1a1a] border border-[#ba1a1a]/40",
    subtle: "bg-[#F2F2F2] text-[#282914] border border-[#000000]/20",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm font-mono text-[10px] uppercase font-bold tracking-wider",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {dot && (
        <span
          className={cn(
            "w-1.5 h-1.5 rounded-full shrink-0",
            variant === "solid"
              ? "bg-[#c9c8a9]"
              : variant === "alert"
              ? "bg-[#ba1a1a]"
              : "bg-[#282914]"
          )}
        />
      )}
      {children}
    </div>
  );
}

