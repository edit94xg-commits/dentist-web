import { AppointmentForm } from "@/components/forms/appointment-form";
import { EmergencyDisclaimer } from "@/components/emergency/alert";
import { SiteNav } from "@/components/navigation/site-nav";
import { CallNow, ClinicMap, FloatingWhatsApp, PhoneNumber, WhatsAppLink } from "@/components/shared/contact";
import { Container, DemoNotice, SkipLink } from "@/components/shared/parts";

const services = [
  ["Severe toothache", "Rinse gently with warm water. Do not place painkillers on the gum."],
  ["Broken tooth", "Keep any pieces, rinse your mouth and avoid chewing on that side."],
  ["Dental injury", "A knocked-out adult tooth is time-critical: hold it by the crown, keep it in milk and see a dentist immediately."],
  ["Dental infection", "Swelling, fever or a bad taste need prompt assessment. See the warning above."],
  ["Lost dental filling", "Avoid very hot, cold or sticky food until the tooth is seen."],
] as const;

const faqs = [
  ["Should I call or use the form?", "Call. The form only requests a time and may not be read straight away."],
  ["Can I be seen without an appointment?", "Add your walk-in policy here. Phone before travelling."],
  ["What about pain relief?", "Follow the medicine label or your pharmacist's advice. Do not exceed the stated dose."],
  ["What does an urgent visit cost?", "Add your consultation fee here so patients know before they arrive."],
];

export default function EmergencyPage() {
  return (
    <div className="pb-24 md:pb-0">
      <SkipLink />
      <DemoNotice />
      <SiteNav
        brand={<a href="#main" className="text-xl font-extrabold text-primary uppercase" translate="no">RapidCare Dental</a>}
        links={[{ href: "#services", label: "Emergencies" }, { href: "#hours", label: "Hours" }, { href: "#location", label: "Location" }, { href: "#faqs", label: "FAQs" }]}
        action={<CallNow />}
      />
      <main id="main">
        <section className="on-dark bg-foreground text-background">
          <Container className="py-12 sm:py-20">
            <h1 className="max-w-3xl text-5xl leading-[0.95] font-black sm:text-7xl">Tooth pain or injury? Call the clinic.</h1>
            <p className="mt-5 max-w-xl text-lg text-accent">Speak to a person, describe what happened and ask for the earliest slot.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CallNow size="lg" className="min-h-16 text-xl sm:px-12" />
              <WhatsAppLink size="lg" className="min-h-16" />
            </div>
            <p className="mt-4"><PhoneNumber /></p>
            <div className="mt-8 max-w-3xl"><EmergencyDisclaimer /></div>
          </Container>
        </section>

        <section id="services" className="py-16">
          <Container>
            <h2 className="text-4xl font-extrabold">Emergency dental services</h2>
            <ul className="mt-8 grid gap-4 md:grid-cols-2">
              {services.map(([n, d]) => (
                <li key={n} className="rounded-lg border-t-4 border-primary bg-muted p-6">
                  <h3 className="text-2xl font-bold">{n}</h3>
                  <p className="mt-2">{d}</p>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <section id="hours" className="bg-muted py-16">
          <Container className="grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-4xl font-extrabold">Opening hours</h2>
              <table className="mt-6 w-full max-w-md text-left tabular-nums">
                <caption className="pb-2 text-left text-muted-foreground">Sample hours. Replace with real ones.</caption>
                <tbody>
                  {[["Monday to Friday", "9 am to 8 pm"], ["Saturday", "9 am to 5 pm"], ["Sunday", "Closed"]].map(([d, h]) => (
                    <tr key={d} className="border-b">
                      <th scope="row" className="py-3 pr-4">{d}</th>
                      <td className="py-3">{h}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div id="location">
              <h2 className="mb-6 text-4xl font-extrabold">Location</h2>
              <ClinicMap title="RapidCare Dental" />
            </div>
          </Container>
        </section>

        <section id="book" className="py-16">
          <Container className="max-w-3xl">
            <h2 className="text-4xl font-extrabold">Quick appointment request</h2>
            <div className="my-6"><EmergencyDisclaimer /></div>
            <AppointmentForm compact clinic="emergency-dental" treatments={services.map((s) => s[0])} />
          </Container>
        </section>

        <section id="faqs" className="bg-muted py-16">
          <Container className="max-w-3xl">
            <h2 className="text-4xl font-extrabold">Emergency FAQs</h2>
            <div className="mt-6 border-t">
              {faqs.map(([q, a]) => (
                <details key={q} className="border-b py-4">
                  <summary className="cursor-pointer text-lg font-bold">{q}</summary>
                  <p className="mt-2">{a}</p>
                </details>
              ))}
            </div>
          </Container>
        </section>
      </main>
      <footer className="on-dark bg-foreground py-10 text-background">
        <Container><p className="font-bold">RapidCare Dental</p><p className="text-sm">Fictional demo clinic. No medical services are offered here.</p></Container>
      </footer>
      <FloatingWhatsApp className="bottom-24 md:bottom-4" />
      <aside aria-label="Call the clinic" className="fixed inset-x-0 bottom-0 z-40 border-t bg-background p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:hidden">
        <CallNow size="lg" className="min-h-14 w-full text-lg" />
      </aside>
    </div>
  );
}
