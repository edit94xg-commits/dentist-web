import { handleSubmission } from "@/lib/api";
import { appointmentSchema } from "@/lib/validations/forms";

export function POST(request: Request) {
  return handleSubmission(
    request,
    appointmentSchema,
    "submit_appointment",
    (d) => ({
      p_request_id: d.requestId,
      p_clinic_type: d.clinicType,
      p_patient_name: d.patientName,
      p_phone: d.phone,
      p_email: d.email,
      p_treatment: d.treatment,
      p_preferred_date: d.preferredDate,
      p_preferred_time: d.preferredTime,
      p_message: d.message,
    }),
    "Your appointment request has been submitted successfully. Our clinic team will contact you.",
  );
}
