import type { ReactNode } from "react";
import "@fontsource-variable/newsreader";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Atelier Dental | Minimalist dental demo", "Editorial, photography-led dental clinic website demo.", "/minimalist-dental");

export default function Layout({ children }: { children: ReactNode }) {
  return <div className="theme-minimal">{children}</div>;
}
