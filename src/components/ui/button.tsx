import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-bold cursor-pointer transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 active:translate-y-px",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline:
          "border border-input bg-background text-foreground shadow-sm hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
        adventure: "border border-gold/30 bg-primary text-primary-foreground shadow-seal hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-glow",
        treasure: "border border-gold bg-gold text-gold-foreground shadow-glow hover:-translate-y-0.5 hover:bg-gold/90",
        parchment:
          "border border-border bg-parchment text-ink shadow-map hover:-translate-y-0.5 hover:bg-aged hover:text-ink active:text-ink",
        carmine: "bg-carmine text-carmine-foreground shadow-seal hover:bg-carmine/90",
        sea: "bg-sea text-sea-foreground shadow-map hover:bg-sea/90",
        node:
          "h-auto whitespace-normal rounded-lg border border-border bg-card p-0 text-ink shadow-map hover:-translate-y-0.5 hover:border-gold hover:bg-accent hover:text-ink active:text-ink",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        story: "min-h-12 rounded-lg px-5 py-3 text-base",
        node: "min-h-16 rounded-xl px-4 py-3 text-sm",
        nav: "h-11 rounded-lg px-4 text-sm",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
