import type { ReactNode } from "react";
import "@fontsource-variable/archivo";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("RapidCare Dental | Urgent dental care demo", "Urgent dental care website demo with prominent call button and safety guidance.", "/emergency-dental");

export default function Layout({ children }: { children: ReactNode }) {
  return <div className="theme-emergency">{children}</div>;
}
