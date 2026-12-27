"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin, userClient } from "@/lib/supabase/server";
import { rateLimit } from "@/lib/utils/rate-limit";

export async function signIn(_: string, form: FormData): Promise<string> {
  const parsed = z.object({ email: z.email(), password: z.string().min(1).max(200) }).safeParse(Object.fromEntries(form));
  if (!parsed.success) return "Enter your email and password.";
  if (!rateLimit(`login:${parsed.data.email.toLowerCase()}`, 5, 5 * 60_000)) return "Too many attempts. Wait a few minutes.";
  const supabase = await userClient();
  if (!supabase) return "Supabase is not configured for this site yet.";
  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) return "Email or password is incorrect.";
  redirect("/admin");
}

export async function signOut() {
  const supabase = await userClient();
  await supabase?.auth.signOut();
  redirect("/admin/login");
}

export async function setStatus(form: FormData) {
  const { supabase } = await requireAdmin();
  const data = z
    .object({ id: z.uuid(), status: z.enum(["pending", "confirmed", "cancelled"]) })
    .parse(Object.fromEntries(form));
  const { data: rows, error } = await supabase.from("appointments").update({ status: data.status }).eq("id", data.id).select("id");
  if (error || !rows?.length) throw new Error("The status was not changed.");
  revalidatePath("/admin", "layout");
}
