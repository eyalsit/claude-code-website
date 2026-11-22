import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Audience, About, Process } from "@/components/Sections";
import { VideoShowcase } from "@/components/VideoShowcase";
import { Trust } from "@/components/Trust";
import { Faq } from "@/components/Faq";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { MobileBar } from "@/components/MobileBar";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Audience />
        <About />
        <Process />
        <VideoShowcase />
        <Trust />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
