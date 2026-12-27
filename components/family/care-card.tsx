import type { LucideIcon } from "lucide-react";

export function CareCard({ id, icon: Icon, title, children }: { id?: string; icon: LucideIcon; title: string; children: string }) {
  return (
    <section id={id} className="rounded-[2rem] bg-card p-8 ring-2 ring-border">
      <span className="grid size-16 place-items-center rounded-full bg-accent">
        <Icon aria-hidden="true" className="size-8" />
      </span>
      <h2 className="mt-5 text-2xl font-semibold">{title}</h2>
      <p className="mt-2 text-lg text-muted-foreground">{children}</p>
    </section>
  );
}
