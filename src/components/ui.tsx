"use client";
import type { ReactNode, MouseEvent } from "react";
import { trackEvent } from "@/lib/analytics";

/** Scrolls to #contact and focuses the name input. */
export function CtaLink({ className, children, event, props }: { className: string; children: ReactNode; event?: string; props?: Record<string, string> }) {
  const onClick = (e: MouseEvent) => {
    e.preventDefault();
    if (event) trackEvent(event, props);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => document.getElementById("cf-name")?.focus({ preventScroll: true }), 400);
  };
  return (
    <a href="#contact" className={className} onClick={onClick}>
      {children}
    </a>
  );
}

/** Outbound phone / WhatsApp link with analytics. */
export function TrackedLink({ href, event, location, className, children, ariaLabel }: { href: string; event: string; location: string; className: string; children: ReactNode; ariaLabel?: string }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className={className}
      aria-label={ariaLabel}
      onClick={() => trackEvent(event, { location })}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

/** Service card CTA: preselects the service in the form and scrolls to it. */
export function ServiceSelectLink({ id, value, children }: { id: string; value: string; children: ReactNode }) {
  const onClick = (e: MouseEvent) => {
    e.preventDefault();
    trackEvent("service_card_select", { service: id });
    window.dispatchEvent(new CustomEvent("select-service", { detail: value }));
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return (
    <a href="#contact" onClick={onClick} className="mt-auto inline-flex items-center gap-1 font-bold text-accent hover:text-accent-hover">
      {children}
    </a>
  );
}
