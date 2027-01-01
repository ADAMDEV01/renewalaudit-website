import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Button variants. Use `buttonVariants` directly on <Link> elements
 * (e.g. <Link className={buttonVariants()}>).
 */
export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium transition-colors disabled:pointer-events-none disabled:opacity-60 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-accent-dark text-white hover:bg-accent-dark-hover active:bg-accent-dark-hover",
        outline:
          "border border-navy-100 bg-white text-navy hover:border-navy-500 hover:bg-navy-50",
        inverse: "bg-white text-navy hover:bg-mist active:bg-mist",
        ghost: "text-navy hover:bg-navy-50",
        link: "text-accent-dark underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 px-3.5 text-sm",
        default: "h-10 px-4 text-sm",
        lg: "h-12 px-6 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ComponentProps<"button">,
    VariantProps<typeof buttonVariants> {}

function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Button };
