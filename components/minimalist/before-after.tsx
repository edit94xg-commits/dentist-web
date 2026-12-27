import { Art } from "@/components/shared/parts";

export function BeforeAfter({ name, label }: { name: string; label: string }) {
  return (
    <figure>
      <div className="grid grid-cols-2 gap-1">
        {(["before", "after"] as const).map((stage) => (
          <div key={stage} className="relative">
            <Art name={`${name}-${stage}`} alt={`Sample illustration, ${label}, ${stage}`} width={600} height={450} />
            <span className="absolute top-2 left-2 bg-background px-2 py-1 text-sm">{stage === "before" ? "Before" : "After"}</span>
          </div>
        ))}
      </div>
      <figcaption className="mt-3">
        {label}. <strong>Sample illustration, not a patient result.</strong>
      </figcaption>
    </figure>
  );
}
