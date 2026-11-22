import { Star } from "lucide-react";
import { testimonials } from "@/config/testimonials";

const badges = ["משרדים ועסקים קטנים", "קליניקות ומכונים", "עצמאיים ועובדים מהבית", "לקוחות פרטיים"];

export function Trust() {
  return (
    <section id="trust" aria-labelledby="trust-title" className="py-16 md:py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <h2 id="trust-title">לקוחות מספרים</h2>
        <ul className="mt-6 flex flex-wrap gap-2">
          {badges.map((b) => (<li key={b} className="rounded-full border border-line bg-white px-4 py-1.5 text-sm font-medium text-ink">{b}</li>))}
        </ul>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-6 shadow-sm">
              <div role="img" aria-label="5 כוכבים מתוך 5" className="flex gap-0.5 text-amber-500">
                {Array.from({ length: 5 }).map((_, i) => (<Star key={i} aria-hidden="true" className="size-5 fill-current" />))}
              </div>
              <blockquote>“{t.quote}”</blockquote>
              <figcaption className="mt-auto">
                <strong className="block text-ink">{t.name}</strong>
                <span className="mt-1 inline-block rounded-full bg-blue-50 px-3 py-0.5 text-sm font-medium text-blue-800">{t.tag}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
