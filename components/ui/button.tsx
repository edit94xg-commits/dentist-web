import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils/cn";

export const buttonVariants = cva(
  "inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center gap-2 rounded-(--radius-button) border px-5 py-2.5 text-sm font-semibold transition-[background-color,color,border-color,opacity] duration-200 disabled:cursor-wait disabled:opacity-60 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "border-primary bg-primary text-primary-foreground hover:opacity-90",
        outline: "border-current bg-transparent hover:bg-foreground/8",
        secondary: "border-transparent bg-muted text-foreground hover:bg-border",
      },
      size: { default: "", lg: "min-h-13 px-7 text-base" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

type ButtonProps = ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean };

export function Button({ className, variant, size, asChild, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
