import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import watchImage from "@/assets/watch-2.jpg";

const PromoBanner = () => {
  return (
    <section className="py-0 bg-charcoal overflow-hidden">
      <div className="grid lg:grid-cols-2 min-h-[400px] sm:min-h-[450px] lg:min-h-[600px]">
        {/* Image Side */}
        <div className="relative h-48 sm:h-64 lg:h-auto order-first lg:order-none">
          <img
            src={watchImage}
            alt="Luxury watch craftsmanship"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/60 via-transparent to-charcoal lg:bg-gradient-to-r lg:from-charcoal/60 lg:via-transparent lg:to-transparent" />
        </div>

        {/* Content Side */}
        <div className="flex items-center px-4 sm:px-6 lg:px-16 py-8 sm:py-12 lg:py-24">
          <div className="max-w-lg">
            <p className="text-gold tracking-[0.2em] sm:tracking-[0.3em] uppercase text-[10px] sm:text-xs mb-2 sm:mb-4">
              Experience Excellence
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold mb-4 sm:mb-6 leading-tight">
              Craftsmanship That
              <span className="text-gold block">Stands the Test of Time</span>
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base lg:text-lg leading-relaxed mb-6 sm:mb-8">
              Every timepiece in our collection represents the pinnacle of horological excellence. 
              From intricate movements to flawless finishing, discover watches that are more than 
              accessories—they're legacies.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Button variant="gold" size="lg" className="w-full sm:w-auto" asChild>
                <Link to="/collections" className="group">
                  Explore Collection
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button variant="gold-outline" size="lg" className="w-full sm:w-auto" asChild>
                <Link to="/about">Our Story</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
