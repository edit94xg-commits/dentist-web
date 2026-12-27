"use client";

import { Field, Input, NativeSelect, Textarea } from "@/components/ui/field";
import { TIME_SLOTS, type ClinicType } from "@/lib/clinics";
import { clinicDate } from "@/lib/utils/date";
import { appointmentSchema } from "@/lib/validations/forms";
import { FormFooter, Honeypot, useHydrated } from "./form-parts";
import { useSubmit } from "./use-submit";

const time = (slot: string) =>
  new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit", timeZone: "UTC" }).format(
    new Date(`1970-01-01T${slot}:00Z`),
  );

export function AppointmentForm({
  clinic,
  treatments,
  compact = false,
}: {
  clinic: ClinicType;
  treatments: readonly string[];
  compact?: boolean;
}) {
  const { state, errors, onSubmit } = useSubmit("/api/appointments", appointmentSchema);
  const ready = useHydrated();
  const a = (name: string) => ({
    id: `${clinic}-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${clinic}-${name}-error` : undefined,
  });
  const f = (name: string, label: string) => ({ id: `${clinic}-${name}`, label, error: errors[name] });

  return (
    <form onSubmit={onSubmit} noValidate method="post" action="/api/appointments" className="relative grid gap-4 sm:grid-cols-2">
      <input type="hidden" name="clinicType" value={clinic} />
      <Honeypot />
      <Field {...f("patientName", "Patient name")}>
        <Input {...a("patientName")} autoComplete="name" required maxLength={80} />
      </Field>
      <Field {...f("phone", "Phone number")}>
        <Input {...a("phone")} type="tel" inputMode="tel" autoComplete="tel" required maxLength={20} />
      </Field>
      <Field {...f("email", "Email")}>
        <Input {...a("email")} type="email" autoComplete="email" spellCheck={false} required maxLength={254} />
      </Field>
      <Field {...f("treatment", "Treatment")}>
        <NativeSelect {...a("treatment")} required defaultValue="">
          <option value="" disabled>
            Choose a treatment
          </option>
          {treatments.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </NativeSelect>
      </Field>
      <Field {...f("preferredDate", "Preferred date")}>
        <Input {...a("preferredDate")} type="date" required min={ready ? clinicDate() : undefined} max={ready ? clinicDate(180) : undefined} />
      </Field>
      <Field {...f("preferredTime", "Preferred time")}>
        <NativeSelect {...a("preferredTime")} required defaultValue="">
          <option value="" disabled>
            Choose a time
          </option>
          {TIME_SLOTS.map((t) => (
            <option key={t} value={t}>
              {time(t)}
            </option>
          ))}
        </NativeSelect>
      </Field>
      {!compact && (
        <Field {...f("message", "Message (optional)")} className="sm:col-span-2">
          <Textarea {...a("message")} maxLength={1000} />
        </Field>
      )}
      <FormFooter
        state={state}
        label="Request appointment"
        note="This is a request, not a confirmed appointment. Demo site: do not enter real medical information."
      />
    </form>
  );
}
