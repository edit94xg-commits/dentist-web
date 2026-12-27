import type { ReactNode } from "react";
import { Art, Container } from "@/components/shared/parts";

export function Section({ id, title, lead, muted, children }: { id: string; title: string; lead?: string; muted?: boolean; children: ReactNode }) {
  return (
    <section id={id} className={muted ? "bg-muted py-20 sm:py-28" : "py-20 sm:py-28"}>
      <Container>
        <h2 className="text-4xl font-semibold sm:text-5xl">{title}</h2>
        {lead && <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{lead}</p>}
        <div className="mt-12">{children}</div>
      </Container>
    </section>
  );
}

export function Doctor({ image, name, role }: { image: string; name: string; role: string }) {
  return (
    <figure>
      <Art name={image} alt={`Illustration of ${name}, a fictional demo doctor`} width={600} height={720} className="rounded-t-full bg-accent" />
      <figcaption className="mt-4">
        <h3 className="text-2xl font-semibold">{name}</h3>
        <p className="text-muted-foreground">{role}</p>
      </figcaption>
    </figure>
  );
}
