import { TriangleAlert } from "lucide-react";

export function EmergencyDisclaimer() {
  return (
    <div role="note" className="flex gap-3 rounded-lg border-2 border-primary bg-card p-4 text-card-foreground">
      <TriangleAlert aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-primary" />
      <p>
        <strong>
          Trouble breathing or swallowing, swelling spreading to the eye or neck, heavy bleeding that will not stop, or a head injury: go to a hospital emergency department or call 112 now.
        </strong>{" "}
        WhatsApp and online forms are not monitored for immediate medical help.
      </p>
    </div>
  );
}
