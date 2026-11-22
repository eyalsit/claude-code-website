import { Home, Wrench, Network, Check } from "lucide-react";
import { services } from "@/config/site";
import { ServiceSelectLink } from "./ui";

const icons = { home: Home, wrench: Wrench, network: Network } as const;

const copy: Record<string, { desc: string; bullets: string[] }> = {
  home_visit: {
    desc: "בלי לנתק כבלים ובלי לסחוב מחשב למעבדה. מגיעים אליכם, מאבחנים ומתקנים במקום.",
    bullets: ["אבחון ותיקון בבית או במשרד", "התקנת חומרה והתאמת עמדות עבודה", "חיבור מדפסות, סורקים ומסכים"],
  },
  tech_support: {
    desc: "חומרה, תוכנה, גיבויים ושדרוגים תחת קורת גג אחת, כולל תמיכה מרחוק.",
    bullets: ["התקנת מערכת הפעלה ושחזור", "הסרת וירוסים, שדרוג SSD/RAM ויעול מחשב איטי", "פתרונות גיבוי ושירות Helpdesk מרחוק"],
  },
  networking: {
    desc: "Wi-Fi יציב בכל החדרים, רשת משרדית מסודרת וחיבור אמין לאינטרנט.",
    bullets: ["הגדרת נתבים וסוויצ'ים, כיסוי Wi-Fi ומערכות Mesh", "תשתית כבילה משרדית וסידור ארון תקשורת", "VPN, גישה מאובטחת מרחוק ואבחון יציבות אינטרנט"],
  },
};

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-alt py-16 md:py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <h2 id="services-title">השירותים שלנו</h2>
        <p className="mt-3 max-w-2xl">מעטפת מחשוב מלאה תחת קורת גג אחת — מזמינות מיידית ועד תשתית תקשורת יציבה.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const Icon = icons[s.icon];
            const c = copy[s.id];
            return (
              <article key={s.id} className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-6 shadow-sm">
                <span aria-hidden="true" className="grid size-12 place-items-center rounded-xl bg-accent/10 text-accent"><Icon className="size-6" /></span>
                <h3>{s.value}</h3>
                <p>{c.desc}</p>
                <ul className="space-y-2">
                  {c.bullets.map((b) => (
                    <li key={b} className="flex gap-2"><Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-wa" />{b}</li>
                  ))}
                </ul>
                <ServiceSelectLink id={s.id} value={s.value}>לתיאום שירות זה ←</ServiceSelectLink>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
