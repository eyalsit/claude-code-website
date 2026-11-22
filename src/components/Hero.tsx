import Image from "next/image";
import { Home, Headset, Zap, MessageCircle } from "lucide-react";
import { site } from "@/config/site";
import { whatsappUrl } from "@/lib/links";
import { btn } from "./buttonStyles";
import { CtaLink, TrackedLink } from "./ui";

const chips = [
  { icon: Home, label: "הגעה לבית הלקוח / העסק" },
  { icon: Headset, label: "תמיכה מרחוק ובמקום" },
  { icon: Zap, label: "מענה מהיר ושקיפות מלאה" },
];

export function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-title" className="grid-texture">
      <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-6 py-12 md:py-20 lg:grid-cols-[3fr_2fr]">
        <div className="order-1">
          <p className="mb-4 inline-block rounded-full border border-line bg-white px-4 py-1 text-sm font-medium text-accent">
            שירותי מחשוב ותקשורת • עסקים ולקוחות פרטיים
          </p>
          <h1 id="hero-title">שירותי מחשוב מתקדמים — עד אליכם לבית או לעסק</h1>
          <p className="mt-5 max-w-xl text-lg">
            Rom Advanced Services מספקת תמיכה טכנית מלאה, הגעה לבית הלקוח וטיפול בתקשורת מחשבים. פתרונות מהירים, אמינים וללא כאב ראש לעסקים קטנים ולקוחות פרטיים.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <CtaLink className={btn.primary} event="cta_hero_primary_click">תיאום טכנאי או קבלת הצעה</CtaLink>
            <TrackedLink href={whatsappUrl(site.whatsapp)} event="cta_whatsapp_click" location="hero" className={btn.whatsapp}>
              <MessageCircle aria-hidden="true" className="size-5" /> שיחה מהירה בוואטסאפ
            </TrackedLink>
          </div>
          <ul className="mt-6 flex flex-wrap gap-2">
            {chips.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-sm font-medium text-ink">
                <Icon aria-hidden="true" className="size-4 text-accent" /> {label}
              </li>
            ))}
          </ul>
        </div>
        <div className="order-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line shadow-xl ring-4 ring-accent/10">
            <Image
              src="/images/pic2.jpg"
              alt="טכנאי מחשבים של Rom Advanced Services מעניק תמיכה טכנית מקצועית"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
