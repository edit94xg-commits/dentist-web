import Image from "next/image";
import Link from "next/link";
import { Container, SkipLink } from "@/components/shared/parts";
import { Button } from "@/components/ui/button";
import { CLINIC_NAMES, type ClinicType } from "@/lib/clinics";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Dental Website Showcase",
  "Explore five professional dental clinic website designs with working appointment requests.",
  "/",
);

const sites: { id: ClinicType; text: string; theme: string; swatches: string[] }[] = [
  { id: "premium-dental", text: "Modern luxury: arched photography, serif headlines and generous space.", theme: "White, deep navy, light blue", swatches: ["#ffffff", "#0b1f3a", "#b9d4ee"] },
  { id: "family-dental", text: "Warm and welcoming, with large text and rounded shapes for every age.", theme: "Sky blue, white, soft blue", swatches: ["#0369a1", "#ffffff", "#e6f4fd"] },
  { id: "minimalist-dental", text: "Editorial layout with oversized type and a sample before-and-after gallery.", theme: "Beige, cream, charcoal", swatches: ["#ece2d1", "#faf6ee", "#2b2925"] },
  { id: "advanced-dental", text: "Full clinic site: six treatment pages, enquiries, map and staff dashboard.", theme: "Dark navy, light grey, blue", swatches: ["#101a33", "#eef1f6", "#1d4ed8"] },
  { id: "emergency-dental", text: "Built around one action: calling the clinic, with clear safety guidance.", theme: "Red, white, navy", swatches: ["#b91c1c", "#ffffff", "#142347"] },
];

export default function Home() {
  return (
    <>
      <SkipLink />
      <header>
        <Container className="pt-16 pb-12 sm:pt-24">
          <h1 className="text-5xl leading-[0.95] font-bold sm:text-8xl">Dental Website Showcase</h1>
          <p className="mt-6 max-w-xl text-xl text-muted-foreground">Explore Five Professional Dental Clinic Website Designs.</p>
        </Container>
      </header>
      <main id="main">
        <Container className="pb-20">
          <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2">
            {sites.map((s, i) => (
              <li key={s.id} className={i === 0 ? "md:col-span-2" : undefined}>
                <article className="flex h-full flex-col">
                  <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
                    <Image
                      src={`/images/previews/${s.id}.jpg`}
                      alt={`Screenshot of the ${CLINIC_NAMES[s.id]} website`}
                      width={1280}
                      height={800}
                      priority={i === 0}
                      sizes={i === 0 ? "(min-width: 1152px) 1088px, 100vw" : "(min-width: 768px) 50vw, 100vw"}
                      className="h-auto w-full"
                    />
                  </div>
                  <h2 className="mt-5 text-3xl font-semibold">{CLINIC_NAMES[s.id]}</h2>
                  <p className="mt-2 flex-1 text-muted-foreground">{s.text}</p>
                  <p className="mt-4 flex items-center gap-2 text-sm">
                    {s.swatches.map((c) => <span key={c} aria-hidden="true" className="size-5 rounded-full border" style={{ background: c }} />)}
                    <span>{s.theme}</span>
                  </p>
                  <Button asChild className="mt-4 w-fit">
                    <Link href={`/${s.id}`}>
                      Explore Website<span className="sr-only">: {CLINIC_NAMES[s.id]}</span>
                    </Link>
                  </Button>
                </article>
              </li>
            ))}
          </ul>
        </Container>
      </main>
      <footer className="border-t py-8">
        <Container className="text-sm text-muted-foreground">All clinics, people and reviews shown here are fictional demo content.</Container>
      </footer>
    </>
  );
}
