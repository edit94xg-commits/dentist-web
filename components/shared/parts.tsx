import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export function DemoNotice() {
  return (
    <aside aria-label="Demo notice" className="bg-neutral-900 px-4 py-2 text-center text-sm text-white">
      Demo website with fictional content.{" "}
      <Link href="/" className="underline underline-offset-4">
        See all five designs
      </Link>
    </aside>
  );
}

export function SkipLink() {
  return (
    <a href="#main" className="sr-only z-50 rounded bg-white p-3 text-black focus:not-sr-only focus:absolute focus:top-2 focus:left-2">
      Skip to content
    </a>
  );
}

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-6xl px-5 sm:px-8", className)}>{children}</div>;
}

export function Art({
  name,
  alt,
  className,
  priority,
  width = 800,
  height = 600,
}: {
  name: string;
  alt: string;
  className?: string;
  priority?: boolean;
  width?: number;
  height?: number;
}) {
  return (
    // Local SVG illustrations: next/image adds nothing for vectors.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/images/${name}.svg`}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      className={cn("h-auto w-full object-cover", className)}
    />
  );
}
