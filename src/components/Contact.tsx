import { Phone, MessageCircle, Mail, Clock } from "lucide-react";
import { site } from "@/config/site";
import { telUrl, whatsappUrl } from "@/lib/links";
import { btn } from "./buttonStyles";
import { TrackedLink } from "./ui";
import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="py-16 md:py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <h2 id="contact-title">צריכים תמיכה עכשיו? בואו נדבר</h2>
        <p className="mt-3 max-w-2xl">השאירו פרטים ונחזור אליכם בהקדם, או פנו ישירות בטלפון ובוואטסאפ.</p>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div className="space-y-4">
            <TrackedLink href={telUrl(site.phoneHref)} event="cta_phone_click" location="contact" className={`${btn.primary} w-full`}>
              <Phone aria-hidden="true" className="size-5" /> חיוג: <span dir="ltr">{site.phoneDisplay}</span>
            </TrackedLink>
            <TrackedLink href={whatsappUrl(site.whatsapp)} event="cta_whatsapp_click" location="contact" className={`${btn.whatsapp} w-full`}>
              <MessageCircle aria-hidden="true" className="size-5" /> שיחה בוואטסאפ
            </TrackedLink>
            <p className="flex items-center gap-2"><Mail aria-hidden="true" className="size-5 text-accent" />
              <a href={`mailto:${site.email}`} dir="ltr" className="font-medium text-accent underline">{site.email}</a></p>
            <p className="flex items-center gap-2"><Clock aria-hidden="true" className="size-5 text-accent" /> {site.hours}</p>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
