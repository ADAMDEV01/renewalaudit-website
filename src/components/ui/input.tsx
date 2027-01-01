import * as React from "react";
import { cn } from "@/lib/utils";

function Input({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      className={cn(
        "flex h-11 w-full rounded-lg border border-navy-100 bg-white px-3.5 py-2 text-sm text-navy placeholder:text-slate-400 aria-[invalid=true]:border-red-300 aria-[invalid=true]:bg-red-50/40",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
