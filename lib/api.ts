import "server-only";
import { NextResponse } from "next/server";
import type { z } from "zod";
import { publicClient } from "./supabase/public";
import { rateLimit } from "./utils/rate-limit";
import { fieldErrors } from "./validations/forms";

const reply = (status: number, message: string, errors?: Record<string, string>) =>
  NextResponse.json({ message, errors }, { status, headers: { "Cache-Control": "no-store" } });

type Parsed = { website?: string };

/** Shared pipeline for public form posts: origin, size, rate limit, validation, database. */
export async function handleSubmission<T extends Parsed>(
  request: Request,
  schema: z.ZodType<T>,
  rpc: string,
  toArgs: (data: T) => Record<string, unknown>,
  success: string,
) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin && URL.parse(origin)?.host !== host) return reply(403, "This request is not allowed.");
  if (!request.headers.get("content-type")?.startsWith("application/json")) return reply(415, "Send the form as JSON.");

  const ip = request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0] ?? "local";
  if (!rateLimit(`${rpc}:${ip}`)) return reply(429, "Too many requests. Wait a minute, then try again.");

  const text = await request.text();
  if (text.length > 5000) return reply(413, "The form is too large.");
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return reply(400, "The form could not be read.");
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) return reply(422, "Check the highlighted fields.", fieldErrors(parsed.error));
  if (parsed.data.website) return reply(200, success); // bot filled the honeypot: store nothing

  const supabase = publicClient();
  if (!supabase) return reply(503, "Online requests are not connected yet. Please call the clinic.");

  const { data, error } = await supabase.rpc(rpc, toArgs(parsed.data));
  if (error) {
    console.error(`${rpc} failed`, error.code); // code only: no patient data in logs
    return reply(500, "We could not save your request. Try again, or call the clinic.");
  }
  if (data === "duplicate") return reply(409, "You have already requested this date and time.");
  if (data === "rate_limited") return reply(429, "Too many requests right now. Please call the clinic.");
  if (data === "invalid_date") return reply(422, "Check the highlighted fields.", { preferredDate: "Choose another date." });
  return reply(200, success);
}
