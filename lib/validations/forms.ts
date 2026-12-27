import { z } from "zod";
import { CLINIC_TYPES, TIME_SLOTS } from "../clinics.ts";
import { clinicDate } from "../utils/date.ts";

const name = z.string().trim().min(2, "Enter your full name.").max(80, "Keep the name under 80 characters.");
const phone = z
  .string()
  .transform((v) => v.replace(/[\s()-]/g, ""))
  .pipe(z.string().regex(/^\+?[0-9]{8,15}$/, "Enter a phone number with 8 to 15 digits."));
const email = z.string().trim().max(254).pipe(z.email("Enter an email address like name@example.com."));
const base = {
  requestId: z.uuid(),
  clinicType: z.enum(CLINIC_TYPES),
  phone,
  email,
  website: z.string().max(200).optional(), // honeypot: people never see this field
};

export const appointmentSchema = z.object({
  ...base,
  patientName: name,
  treatment: z.string().trim().min(2, "Choose a treatment.").max(80),
  preferredDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a date.")
    .refine((d) => !Number.isNaN(Date.parse(d)) && new Date(d).toISOString().startsWith(d), "Choose a real date.")
    .refine((d) => d >= clinicDate(), "Choose today or a later date.")
    .refine((d) => d <= clinicDate(180), "Choose a date within the next 6 months."),
  preferredTime: z.string().refine((t) => TIME_SLOTS.includes(t), "Choose a time."),
  message: z.string().trim().max(1000, "Keep the message under 1000 characters.").default(""),
});

export const enquirySchema = z.object({
  ...base,
  name,
  message: z.string().trim().min(5, "Tell us a little more (at least 5 characters).").max(1000),
});

export function fieldErrors(error: z.ZodError) {
  const out: Record<string, string> = {};
  for (const issue of error.issues) out[String(issue.path[0])] ??= issue.message;
  return out;
}
