import { Facebook, Linkedin } from "lucide-react";
import { site } from "@/config/site";

const links = [
  { href: "#services", label: "שירותים" },
  { href: "#audience", label: "למי זה מתאים" },
  { href: "#process", label: "תהליך העבודה" },
  { href: "#faq", label: "שאלות נפוצות" },
  { href: "#contact", label: "צור קשר" },
];

export function Footer() {
  const icons = { facebook: Facebook, linkedin: Linkedin } as const;
  return (
    <footer id="footer" className="on-dark bg-navy py-12 pb-24 text-slate-300 md:pb-12">
      <div className="mx-auto grid max-w-[1200px] gap-8 px-6 md:grid-cols-3">
        <div>
          <p className="text-lg font-extrabold text-white" dir="ltr">Rom Advanced Services</p>
          <p className="mt-2">{site.tagline}</p>
          <p className="mt-2" dir="ltr">www.rom-as.com</p>
        </div>
        <nav aria-label="קישורי תחתית">
          <ul className="space-y-2">
            {links.map((l) => (<li key={l.href}><a href={l.href} className="hover:text-white">{l.label}</a></li>))}
          </ul>
        </nav>
        <ul className="flex items-start gap-3">
          {site.socials.map((s) => {
            const Icon = icons[s.icon as keyof typeof icons];
            return (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid size-11 place-items-center rounded-full border border-slate-600 hover:bg-white/10">
                  <Icon aria-hidden="true" className="size-5" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
      <p className="mx-auto mt-8 max-w-[1200px] border-t border-slate-700 px-6 pt-6 text-sm">© {new Date().getFullYear()} Rom Advanced Services. כל הזכויות שמורות.</p>
    </footer>
  );
}
