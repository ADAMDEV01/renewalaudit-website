import * as React from "react";
import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(
        "flex min-h-28 w-full rounded-lg border border-navy-100 bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-slate-400 aria-[invalid=true]:border-red-300 aria-[invalid=true]:bg-red-50/40",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
