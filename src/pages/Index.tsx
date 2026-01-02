import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import TrustBadges from "@/components/home/TrustBadges";
import FeaturedCollection from "@/components/home/FeaturedCollection";
import BrandShowcase from "@/components/home/BrandShowcase";
import PromoBanner from "@/components/home/PromoBanner";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Testimonials from "@/components/home/Testimonials";
import LocationSection from "@/components/home/LocationSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <TrustBadges />
        <FeaturedCollection />
        <BrandShowcase />
        <PromoBanner />
        <WhyChooseUs />
        <Testimonials />
        <LocationSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
