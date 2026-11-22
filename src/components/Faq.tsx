import { ChevronDown } from "lucide-react";
import { site } from "@/config/site";

const items = [
  { q: "האם אתם מגיעים גם לבתים פרטיים וגם למשרדים?", a: "כן. אנחנו מגיעים אל לקוחות פרטיים ואל עסקים קטנים, משרדים וקליניקות, ומטפלים במקום בלי שתצטרכו להסיע ציוד." },
  { q: "אפשר לפתור תקלות מרחוק, בלי לחכות לביקור?", a: "בהרבה מהמקרים כן. אם התקלה ניתנת לפתרון בחיבור מרחוק, נטפל בה מיד. אם לא, נתאם הגעה אליכם." },
  { q: "באילו אזורים אתם נותנים שירות בהגעה?", a: `אנחנו מגיעים ל${site.serviceArea}. לא בטוחים אם אתם באזור השירות? שלחו הודעה ונבדוק.` },
  { q: "איך נקבע המחיר?", a: "לפני תחילת העבודה תקבלו אבחון והצעת מחיר ברורה. המחיר מורכב מזמן העבודה ומחומרה אם נדרשת, ולא מתבצעת עבודה בתשלום בלי אישורכם." },
  { q: "האם אתם מטפלים בהקמת רשת משרדית ובאזורים ללא קליטת Wi-Fi?", a: "בהחלט. אנו מתכננים ומקימים רשתות משרדיות, כבילה, נתבים ומערכות Mesh, ופותרים אזורים מתים ב-Wi-Fi בבית ובעסק." },
];

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-alt py-16 md:py-20">
      <div className="mx-auto max-w-[760px] px-6">
        <h2 id="faq-title">שאלות נפוצות</h2>
        <div className="mt-8 space-y-3">
          {items.map((i) => (
            <details key={i.q} className="rounded-xl border border-line bg-white">
              <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-3 px-5 py-3 font-bold text-ink">
                {i.q}
                <ChevronDown aria-hidden="true" className="chev size-5 shrink-0 transition-transform" />
              </summary>
              <p className="px-5 pb-4">{i.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
