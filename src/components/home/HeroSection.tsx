import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import heroWatch from "@/assets/hero-watch.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-[85vh] sm:min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroWatch}
          alt="Luxury timepiece with gold and silver details"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-12 py-8">
        <div className="max-w-xl lg:max-w-2xl">
          {/* Tagline */}
          <p 
            className="text-gold tracking-[0.25em] sm:tracking-[0.4em] uppercase text-[10px] sm:text-xs mb-4 sm:mb-6 opacity-0 animate-fade-up"
            style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}
          >
            Est. 2010 • Orlando, Florida
          </p>

          {/* Headline */}
          <h1 
            className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-semibold leading-[1.1] mb-4 sm:mb-6 opacity-0 animate-fade-up"
            style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}
          >
            Authentic Luxury
            <span className="block text-gold">Timepieces</span>
            <span className="block text-2xl sm:text-3xl md:text-4xl lg:text-5xl mt-1">in Orlando</span>
          </h1>

          {/* Subtitle */}
          <p 
            className="text-muted-foreground text-sm sm:text-base lg:text-lg leading-relaxed mb-6 sm:mb-8 max-w-md opacity-0 animate-fade-up"
            style={{ animationDelay: "0.6s", animationFillMode: "forwards" }}
          >
            Discover our curated collection of the world's finest watches. 
            Each piece authenticated, inspected, and guaranteed.
          </p>

          {/* CTAs */}
          <div 
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 opacity-0 animate-fade-up"
            style={{ animationDelay: "0.8s", animationFillMode: "forwards" }}
          >
            <Button variant="hero" size="lg" className="w-full sm:w-auto text-sm sm:text-base" asChild>
              <Link to="/collections">View Collection</Link>
            </Button>
            <Button variant="hero-outline" size="lg" className="w-full sm:w-auto text-sm sm:text-base" asChild>
              <Link to="/contact">Book Appointment</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator - Hidden on mobile */}
      <div 
        className="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 opacity-0 animate-fade-up"
        style={{ animationDelay: "1.2s", animationFillMode: "forwards" }}
      >
        <div className="w-px h-12 bg-gradient-to-b from-gold to-transparent" />
      </div>
    </section>
  );
};

export default HeroSection;
