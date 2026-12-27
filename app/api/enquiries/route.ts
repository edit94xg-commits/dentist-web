import { handleSubmission } from "@/lib/api";
import { enquirySchema } from "@/lib/validations/forms";

export function POST(request: Request) {
  return handleSubmission(
    request,
    enquirySchema,
    "submit_enquiry",
    (d) => ({
      p_request_id: d.requestId,
      p_clinic_type: d.clinicType,
      p_name: d.name,
      p_phone: d.phone,
      p_email: d.email,
      p_message: d.message,
    }),
    "Your enquiry has been sent. Our clinic team will contact you.",
  );
}
