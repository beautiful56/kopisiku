import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ScrollProgress } from "@/components/shared/scroll-progress";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Menu } from "@/components/sections/menu";
import { BestSeller } from "@/components/sections/best-seller";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { Gallery } from "@/components/sections/gallery";
import { Experience } from "@/components/sections/experience";
import { Reviews } from "@/components/sections/reviews";
import { Location } from "@/components/sections/location";
import { InstagramSection } from "@/components/sections/instagram";
import { Faq } from "@/components/sections/faq";
import { Cta } from "@/components/sections/cta";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
        <BestSeller />
        <WhyChooseUs />
        <Gallery />
        <Experience />
        <Reviews />
        <Location />
        <InstagramSection />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
