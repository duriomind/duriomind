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
    default: "bg-[#FFFFFF] text-[#071B2B] border border-[#071B2B]",
    outline: "bg-transparent text-[#071B2B] border border-[#071B2B]/30",
    solid: "bg-[#071B2B] text-[#FFFFFF] border border-[#071B2B]",
    accent: "bg-[#6594AA]/20 text-[#071B2B] border border-[#19446A]/30",
    alert: "bg-[#ffdad6] text-[#ba1a1a] border border-[#ba1a1a]/40",
    subtle: "bg-[#F4F7FA] text-[#071B2B] border border-[#071B2B]/20",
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
              ? "bg-[#6594AA]"
              : variant === "alert"
              ? "bg-[#ba1a1a]"
              : "bg-[#19446A]"
          )}
        />
      )}
      {children}
    </div>
  );
}

