import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/sections/hero-section";
import { BrandIntro } from "@/components/sections/brand-intro";
import { FeaturedCollection } from "@/components/sections/featured-collection";
import { BestSellers } from "@/components/sections/best-sellers";
import { EditorialCampaign } from "@/components/sections/editorial-campaign";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { Testimonials } from "@/components/sections/testimonials";
import { Newsletter } from "@/components/sections/newsletter";
import { BackToTop } from "@/components/shared/back-to-top";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <BrandIntro />
        <FeaturedCollection />
        <BestSellers />
        <EditorialCampaign />
        <WhyChooseUs />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
