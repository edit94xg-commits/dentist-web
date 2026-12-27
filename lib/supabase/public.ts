import "server-only";
import { createClient } from "@supabase/supabase-js";
import { supabaseEnv } from "./env";

/** Anonymous, least-privilege client: it can only execute the two submit functions. */
export function publicClient() {
  const env = supabaseEnv();
  return env ? createClient(env.url, env.key, { auth: { persistSession: false, autoRefreshToken: false } }) : null;
}
