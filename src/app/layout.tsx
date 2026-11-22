import type { Metadata, Viewport } from "next";
import { Heebo } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { site, services } from "@/config/site";
import "./globals.css";

const heebo = Heebo({ subsets: ["hebrew", "latin"], weight: ["400", "500", "700", "800"], display: "swap", variable: "--font-heebo" });

const title = "Rom Advanced Services | שירותי מחשוב מלאים לעסקים ואנשים פרטיים";
const description =
  "שירותי מחשוב מקצועיים של Rom Advanced Services: הגעה לבית הלקוח, תמיכה טכנית מלאה וטיפול בתקשורת מחשבים לעסקים קטנים ולקוחות פרטיים. צרו קשר עכשיו.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rom-as.com"),
  title,
  description,
  alternates: { canonical: "https://www.rom-as.com" },
  openGraph: {
    title,
    description,
    url: "https://www.rom-as.com",
    siteName: site.name,
    locale: "he_IL",
    type: "website",
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: site.name }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/images/og.jpg"] },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#f8fafc" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["ProfessionalService", "ComputerRepair"],
  name: site.name,
  url: "https://www.rom-as.com",
  description,
  areaServed: site.serviceArea,
  serviceType: services.map((s) => s.value),
  sameAs: site.socials.map((s) => s.url),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl" className={heebo.variable}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
        {process.env.VERCEL ? (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        ) : null}
      </body>
    </html>
  );
}
