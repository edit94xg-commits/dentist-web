"use client";

import { useRef, useState, type FormEvent } from "react";
import type { z } from "zod";
import { fieldErrors } from "@/lib/validations/forms";

export type SubmitState = { status: "idle" | "sending" | "success" | "error"; message: string };

const newId = () => crypto.randomUUID();

export function useSubmit(endpoint: string, schema: z.ZodType) {
  const [state, setState] = useState<SubmitState>({ status: "idle", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const requestId = useRef<string | null>(null);
  const busy = useRef(false);

  function focusFirst(form: HTMLFormElement, found: Record<string, string>) {
    const first = Array.from(form.elements).find((el) => found[(el as HTMLInputElement).name]);
    (first as HTMLElement | undefined)?.focus();
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const form = event.currentTarget;
    requestId.current ??= newId();
    const values = { ...Object.fromEntries(new FormData(form)), requestId: requestId.current };
    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      const found = fieldErrors(parsed.error);
      setErrors(found);
      setState({ status: "error", message: "Check the highlighted fields." });
      focusFirst(form, found);
      return;
    }
    busy.current = true;
    setErrors({});
    setState({ status: "sending", message: "" });
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data: { message?: string; errors?: Record<string, string> } = await res.json();
      if (res.ok) {
        form.reset();
        requestId.current = null;
      } else if (data.errors) {
        setErrors(data.errors);
        focusFirst(form, data.errors);
      }
      setState({ status: res.ok ? "success" : "error", message: data.message ?? "Something went wrong." });
    } catch {
      setState({ status: "error", message: "No connection. Check your internet and try again." });
    } finally {
      busy.current = false;
    }
  }

  return { state, errors, onSubmit };
}
