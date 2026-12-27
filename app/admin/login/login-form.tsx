"use client";

import { useActionState } from "react";
import { signIn } from "@/app/admin/actions";
import { useHydrated } from "@/components/forms/form-parts";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/field";

export function LoginForm() {
  const [error, action, pending] = useActionState(signIn, "");
  const ready = useHydrated();
  return (
    <form action={action} className="mt-6 flex flex-col gap-4">
      <Field id="email" label="Email">
        <Input id="email" name="email" type="email" autoComplete="username" required />
      </Field>
      <Field id="password" label="Password">
        <Input id="password" name="password" type="password" autoComplete="current-password" required />
      </Field>
      <Button type="submit" disabled={!ready || pending}>{pending ? "Signing in…" : "Sign in"}</Button>
      <p aria-live="polite" className="font-semibold text-destructive">{error}</p>
    </form>
  );
}
