import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f0ff]/60 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-[#00f0ff] to-[#0066ff] text-[#001a2e] font-bold shadow-[0_0_20px_rgba(0,240,255,0.25)] hover:opacity-90 hover:scale-[1.02] active:scale-[0.98]",
        destructive:
          "bg-rose-500 text-white hover:bg-rose-600",
        outline:
          "border border-white/15 bg-white/[0.03] text-white/85 hover:border-[#00f0ff]/45 hover:bg-white/[0.07] hover:text-white",
        secondary:
          "border border-[#00f0ff]/25 bg-[#00f0ff]/[0.07] text-[#00f0ff] hover:bg-[#00f0ff]/[0.14]",
        ghost:
          "text-white/75 hover:bg-white/[0.06] hover:text-white",
        link:
          "text-[#00f0ff] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-full px-4 text-xs",
        lg: "h-11 rounded-xl px-7 text-sm",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  },
)
Button.displayName = "Button"

export { Button, buttonVariants }
