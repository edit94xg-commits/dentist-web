import Link from "next/link";
import { notFound } from "next/navigation";
import { z } from "zod";
import { setStatus } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import { formatDateTime } from "@/lib/admin";
import { CLINIC_NAMES, type ClinicType } from "@/lib/clinics";
import { requireAdmin } from "@/lib/supabase/server";

export default async function AppointmentPage({ params }: { params: Promise<{ id: string }> }) {
  const { supabase } = await requireAdmin();
  const { id } = await params;
  if (!z.uuid().safeParse(id).success) notFound();
  const { data: a } = await supabase.from("appointments").select("*").eq("id", id).maybeSingle();
  if (!a) notFound();

  const rows: [string, string][] = [
    ["Clinic", CLINIC_NAMES[a.clinic_type as ClinicType]],
    ["Phone", a.phone],
    ["Email", a.email],
    ["Treatment", a.treatment],
    ["Preferred slot", `${a.preferred_date} ${a.preferred_time}`],
    ["Message", a.message || "None"],
    ["Received", formatDateTime(a.created_at)],
    ["Status", a.status],
  ];

  return (
    <main className="mx-auto max-w-2xl px-5 py-10">
      <Link href="/admin" className="underline">Back to dashboard</Link>
      <h1 className="mt-4 text-3xl font-bold break-words">{a.patient_name}</h1>
      <dl className="mt-6 divide-y rounded-lg border bg-card px-4">
        {rows.map(([k, v]) => (
          <div key={k} className="grid gap-1 py-3 sm:grid-cols-3">
            <dt className="font-semibold">{k}</dt>
            <dd className="break-words whitespace-pre-wrap sm:col-span-2">{v}</dd>
          </div>
        ))}
      </dl>
      <h2 className="mt-8 text-xl font-bold">Change status</h2>
      <div className="mt-3 flex flex-wrap gap-3">
        {(["confirmed", "pending", "cancelled"] as const)
          .filter((s) => s !== a.status)
          .map((s) => (
            <form key={s} action={setStatus}>
              <input type="hidden" name="id" value={a.id} />
              <input type="hidden" name="status" value={s} />
              <Button variant={s === "confirmed" ? "default" : "outline"}>Mark {s}</Button>
            </form>
          ))}
      </div>
      <p className="mt-3 text-sm text-muted-foreground">Changing the status does not send any message. Contact the patient yourself.</p>
    </main>
  );
}
