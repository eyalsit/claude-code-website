"use client";
import { useEffect, useRef, useState } from "react";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import { site } from "@/config/site";
import { telUrl, whatsappUrl } from "@/lib/links";
import { btn } from "./buttonStyles";
import { CtaLink, TrackedLink } from "./ui";

const links = [
  { href: "#services", label: "שירותים" },
  { href: "#audience", label: "למי זה מתאים" },
  { href: "#process", label: "תהליך העבודה" },
  { href: "#faq", label: "שאלות נפוצות" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header id="top" className={`sticky top-0 z-50 border-b border-line transition-colors ${scrolled ? "bg-white/80 backdrop-blur-md" : "bg-bg"}`}>
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-6">
        <a href="#top" className="flex items-center gap-2 font-extrabold text-ink">
          <span aria-hidden="true" className="grid size-9 place-items-center rounded-lg bg-accent text-white">R</span>
          <span dir="ltr">Rom Advanced Services</span>
        </a>

        <nav aria-label="תפריט ראשי" className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="font-medium text-body hover:text-accent">{l.label}</a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <TrackedLink href={telUrl(site.phoneHref)} event="cta_phone_click" location="header" className="font-bold text-ink hover:text-accent" ariaLabel={`חיוג ${site.phoneDisplay}`}>
            <span dir="ltr">{site.phoneDisplay}</span>
          </TrackedLink>
          <CtaLink className={`${btn.primary} !min-h-10 !py-2`}>הזמינו שירות</CtaLink>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="grid size-11 place-items-center rounded-lg border border-line bg-white md:hidden"
          aria-label="פתיחת תפריט"
          aria-expanded={open}
          aria-controls="mobile-drawer"
          onClick={() => setOpen(true)}
        >
          <Menu aria-hidden="true" />
        </button>
      </div>

      <div id="mobile-drawer" role="dialog" aria-modal="true" aria-label="תפריט" hidden={!open} className="fixed inset-0 z-50 md:hidden">
        <div className="absolute inset-0 bg-navy/50" onClick={() => setOpen(false)} aria-hidden="true" />
        <div className="absolute inset-y-0 start-0 flex w-[85%] max-w-sm flex-col gap-2 bg-white p-6 shadow-xl">
          <button ref={closeRef} type="button" className="mb-2 grid size-11 place-items-center self-end rounded-lg border border-line" aria-label="סגירת תפריט" onClick={() => setOpen(false)}>
            <X aria-hidden="true" />
          </button>
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-lg font-bold text-ink hover:bg-alt">{l.label}</a>
          ))}
          <div className="mt-4 flex flex-col gap-3">
            <TrackedLink href={telUrl(site.phoneHref)} event="cta_phone_click" location="drawer" className={btn.primary}>
              <Phone aria-hidden="true" className="size-5" /> חיוג עכשיו
            </TrackedLink>
            <TrackedLink href={whatsappUrl(site.whatsapp)} event="cta_whatsapp_click" location="drawer" className={btn.whatsapp}>
              <MessageCircle aria-hidden="true" className="size-5" /> וואטסאפ
            </TrackedLink>
          </div>
        </div>
      </div>
    </header>
  );
}
