import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium transition-[transform,box-shadow,filter,background-color,border-color,color] duration-300 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:translate-y-1 active:scale-[0.98]",
  {
    variants: {
      variant: {
        default:
          "neon-button border-cyan-300/65 bg-[#07151a]/90 text-cyan-200 hover:border-cyan-200 hover:bg-[#0a1d24] hover:text-white",
        destructive:
          "border border-red-400/45 bg-red-500/10 text-red-200 shadow-[0_0_18px_rgba(255,49,95,.12)] hover:border-red-300 hover:bg-red-500/20 hover:text-white",
        outline:
          "border border-cyan-300/35 bg-[#0b1019]/80 text-cyan-100 hover:border-cyan-300/80 hover:bg-cyan-300/10 hover:text-white hover:shadow-[0_0_20px_rgba(0,240,255,.24)]",
        secondary:
          "border border-fuchsia-300/40 bg-fuchsia-400/10 text-fuchsia-100 hover:border-fuchsia-200 hover:bg-fuchsia-400/20 hover:text-white hover:shadow-[0_0_20px_rgba(255,43,214,.24)]",
        ghost: "text-slate-300 hover:bg-cyan-300/10 hover:text-cyan-200",
        link: "text-cyan-300 underline-offset-4 hover:text-cyan-100 hover:underline",
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-8 rounded-lg px-3",
        lg: "h-12 rounded-xl px-7 text-base",
        icon: "size-10",
        "icon-sm": "size-8",
        "icon-lg": "size-12",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button"
  return <Comp data-slot="button" className={cn(buttonVariants({ variant, size, className }))} {...props} />
}

export { Button, buttonVariants }
