import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        // Luxury variants
        gold: "bg-gold text-primary-foreground font-semibold tracking-wide hover:bg-gold-light hover:shadow-[0_0_30px_hsl(43_50%_60%/0.3)] transition-all duration-300",
        "gold-outline": "border-2 border-gold text-gold bg-transparent hover:bg-gold hover:text-primary-foreground font-medium tracking-wide transition-all duration-300",
        luxury: "bg-charcoal-light border border-gold/30 text-foreground hover:border-gold hover:shadow-[0_0_30px_hsl(43_50%_60%/0.2)] font-medium tracking-wide transition-all duration-500",
        hero: "bg-gold text-primary-foreground font-semibold tracking-widest uppercase hover:bg-gold-light hover:shadow-[0_0_40px_hsl(43_50%_60%/0.4)] hover:scale-105 transition-all duration-300",
        "hero-outline": "border-2 border-foreground/30 text-foreground bg-transparent hover:border-gold hover:text-gold font-medium tracking-widest uppercase transition-all duration-300",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-12 rounded-md px-8 text-base",
        xl: "h-14 rounded-md px-10 text-lg",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
