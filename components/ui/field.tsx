import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

const control =
  "min-h-11 w-full rounded-(--radius-control) border border-input bg-card px-3 py-2 text-base text-card-foreground aria-invalid:border-destructive";

export const Input = ({ className, ...p }: ComponentProps<"input">) => <input className={cn(control, className)} {...p} />;
export const Textarea = ({ className, ...p }: ComponentProps<"textarea">) => (
  <textarea className={cn(control, "min-h-28", className)} {...p} />
);
export const NativeSelect = ({ className, ...p }: ComponentProps<"select">) => (
  <select className={cn(control, className)} {...p} />
);

export function Field({
  id,
  label,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-1.5", className)} data-invalid={error ? true : undefined}>
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
