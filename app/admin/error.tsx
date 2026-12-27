"use client";
import { Button } from "@/components/ui/button";

export default function AdminError({ reset }: { reset: () => void }) {
  return (
    <main className="mx-auto max-w-xl px-5 py-20">
      <h1 className="text-2xl font-bold">That did not work</h1>
      <p className="my-4">Check your connection and try again.</p>
      <Button onClick={reset}>Try again</Button>
    </main>
  );
}
