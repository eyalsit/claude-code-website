"use client";
import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { site } from "@/config/site";
import { telUrl } from "@/lib/links";
import { btn } from "./buttonStyles";
import { CtaLink, TrackedLink } from "./ui";

export function MobileBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(hero);
    return () => io.disconnect();
  }, []);
  return (
    <div data-testid="mobile-bar" hidden={!show} className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-line bg-white/95 p-3 backdrop-blur md:hidden">
      <TrackedLink href={telUrl(site.phoneHref)} event="cta_phone_click" location="mobile_bar" className={btn.primary}>
        <Phone aria-hidden="true" className="size-5" /> חיוג עכשיו
      </TrackedLink>
      <CtaLink className={btn.outline}>שליחת פנייה</CtaLink>
    </div>
  );
}
