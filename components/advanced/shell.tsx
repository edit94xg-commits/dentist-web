import Link from "next/link";
import type { ReactNode } from "react";
import { SiteNav } from "@/components/navigation/site-nav";
import { FloatingWhatsApp } from "@/components/shared/contact";
import { Container, DemoNotice, SkipLink } from "@/components/shared/parts";
import { Button } from "@/components/ui/button";

export function AdvancedShell({ children }: { children: ReactNode }) {
  return (
    <div className="theme-advanced">
      <SkipLink />
      <DemoNotice />
      <SiteNav
        brand={<Link href="/advanced-dental" className="text-lg font-bold" translate="no">Northfield Dental Institute</Link>}
        links={[
          { href: "/advanced-dental#treatments", label: "Treatments" },
          { href: "/advanced-dental#dentists", label: "Dentists" },
          { href: "/advanced-dental#enquiry", label: "Enquiry" },
          { href: "/advanced-dental#location", label: "Location" },
        ]}
        action={<Button asChild><a href="/advanced-dental#book">Book Appointment</a></Button>}
      />
      <main id="main">{children}</main>
      <footer className="on-dark bg-foreground py-12 pb-24 text-background">
        <Container className="flex flex-wrap justify-between gap-4">
          <p className="font-bold">Northfield Dental Institute</p>
          <p className="text-sm">Fictional demo clinic. General information only, not medical advice.</p>
          <Link href="/admin" className="text-sm underline">Staff sign in</Link>
        </Container>
      </footer>
      <FloatingWhatsApp />
    </div>
  );
}
