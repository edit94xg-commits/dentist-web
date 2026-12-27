import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = { title: "Clinic admin", description: "Staff area.", robots: { index: false, follow: false } };

// Always rendered per request: never prerender or cache staff pages.
export const dynamic = "force-dynamic";

export default function Layout({ children }: { children: ReactNode }) {
  return <div className="theme-showcase min-h-screen">{children}</div>;
}
