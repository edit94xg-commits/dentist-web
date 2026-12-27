import { Doctor, Section } from "@/components/premium/sections";
import { AppointmentForm } from "@/components/forms/appointment-form";
import { SiteNav } from "@/components/navigation/site-nav";
import { CallNow, ClinicMap, ContactList, FloatingWhatsApp, WhatsAppLink } from "@/components/shared/contact";
import { Art, Container, DemoNotice, SkipLink } from "@/components/shared/parts";
import { Button } from "@/components/ui/button";

const treatments = [
  ["Dental Implants", "Replacement teeth anchored in the jaw, planned after an examination and imaging."],
  ["Teeth Whitening", "Supervised whitening. Results differ with the cause of discolouration."],
  ["Root Canal Treatment", "Removes infected pulp so that a natural tooth can often be kept."],
  ["Braces", "Fixed appliances that move teeth gradually into position."],
  ["Invisalign", "Removable clear aligners, suitable for selected cases."],
  ["Cosmetic Dentistry", "Bonding and veneers to change shape, shade or small gaps."],
  ["Teeth Cleaning", "Professional removal of plaque and tartar, with home care advice."],
] as const;

const reasons = [
  ["Unhurried consultations", "Time to ask questions before agreeing to anything."],
  ["Written treatment plans", "Options, stages and fees set out before work begins."],
  ["Calm surroundings", "Quiet rooms and a pause signal you control."],
];

export default function PremiumPage() {
  return (
    <>
      <SkipLink />
      <DemoNotice />
      <SiteNav
        brand={<a href="#main" className="font-display text-2xl font-semibold" translate="no">Aurelian Dental Studio</a>}
        links={[{ href: "#about", label: "About" }, { href: "#treatments", label: "Treatments" }, { href: "#doctors", label: "Doctors" }, { href: "#contact", label: "Contact" }]}
        action={<Button asChild><a href="#book">Book Appointment</a></Button>}
      />
      <main id="main">
        <section className="bg-muted">
          <Container className="grid items-end gap-12 pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:pt-24">
            <div className="pb-4 lg:pb-24">
              <h1 className="text-5xl leading-[1.02] font-semibold sm:text-7xl">Dentistry given the time it deserves</h1>
              <p className="mt-6 max-w-lg text-lg text-muted-foreground">
                A private studio for implants, cosmetic work and everyday care, with every step explained before it happens.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg"><a href="#book">Book Appointment</a></Button>
                <CallNow variant="outline" size="lg" />
                <WhatsAppLink size="lg" />
              </div>
            </div>
            <Art name="premium-hero" alt="Illustration of a dentist in a navy tunic" width={640} height={760} priority className="mx-auto max-w-md rounded-t-full" />
          </Container>
        </section>

        <Section id="about" title="About our clinic" lead="Aurelian is a fictional clinic created to show this design. Replace this text with your own story, team and facilities.">
          <Art name="premium-interior" alt="Illustration of a bright treatment room with tall windows" width={1200} height={600} />
        </Section>

        <Section id="treatments" title="Our treatments" lead="Suitability for any treatment is decided after an examination." muted>
          <ul className="grid gap-px border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {treatments.map(([name, text]) => (
              <li key={name} className="bg-card p-7">
                <h3 className="text-2xl font-semibold">{name}</h3>
                <p className="mt-3 text-muted-foreground">{text}</p>
              </li>
            ))}
            <li className="flex items-center bg-primary p-7 text-primary-foreground">
              <a href="#book" className="font-display text-2xl underline underline-offset-8">Not sure? Request a consultation</a>
            </li>
          </ul>
        </Section>

        <Section id="doctors" title="Meet our doctors" lead="Demo profiles. Publish only real names and verified qualifications.">
          <div className="grid gap-10 sm:grid-cols-3">
            <Doctor image="doctor-a" name="Dr. A. Demo" role="Implant dentistry (sample profile)" />
            <Doctor image="doctor-b" name="Dr. B. Demo" role="Orthodontics (sample profile)" />
            <Doctor image="doctor-c" name="Dr. C. Demo" role="Cosmetic dentistry (sample profile)" />
          </div>
        </Section>

        <section id="why" className="on-dark bg-primary py-20 text-primary-foreground sm:py-28">
          <Container>
            <h2 className="text-4xl font-semibold sm:text-5xl">Why choose us</h2>
            <dl className="mt-12 grid gap-10 md:grid-cols-3">
              {reasons.map(([t, d]) => (
                <div key={t} className="border-t border-accent pt-5">
                  <dt className="font-display text-2xl">{t}</dt>
                  <dd className="mt-2 text-accent">{d}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>

        <Section id="testimonials" title="Patient testimonials" lead="Sample text only. These are not real patients or real reviews.">
          <div className="grid gap-10 md:grid-cols-2">
            <blockquote className="border-l-2 border-primary pl-6 font-display text-2xl">
              “Sample testimonial: a patient could describe how the plan and costs were explained.”
              <footer className="mt-4 font-sans text-sm text-muted-foreground">Placeholder, replace with a consented review</footer>
            </blockquote>
            <blockquote className="border-l-2 border-primary pl-6 font-display text-2xl">
              “Sample testimonial: a patient could describe how comfortable the visit felt.”
              <footer className="mt-4 font-sans text-sm text-muted-foreground">Placeholder, replace with a consented review</footer>
            </blockquote>
          </div>
        </Section>

        <Section id="book" title="Book an appointment" muted>
          <div className="border bg-card p-6 sm:p-10">
            <AppointmentForm clinic="premium-dental" treatments={treatments.map((t) => t[0])} />
          </div>
        </Section>

        <Section id="contact" title="Visit and contact">
          <div className="grid gap-10 md:grid-cols-2">
            <div className="flex flex-col gap-6">
              <ContactList />
              <div className="flex flex-wrap gap-3"><CallNow /><WhatsAppLink /></div>
            </div>
            <ClinicMap title="Aurelian Dental Studio" />
          </div>
        </Section>
      </main>
      <footer className="on-dark bg-primary py-14 text-primary-foreground">
        <Container className="flex flex-wrap items-baseline justify-between gap-4 pb-12">
          <p className="font-display text-3xl">Aurelian Dental Studio</p>
          <p className="text-sm text-accent">A fictional demo clinic. No medical services are offered here.</p>
        </Container>
      </footer>
      <FloatingWhatsApp />
    </>
  );
}
