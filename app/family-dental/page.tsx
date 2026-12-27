import { Baby, Sparkles, Stethoscope, Users } from "lucide-react";
import { CareCard } from "@/components/family/care-card";
import { AppointmentForm } from "@/components/forms/appointment-form";
import { SiteNav } from "@/components/navigation/site-nav";
import { CallNow, ClinicMap, ContactList, FloatingWhatsApp, WhatsAppLink } from "@/components/shared/contact";
import { Art, Container, DemoNotice, SkipLink } from "@/components/shared/parts";
import { Button } from "@/components/ui/button";

const treatments = ["Family check-up", "Children's dentistry", "Teeth cleaning", "Dental check-up", "Something else"];

export default function FamilyPage() {
  return (
    <>
      <SkipLink />
      <DemoNotice />
      <SiteNav
        brand={<a href="#main" className="font-display text-2xl font-semibold text-primary" translate="no">Little Harbour</a>}
        links={[{ href: "#care", label: "Family care" }, { href: "#kids", label: "Kids" }, { href: "#dentist", label: "Our dentist" }, { href: "#contact", label: "Find us" }]}
        action={<Button asChild><a href="#book">Book a visit</a></Button>}
      />
      <main id="main" className="text-lg">
        <section className="bg-muted">
          <Container className="py-14 text-center sm:py-20">
            <h1 className="mx-auto max-w-3xl text-5xl leading-tight font-semibold sm:text-6xl">One friendly dentist for the whole family</h1>
            <p className="mx-auto mt-5 max-w-xl text-xl text-muted-foreground">
              Gentle visits for little ones, parents and grandparents, at a pace that suits each of you.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg"><a href="#book">Book online</a></Button>
              <CallNow variant="outline" size="lg" />
              <WhatsAppLink size="lg" />
            </div>
            <Art name="family-hero" alt="Illustration of a grandparent, parent and child smiling together" width={1200} height={560} priority className="mt-12 rounded-[2.5rem]" />
          </Container>
        </section>

        <Container className="grid gap-6 py-20 md:grid-cols-2">
          <CareCard id="care" icon={Users} title="Family dental care">Book back-to-back visits so that everyone is seen in one trip.</CareCard>
          <CareCard id="kids" icon={Baby} title="Kids dentistry">We show the tools first, explain in simple words and stop whenever your child needs to.</CareCard>
          <CareCard id="cleaning" icon={Sparkles} title="Teeth cleaning">Removes plaque and tartar, with brushing tips for each age.</CareCard>
          <CareCard id="checkups" icon={Stethoscope} title="Dental check-ups">Your dentist will suggest how often to return, based on your own mouth.</CareCard>
        </Container>

        <section id="dentist" className="bg-muted py-20">
          <Container className="grid items-center gap-10 md:grid-cols-[0.7fr_1.3fr]">
            <Art name="family-dentist" alt="Illustration of our fictional demo dentist waving" width={600} height={600} className="rounded-full" />
            <div>
              <h2 className="text-4xl font-semibold">Meet our dentist</h2>
              <p className="mt-4 max-w-xl text-muted-foreground">
                Dr. Sam Demo is a sample profile. Add your dentist’s real name, registration and experience here.
              </p>
            </div>
          </Container>
        </section>

        <section id="trust" className="py-20">
          <Container>
            <h2 className="text-4xl font-semibold">Why families trust us</h2>
            <ul className="mt-8 grid gap-4 md:grid-cols-3">
              {["Plain-language explanations before treatment", "Step-free entrance and time for senior patients (sample)", "Parents can stay beside their child"].map((t) => (
                <li key={t} className="rounded-3xl border-l-8 border-accent bg-muted p-6 font-semibold">{t}</li>
              ))}
            </ul>
            <h2 className="mt-16 text-4xl font-semibold">What patients say</h2>
            <p className="mt-2 text-muted-foreground">Sample reviews for layout only. Not real patients.</p>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <blockquote className="rounded-[2rem] rounded-bl-none bg-muted p-8">“Sample: a parent could say how their child felt about the visit.”</blockquote>
              <blockquote className="rounded-[2rem] rounded-br-none bg-muted p-8">“Sample: an older patient could say how easy it was to ask questions.”</blockquote>
            </div>
          </Container>
        </section>

        <section id="book" className="bg-muted py-20">
          <Container className="max-w-3xl">
            <h2 className="text-center text-4xl font-semibold">Ask for an appointment</h2>
            <div className="mt-8 rounded-[2rem] bg-card p-6 sm:p-10">
              <AppointmentForm clinic="family-dental" treatments={treatments} />
            </div>
          </Container>
        </section>

        <section id="contact" className="py-20">
          <Container className="grid gap-10 md:grid-cols-2">
            <div className="flex flex-col gap-6">
              <h2 className="text-4xl font-semibold">Find us</h2>
              <ContactList />
              <div className="flex flex-wrap gap-3"><CallNow /><WhatsAppLink /></div>
            </div>
            <ClinicMap title="Little Harbour Family Dental" />
          </Container>
        </section>
      </main>
      <footer className="on-dark bg-primary py-12 pb-24 text-center text-primary-foreground">
        <p className="font-display text-2xl">Little Harbour Family Dental</p>
        <p className="mt-2 px-5 text-sm">A fictional demo clinic. No medical services are offered here.</p>
      </footer>
      <FloatingWhatsApp />
    </>
  );
}
