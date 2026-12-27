import { MapPin, MessageCircle, Phone } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { config, whatsappUrl } from "@/lib/config";
import { cn } from "@/lib/utils/cn";

type Look = { variant?: "default" | "outline" | "secondary"; size?: "default" | "lg"; className?: string };

export function CallNow({ variant, size, className, label = "Call Now" }: Look & { label?: string }) {
  return (
    <Button asChild variant={variant} size={size} className={className}>
      <a href={`tel:${config.phone}`}>
        <Phone aria-hidden="true" />
        {label}
      </a>
    </Button>
  );
}

export function WhatsAppLink({ variant = "outline", size, className }: Look) {
  return (
    <Button asChild variant={variant} size={size} className={className}>
      <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
        <MessageCircle aria-hidden="true" />
        WhatsApp Us<span className="sr-only"> (opens in a new tab)</span>
      </a>
    </Button>
  );
}

export function FloatingWhatsApp({ className }: { className?: string }) {
  return (
    <aside aria-label="Quick chat">
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp (opens in a new tab)"
      className={cn(
        "fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 grid size-14 place-items-center rounded-full bg-[#0b7a43] text-white shadow-lg",
        className,
      )}
    >
      <MessageCircle aria-hidden="true" className="size-7" />
    </a>
    </aside>
  );
}

export function PhoneNumber() {
  return (
    <a href={`tel:${config.phone}`} className="underline underline-offset-4">
      {config.phone}
      {config.phoneIsDemo && " (demo placeholder)"}
    </a>
  );
}

export function ContactList({ hours = true }: { hours?: boolean }) {
  return (
    <address className="flex flex-col gap-2 not-italic">
      <p>{config.address}</p>
      <p>
        Phone: <PhoneNumber />
      </p>
      {hours && <p>Sample hours: Monday to Saturday, 9 am to 7 pm</p>}
    </address>
  );
}

export function ClinicMap({ title }: { title: string }) {
  const q = encodeURIComponent(config.mapQuery);
  return (
    <div className="flex flex-col gap-4">
      <iframe
        title={`Map: ${title}`}
        src={`https://www.google.com/maps?q=${q}&output=embed`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        sandbox="allow-scripts allow-same-origin allow-popups"
        className="aspect-video min-h-64 w-full rounded-(--radius-control) border bg-muted"
      />
      <p className="flex items-start gap-2">
        <MapPin aria-hidden="true" className="mt-1 size-4 shrink-0" />
        {config.address}
      </p>
      <a
        href={`https://www.google.com/maps/dir/?api=1&destination=${q}`}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(buttonVariants({ variant: "outline" }), "w-fit")}
      >
        Get directions<span className="sr-only"> (opens in a new tab)</span>
      </a>
    </div>
  );
}
