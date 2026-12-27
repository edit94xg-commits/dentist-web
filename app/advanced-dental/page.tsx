import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { AppointmentForm } from "@/components/forms/appointment-form";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { CallNow, ClinicMap, ContactList, WhatsAppLink } from "@/components/shared/contact";
import { Art, Container } from "@/components/shared/parts";
import { Button } from "@/components/ui/button";
import { pageMeta } from "@/lib/seo";
import { TREATMENTS } from "@/lib/treatments";

export const metadata = pageMeta(
  "Northfield Dental Institute | Advanced dental demo",
  "Dental clinic website demo with treatment pages, appointment requests, enquiries and map.",
  "/advanced-dental",
);

const dentists = [
  ["doctor-a", "Dr. A. Demo", "Restorative and implant dentistry"],
  ["doctor-b", "Dr. B. Demo", "Orthodontics"],
  ["doctor-c", "Dr. C. Demo", "Children's dentistry"],
];

export default function AdvancedPage() {
  return (
    <>
      <section className="on-dark bg-foreground text-background">
        <Container className="grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <h1 className="text-4xl leading-tight font-bold sm:text-5xl">Coordinated dental care, from first check-up to complex treatment</h1>
            <p className="mt-5 max-w-lg text-lg text-accent">Six treatment areas, one record and a written plan you can take home.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg"><a href="#book">Book Appointment</a></Button>
              <CallNow variant="outline" size="lg" />
              <WhatsAppLink size="lg" />
            </div>
          </div>
          <Art name="advanced-hero" alt="Illustration of a treatment room with a dental chair and imaging screen" width={800} height={600} priority className="rounded-lg" />
        </Container>
      </section>

      <section id="treatments" className="py-20">
        <Container>
          <h2 className="text-3xl font-bold">Treatments</h2>
          <ul className="mt-8 grid gap-x-10 md:grid-cols-2">
            {TREATMENTS.map((t) => (
              <li key={t.slug} className="border-t">
                <Link href={`/advanced-dental/treatments/${t.slug}`} className="flex items-start justify-between gap-4 py-6 hover:bg-muted">
                  <span>
                    <span className="block text-xl font-semibold text-primary">{t.name}</span>
                    <span className="mt-1 block text-muted-foreground">{t.intro}</span>
                  </span>
                  <ChevronRight aria-hidden="true" className="mt-1 size-5 shrink-0" />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="dentists" className="bg-muted py-20">
        <Container>
          <h2 className="text-3xl font-bold">Dentist profiles</h2>
          <p className="mt-2 text-muted-foreground">Sample profiles. No real qualifications are claimed.</p>
          <ul className="mt-8 grid gap-6 sm:grid-cols-3">
            {dentists.map(([img, name, area]) => (
              <li key={name} className="overflow-hidden rounded border bg-card">
                <Art name={img} alt={`Illustration of fictional ${name}`} width={600} height={720} className="aspect-square object-[center_40%]" />
                <div className="p-5">
                  <h3 className="text-lg font-semibold">{name}</h3>
                  <p className="text-muted-foreground">{area}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="information" className="py-20">
        <Container className="grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold">Clinic information</h2>
            <dl className="mt-6 divide-y border-y">
              {[["First visit", "Bring a list of your medicines and any recent X-rays."], ["Sample hours", "Monday to Saturday, 9 am to 7 pm"], ["Payments", "Add your accepted payment methods here."], ["Accessibility", "Describe step-free access and parking here."]].map(([k, v]) => (
                <div key={k} className="grid gap-1 py-4 sm:grid-cols-3">
                  <dt className="font-semibold">{k}</dt>
                  <dd className="text-muted-foreground sm:col-span-2">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="text-3xl font-bold">Patient testimonials</h2>
            <p className="mt-2 text-muted-foreground">Placeholders, not real reviews.</p>
            <blockquote className="mt-6 rounded bg-muted p-6">“Sample: how the treatment plan was explained.”</blockquote>
            <blockquote className="mt-4 rounded bg-muted p-6">“Sample: how follow-up questions were handled.”</blockquote>
          </div>
        </Container>
      </section>

      <section id="book" className="bg-muted py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div>
            <h2 className="text-3xl font-bold">Book an appointment</h2>
            <p className="mt-3 text-muted-foreground">Choose a treatment and a preferred slot. Staff confirm by phone or email.</p>
          </div>
          <div className="rounded border bg-card p-6 sm:p-8">
            <AppointmentForm clinic="advanced-dental" treatments={TREATMENTS.map((t) => t.name)} />
          </div>
        </Container>
      </section>

      <section id="enquiry" className="py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div>
            <h2 className="text-3xl font-bold">Patient enquiry</h2>
            <p className="mt-3 text-muted-foreground">A general question, not an emergency line.</p>
          </div>
          <EnquiryForm clinic="advanced-dental" />
        </Container>
      </section>

      <section id="location" className="bg-muted py-20">
        <Container className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="mb-6 text-3xl font-bold">Find the clinic</h2>
            <ContactList />
          </div>
          <ClinicMap title="Northfield Dental Institute" />
        </Container>
      </section>
    </>
  );
}
