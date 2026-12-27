"use client";

import { Field, Input, Textarea } from "@/components/ui/field";
import type { ClinicType } from "@/lib/clinics";
import { enquirySchema } from "@/lib/validations/forms";
import { FormFooter, Honeypot } from "./form-parts";
import { useSubmit } from "./use-submit";

export function EnquiryForm({ clinic }: { clinic: ClinicType }) {
  const { state, errors, onSubmit } = useSubmit("/api/enquiries", enquirySchema);
  const a = (name: string) => ({
    id: `enquiry-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `enquiry-${name}-error` : undefined,
  });
  const f = (name: string, label: string) => ({ id: `enquiry-${name}`, label, error: errors[name] });

  return (
    <form onSubmit={onSubmit} noValidate method="post" action="/api/enquiries" aria-label="Patient enquiry" className="relative grid gap-4 sm:grid-cols-2">
      <input type="hidden" name="clinicType" value={clinic} />
      <Honeypot />
      <Field {...f("name", "Your name")} className="sm:col-span-2">
        <Input {...a("name")} autoComplete="name" required maxLength={80} />
      </Field>
      <Field {...f("phone", "Contact number")}>
        <Input {...a("phone")} type="tel" inputMode="tel" autoComplete="tel" required maxLength={20} />
      </Field>
      <Field {...f("email", "Email address")}>
        <Input {...a("email")} type="email" autoComplete="email" spellCheck={false} required maxLength={254} />
      </Field>
      <Field {...f("message", "Your question")} className="sm:col-span-2">
        <Textarea {...a("message")} required maxLength={1000} />
      </Field>
      <FormFooter state={state} label="Send enquiry" note="Demo site: do not enter real medical information." />
    </form>
  );
}
