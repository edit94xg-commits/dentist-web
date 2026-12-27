import type { ReactNode } from "react";
import "@fontsource-variable/fredoka";
import "@fontsource-variable/nunito";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Little Harbour Family Dental | Family dental demo", "Friendly family dentistry website demo for children, parents and grandparents.", "/family-dental");

export default function Layout({ children }: { children: ReactNode }) {
  return <div className="theme-family">{children}</div>;
}
