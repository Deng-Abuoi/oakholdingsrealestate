import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "outline" | "gold"
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-brand-accent focus:ring-offset-2",
        {
          "bg-brand-primary text-brand-background": variant === "default",
          "border border-brand-primary text-brand-primary": variant === "outline",
          "bg-brand-accent text-white": variant === "gold",
        },
        className
      )}
      {...props}
    />
  )
}

export { Badge }
