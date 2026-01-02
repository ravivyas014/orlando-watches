import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { ArrowRight, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { watches, collections } from "@/data/watches";

const Collections = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredWatches = activeFilter === "all" 
    ? watches 
    : watches.filter(watch => watch.category === activeFilter);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero */}
        <section className="pt-6 sm:pt-8 lg:pt-16 pb-8 sm:pb-12 lg:pb-20 bg-charcoal">
          <div className="container mx-auto px-4 sm:px-6 lg:px-12">
            <div className="max-w-2xl lg:max-w-3xl">
              <p className="text-gold tracking-[0.2em] sm:tracking-[0.3em] uppercase text-[10px] sm:text-xs mb-2 sm:mb-4">
                Our Collections
              </p>
              <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold mb-3 sm:mb-6">
                Curated
                <span className="block text-gold">Excellence</span>
              </h1>
              <p className="text-muted-foreground text-sm sm:text-base lg:text-lg leading-relaxed max-w-xl">
                Explore our meticulously curated selection of the world's finest 
                timepieces. Each watch represents the pinnacle of horological craftsmanship.
              </p>
            </div>
          </div>
        </section>

        {/* Filters */}
        <section className="py-4 sm:py-6 border-b border-border bg-background sticky top-14 sm:top-16 lg:top-20 z-40">
          <div className="container mx-auto px-4 sm:px-6 lg:px-12">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
              {collections.map((col) => (
                <button
                  key={col.id}
                  onClick={() => setActiveFilter(col.id)}
                  className={`px-3 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium tracking-wide whitespace-nowrap transition-all duration-300 flex-shrink-0 ${
                    activeFilter === col.id
                      ? "bg-gold text-primary-foreground"
                      : "border border-border text-muted-foreground hover:border-gold hover:text-gold"
                  }`}
                >
                  {col.name}
                  <span className="ml-1.5 sm:ml-2 text-[10px] sm:text-xs opacity-60">({col.count})</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Grid */}
        <section className="py-8 sm:py-12 lg:py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-12">
            {/* Single column mobile, 2 on tablet, 3-4 on desktop */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
              {filteredWatches.map((watch, index) => (
                <Link
                  to={`/watch/${watch.slug}`}
                  key={watch.id}
                  className="group relative bg-card rounded-lg overflow-hidden border border-border hover:border-gold/50 transition-all duration-300 active:scale-[0.98]"
                  style={{ animationDelay: `${index * 0.03}s` }}
                >
                  {/* Image */}
                  <div className="aspect-square overflow-hidden bg-charcoal">
                    <img
                      src={watch.image}
                      alt={watch.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>

                  {/* Info */}
                  <div className="p-4 sm:p-5 lg:p-6">
                    <p className="text-gold text-[10px] sm:text-xs tracking-widest uppercase mb-1 sm:mb-2">
                      {watch.brand}
                    </p>
                    <h3 className="font-heading text-base sm:text-lg font-medium mb-2 sm:mb-3 text-foreground group-hover:text-gold transition-colors duration-300 line-clamp-1">
                      {watch.name}
                    </h3>
                    <div className="flex items-center justify-between">
                      <span className="text-foreground font-semibold text-sm sm:text-base">
                        {watch.price}
                      </span>
                      <span className="text-muted-foreground text-xs sm:text-sm group-hover:text-gold transition-colors duration-300 flex items-center gap-1">
                        Details
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 border-2 border-gold opacity-0 group-hover:opacity-100 rounded-lg transition-opacity duration-500 pointer-events-none" />
                </Link>
              ))}
            </div>

            {/* Empty State */}
            {filteredWatches.length === 0 && (
              <div className="text-center py-16 sm:py-20">
                <p className="text-muted-foreground text-base sm:text-lg">No watches found in this collection.</p>
              </div>
            )}
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 sm:py-16 lg:py-20 bg-charcoal border-t border-border">
          <div className="container mx-auto px-4 sm:px-6 lg:px-12 text-center">
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-semibold mb-3 sm:mb-4">
              Looking for Something Specific?
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base lg:text-lg mb-6 sm:mb-8 max-w-xl mx-auto">
              Our expert team can help you source rare and specific timepieces. 
              Contact us for a personalized consultation.
            </p>
            <Button variant="gold" size="lg" className="w-full sm:w-auto" asChild>
              <Link to="/contact">
                Contact Us
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Collections;
