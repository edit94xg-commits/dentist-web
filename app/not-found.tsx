import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-xl px-5 py-24">
      <h1 className="text-4xl font-bold">Page not found</h1>
      <p className="mt-4"><Link href="/" className="underline">Go to the showcase</Link></p>
    </main>
  );
}
