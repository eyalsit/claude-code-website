import Image from "next/image";
import { Building2, User, Check, Eye, ShieldCheck, Wrench } from "lucide-react";

export function Audience() {
  const cols = [
    { icon: Building2, title: "לעסקים קטנים ומשרדים", items: ["רציפות עבודה: פחות השבתות, יותר זמן פעילות", "רשת יציבה ותשתית מסודרת", "הקמת עמדות עבודה וליווי טכני שוטף", "איש קשר אחד שאחראי על הכול"] },
    { icon: User, title: "ללקוחות פרטיים", items: ["נוחות: אנחנו מגיעים אליכם, בלי לסחוב את המחשב", "פתרון בעיות Wi-Fi וחיבור באינטרנט הביתי", "שמירה על התמונות והקבצים האישיים", "הסברים סבלניים, הוגנים ובשפה פשוטה"] },
  ];
  return (
    <section id="audience" aria-labelledby="audience-title" className="py-16 md:py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <h2 id="audience-title">פתרון מדויק לצורך שלכם</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {cols.map(({ icon: Icon, title, items }) => (
            <article key={title} className="rounded-2xl border border-line bg-white p-7 shadow-sm">
              <Icon aria-hidden="true" className="size-8 text-accent" />
              <h3 className="mt-4">{title}</h3>
              <ul className="mt-4 space-y-3">
                {items.map((i) => (<li key={i} className="flex gap-2"><Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-wa" />{i}</li>))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  const pillars = [
    { icon: Eye, title: "שקיפות לפני תיקון", text: "אבחון והצעת מחיר ברורים לפני תחילת העבודה." },
    { icon: ShieldCheck, title: "שמירה על פרטיות ומידע", text: "יחס קפדני לקבצים אישיים ולמידע עסקי." },
    { icon: Wrench, title: "טיפול בשורש התקלה", text: "פתרון אמיתי ולא תיקון זמני שחוזר." },
  ];
  return (
    <section id="about" aria-labelledby="about-title" className="bg-alt py-16 md:py-20">
      <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-6 md:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line shadow-lg">
          <Image src="/images/pic3.jpg" alt="טיפול בתקשורת מחשבים ותשתיות רשת לעסקים ופרטיים" fill loading="lazy" sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
        </div>
        <div>
          <h2 id="about-title">מקצועיות, אמינות ושירות בגובה העיניים</h2>
          <p className="mt-4">לקוחות נשארים איתנו כי אנחנו מטפלים בשורש הבעיה ולא בתסמין, מכבדים את הזמן והפרטיות שלכם, ומשאירים אחרינו התקנות נקיות ומסודרות. המטרה שלנו פשוטה: שהטכנולוגיה תעבוד בשקט ברקע, ואתם תמשיכו בחיים.</p>
          <ul className="mt-6 space-y-4">
            {pillars.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-3">
                <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-lg bg-white text-accent shadow-sm"><Icon className="size-5" /></span>
                <div><strong className="block text-ink">{title}</strong>{text}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Process() {
  const steps = [
    { n: "01", title: "פנייה ואיבחון ראשוני", text: "יוצרים קשר ומסבירים בקצרה, בטלפון, בוואטסאפ או בטופס." },
    { n: "02", title: "טיפול מרחוק או הגעה עד אליכם", text: "מתחברים מרחוק לפתרון מיידי, או מתאמים ביקור אצלכם." },
    { n: "03", title: "פתרון מלא ובדיקת תקינות", text: "המחשב והרשת חוזרים לעבוד חלק, עם בדיקות והדרכה קצרה." },
  ];
  return (
    <section id="process" aria-labelledby="process-title" className="py-16 md:py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <h2 id="process-title">איך זה עובד?</h2>
        <ol className="relative mt-10 grid gap-6 md:grid-cols-3">
          <div aria-hidden="true" className="absolute inset-x-[16%] top-10 hidden border-t-2 border-dashed border-line md:block" />
          {steps.map((s) => (
            <li key={s.n} className="relative rounded-2xl border border-line bg-white p-6 shadow-sm">
              <span aria-hidden="true" className="grid size-12 place-items-center rounded-full bg-accent font-extrabold text-white">{s.n}</span>
              <h3 className="mt-4">{s.title}</h3>
              <p className="mt-2">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
