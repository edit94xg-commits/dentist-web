import { BeforeAfter } from "@/components/minimalist/before-after";
import { AppointmentForm } from "@/components/forms/appointment-form";
import { SiteNav } from "@/components/navigation/site-nav";
import { CallNow, ContactList, FloatingWhatsApp, WhatsAppLink } from "@/components/shared/contact";
import { Art, Container, DemoNotice, SkipLink } from "@/components/shared/parts";

const services = [
  ["Examination", "A careful look, and a conversation about what matters to you."],
  ["Cleaning", "Removal of plaque and tartar, followed by practical home care."],
  ["Whitening", "Supervised shade change for suitable natural teeth."],
  ["Bonding and veneers", "Considered changes to shape and proportion."],
  ["Aligners", "Gradual movement with removable clear trays."],
] as const;

export default function MinimalPage() {
  return (
    <>
      <SkipLink />
      <DemoNotice />
      <SiteNav
        brand={<a href="#main" className="font-display text-3xl" translate="no">Atelier</a>}
        links={[{ href: "#about", label: "About" }, { href: "#services", label: "Services" }, { href: "#gallery", label: "Gallery" }, { href: "#contact", label: "Contact" }]}
        action={<a href="#book" className="underline underline-offset-8">Request a visit</a>}
      />
      <main id="main">
        <Container className="pt-16 sm:pt-28">
          <h1 className="text-[clamp(3.25rem,13vw,10rem)] leading-[0.9] font-normal tracking-tight">Quiet, careful dentistry.</h1>
        </Container>
        <Art name="minimal-hero" alt="Illustration of a sunlit clinic with an arched window and a plant" width={1600} height={800} priority className="mt-12 min-h-72" />

        <Container>
          <section id="about" className="grid gap-8 py-28 md:grid-cols-[1fr_2fr]">
            <h2 className="text-2xl italic">About the clinic</h2>
            <p className="font-display text-3xl leading-snug sm:text-4xl">
              Atelier is a fictional practice built around longer appointments, natural light and honest advice, including when the advice is to wait.
            </p>
          </section>

          <section id="services" className="border-t py-20">
            <h2 className="text-5xl">Services</h2>
            <ul className="mt-10">
              {services.map(([n, d]) => (
                <li key={n} className="grid gap-2 border-t py-7 md:grid-cols-2">
                  <h3 className="text-3xl">{n}</h3>
                  <p className="max-w-md text-muted-foreground">{d}</p>
                </li>
              ))}
            </ul>
          </section>

          <section id="gallery" className="py-20">
            <h2 className="text-5xl">Before and after</h2>
            <p className="mt-4 max-w-2xl text-muted-foreground">
              These drawings show the gallery layout. Publish patient photographs only with their documented consent. Results vary between people.
            </p>
            <div className="mt-10 grid gap-10 lg:grid-cols-2">
              <BeforeAfter name="shade" label="Shade change example" />
              <BeforeAfter name="align" label="Alignment example" />
            </div>
          </section>

          <section id="reviews" className="py-20 text-center">
            <h2 className="text-2xl italic">Patient reviews</h2>
            <blockquote className="mx-auto mt-8 max-w-3xl font-display text-3xl sm:text-4xl">
              “This space holds a short review, shared with the patient’s permission.”
            </blockquote>
            <p className="mt-4 text-muted-foreground">Sample text. Not a real patient.</p>
          </section>
        </Container>

        <section id="book" className="bg-muted py-24">
          <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <h2 className="text-5xl">Request a visit</h2>
              <p className="mt-4 text-muted-foreground">Tell us a good day and time. We reply to agree the details.</p>
              <div className="mt-6 flex flex-wrap gap-3"><CallNow variant="outline" /><WhatsAppLink /></div>
            </div>
            <AppointmentForm clinic="minimalist-dental" treatments={services.map((s) => s[0])} />
          </Container>
        </section>

        <section id="contact" className="py-24">
          <Container className="grid gap-8 md:grid-cols-[1fr_2fr]">
            <h2 className="text-2xl italic">Contact</h2>
            <div className="font-display text-2xl"><ContactList /></div>
          </Container>
        </section>
      </main>
      <footer className="border-t py-10 pb-24">
        <Container className="flex flex-wrap justify-between gap-3 text-sm">
          <p>Atelier Dental</p>
          <p>Fictional demo clinic. No medical services are offered here.</p>
        </Container>
      </footer>
      <FloatingWhatsApp />
    </>
  );
}
