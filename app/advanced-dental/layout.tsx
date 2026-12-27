import type { ReactNode } from "react";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-sans/700.css";
import { AdvancedShell } from "@/components/advanced/shell";

export default function Layout({ children }: { children: ReactNode }) {
  return <AdvancedShell>{children}</AdvancedShell>;
}
