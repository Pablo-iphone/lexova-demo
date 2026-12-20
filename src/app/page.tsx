import { Faq } from "@/components/landing/Faq";
import { Footer } from "@/components/landing/Footer";
import { Hero } from "@/components/landing/Hero";
import { Modules } from "@/components/landing/Modules";
import { Navbar } from "@/components/landing/Navbar";
import { Pricing } from "@/components/landing/Pricing";
import { Solutions } from "@/components/landing/Solutions";
import { Trust } from "@/components/landing/Trust";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Solutions />
        <Modules />
        <Pricing />
        <Trust />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
