import type { ReactNode } from "react";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource-variable/manrope";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Aurelian Dental Studio | Premium dental demo", "Luxury dental clinic website demo: treatments, doctors and appointment requests.", "/premium-dental");

export default function Layout({ children }: { children: ReactNode }) {
  return <div className="theme-premium">{children}</div>;
}
