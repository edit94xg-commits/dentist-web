"use client";

import { LoaderCircle } from "lucide-react";
import { useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import type { SubmitState } from "./use-submit";

const noop = () => () => {};
/** False until React has taken over, so an early tap cannot submit the raw HTML form. */
export const useHydrated = () => useSyncExternalStore(noop, () => true, () => false);

export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
      <label>
        Leave this empty
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function FormFooter({ state, label, note }: { state: SubmitState; label: string; note: string }) {
  const ready = useHydrated();
  const sending = state.status === "sending";
  return (
    <div className="flex flex-col gap-3 sm:col-span-2">
      <Button type="submit" size="lg" disabled={!ready || sending} className="w-full sm:w-fit">
        {sending && <LoaderCircle aria-hidden="true" className="animate-spin" />}
        {sending ? "Sending…" : label}
      </Button>
      <p className="text-sm text-muted-foreground">{note}</p>
      <div aria-live="polite">
        {state.message && (
          <p
            role={state.status === "error" ? "alert" : "status"}
            className={`rounded-(--radius-control) border-2 bg-card p-4 font-semibold text-card-foreground ${state.status === "success" ? "border-success" : "border-destructive"}`}
          >
            {state.message}
          </p>
        )}
      </div>
    </div>
  );
}
