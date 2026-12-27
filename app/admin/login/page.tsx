import Link from "next/link";
import { signOut } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import { LoginForm } from "./login-form";

const notes: Record<string, string> = {
  forbidden: "This account does not have admin access.",
  setup: "Supabase is not configured for this site yet.",
};

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <main className="mx-auto max-w-sm px-5 py-20">
      <h1 className="text-3xl font-bold">Staff sign in</h1>
      {error && notes[error] && <p role="alert" className="mt-4 rounded border-2 border-destructive p-3">{notes[error]}</p>}
      {error === "forbidden" && (
        <form action={signOut} className="mt-3"><Button variant="outline">Sign out</Button></form>
      )}
      <LoginForm />
      <p className="mt-6"><Link href="/" className="underline">Back to the showcase</Link></p>
    </main>
  );
}
