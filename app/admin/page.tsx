import Link from "next/link";
import { signOut } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import { formatDateTime } from "@/lib/admin";
import { CLINIC_NAMES, type ClinicType } from "@/lib/clinics";
import { requireAdmin } from "@/lib/supabase/server";

const STATUSES = ["pending", "confirmed", "cancelled"] as const;
const PAGE = 25;

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ status?: string; page?: string }> }) {
  const { supabase } = await requireAdmin();
  const params = await searchParams;
  const status = STATUSES.find((s) => s === params.status);
  const page = Math.max(1, Math.min(10_000, Number.parseInt(params.page ?? "1", 10) || 1));
  const count = () => supabase.from("appointments").select("id", { count: "exact", head: true });

  let list = supabase
    .from("appointments")
    .select("id, patient_name, clinic_type, treatment, preferred_date, preferred_time, status", { count: "exact" })
    .order("created_at", { ascending: false })
    .range((page - 1) * PAGE, page * PAGE - 1);
  if (status) list = list.eq("status", status);

  const [total, pending, confirmed, cancelled, appointments, enquiries] = await Promise.all([
    count(),
    count().eq("status", "pending"),
    count().eq("status", "confirmed"),
    count().eq("status", "cancelled"),
    list,
    supabase.from("enquiries").select("*").order("created_at", { ascending: false }).limit(50),
  ]);
  if (appointments.error || enquiries.error) throw new Error("Could not load the dashboard.");

  const stats = [
    ["Total appointments", total.count, "/admin"],
    ["Pending", pending.count, "/admin?status=pending"],
    ["Confirmed", confirmed.count, "/admin?status=confirmed"],
    ["Cancelled", cancelled.count, "/admin?status=cancelled"],
  ] as const;

  return (
    <main className="mx-auto max-w-6xl px-5 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <form action={signOut}><Button variant="outline">Sign out</Button></form>
      </div>
      <ul className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map(([label, n, href]) => (
          <li key={label}>
            <Link href={href} className="block rounded-lg border bg-card p-4">
              <span className="block text-muted-foreground">{label}</span>
              <span className="text-4xl font-bold tabular-nums">{n ?? 0}</span>
            </Link>
          </li>
        ))}
      </ul>

      <h2 className="mt-12 text-2xl font-bold">Appointments{status ? `: ${status}` : ""}</h2>
      {appointments.data.length === 0 ? (
        <p className="mt-4 rounded-lg border bg-card p-6">No appointment requests here yet.</p>
      ) : (
        <div className="mt-4 overflow-x-auto rounded-lg border bg-card" tabIndex={0} role="region" aria-label="Appointment list">
          <table className="w-full min-w-2xl text-left text-sm">
            <thead className="border-b">
              <tr>{["Patient", "Clinic", "Treatment", "Preferred slot", "Status"].map((h) => <th key={h} scope="col" className="p-3">{h}</th>)}</tr>
            </thead>
            <tbody>
              {appointments.data.map((a) => (
                <tr key={a.id} className="border-b last:border-0">
                  <td className="p-3"><Link href={`/admin/appointments/${a.id}`} className="font-semibold underline">{a.patient_name}</Link></td>
                  <td className="p-3">{CLINIC_NAMES[a.clinic_type as ClinicType]}</td>
                  <td className="p-3">{a.treatment}</td>
                  <td className="p-3 tabular-nums">{a.preferred_date} {a.preferred_time}</td>
                  <td className="p-3 capitalize">{a.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <nav aria-label="Pages" className="mt-4 flex gap-4">
        {page > 1 && <Link className="underline" href={{ query: { ...(status && { status }), page: page - 1 } }}>Newer</Link>}
        {(appointments.count ?? 0) > page * PAGE && <Link className="underline" href={{ query: { ...(status && { status }), page: page + 1 } }}>Older</Link>}
      </nav>

      <h2 className="mt-12 text-2xl font-bold">Enquiries (latest 50)</h2>
      {enquiries.data.length === 0 ? (
        <p className="mt-4 rounded-lg border bg-card p-6">No enquiries yet.</p>
      ) : (
        <ul className="mt-4 flex flex-col gap-3">
          {enquiries.data.map((e) => (
            <li key={e.id} className="rounded-lg border bg-card p-4 break-words">
              <p className="font-semibold">{e.name}</p>
              <p className="text-sm text-muted-foreground">{e.phone}, {e.email}, {formatDateTime(e.created_at)}</p>
              <p className="mt-2 whitespace-pre-wrap">{e.message}</p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
