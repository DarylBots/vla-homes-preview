import { AboutFaq } from "@/components/AboutFaq";
import { Development } from "@/components/Development";
import { Hero } from "@/components/Hero";
import { HomesShowcase } from "@/components/HomesShowcase";
import { InterestForm } from "@/components/InterestForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <HomesShowcase />
        <Development />
        <AboutFaq />
        <InterestForm />
      </main>
      <SiteFooter />
    </>
  );
}
