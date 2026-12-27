export default function Loading() {
  return (
    <div role="status" className="mx-auto max-w-6xl animate-pulse px-5 py-10">
      <span className="sr-only">Loading…</span>
      <div className="h-9 w-48 rounded bg-muted" />
      <div className="mt-6 h-28 rounded bg-muted" />
      <div className="mt-6 h-64 rounded bg-muted" />
    </div>
  );
}
