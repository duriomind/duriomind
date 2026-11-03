import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "secondary" | "outline" | "ghost" | "dark";
  size?: "default" | "sm" | "lg" | "icon";
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    const variantStyles = {
      default:
        "bg-[#282914] text-[#F2F2F2] border border-[#000000] hover:bg-[#000000] shadow-sm active:scale-[0.99]",
      secondary:
        "bg-[#F2F2F2] text-[#282914] border border-[#000000] hover:bg-[#282914] hover:text-[#F2F2F2] active:scale-[0.99]",
      outline:
        "bg-transparent text-[#282914] border border-[#000000] hover:bg-[#282914]/10",
      ghost:
        "bg-transparent text-[#282914] hover:bg-[#282914]/10 border-transparent",
      dark:
        "bg-[#000000] text-[#FFFFFF] border border-[#000000] hover:bg-[#282914]",
    };

    const sizeStyles = {
      default: "h-11 px-6 text-[14px]",
      sm: "h-8 px-3 text-[12px]",
      lg: "h-12 px-8 text-[15px]",
      icon: "h-10 w-10 p-0",
    };

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-sm font-semibold transition-all duration-150 disabled:opacity-50 disabled:pointer-events-none cursor-pointer tracking-tight",
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

