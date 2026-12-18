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
        "bg-[#19446A] text-[#FFFFFF] border border-[#19446A] hover:bg-[#11503F] hover:border-[#11503F] shadow-sm active:scale-[0.99]",
      secondary:
        "bg-[#F4F7FA] text-[#071B2B] border border-[#071B2B]/20 hover:bg-[#11503F] hover:text-[#FFFFFF] hover:border-[#11503F] active:scale-[0.99]",
      outline:
        "bg-transparent text-[#071B2B] border border-[#19446A]/40 hover:bg-[#11503F] hover:text-[#FFFFFF] hover:border-[#11503F]",
      ghost:
        "bg-transparent text-[#071B2B] hover:bg-[#11503F]/12 hover:text-[#11503F] border-transparent",
      dark:
        "bg-[#071B2B] text-[#FFFFFF] border border-[#071B2B] hover:bg-[#11503F] hover:border-[#11503F]",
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

