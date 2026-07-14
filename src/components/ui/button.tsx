import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "secondary" | "ghost" | "phone"
  size?: "default" | "sm" | "lg" | "icon"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <button
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-200 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer active:scale-98",
          {
            // Variants
            "bg-primary text-white hover:bg-primary-dark shadow-xs hover:shadow-md hover:-translate-y-0.5":
              variant === "default",
            "border-2 border-primary text-primary hover:bg-primary-light hover:-translate-y-0.5":
              variant === "outline",
            "bg-secondary text-white hover:bg-[#008f80] hover:-translate-y-0.5 shadow-xs hover:shadow-md":
              variant === "secondary",
            "text-primary hover:bg-primary-light": variant === "ghost",
            "bg-secondary text-white hover:bg-[#008f80] shadow-sm hover:shadow-md hover:-translate-y-0.5 animate-pulse":
              variant === "phone",
            
            // Sizes
            "px-6 py-3 text-base": size === "default",
            "px-4 py-2 text-sm": size === "sm",
            "px-8 py-4 text-lg": size === "lg",
            "h-10 w-10 p-2": size === "icon",
          },
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
