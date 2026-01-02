import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import rolexSubmarinerGreen from "@/assets/products/rolex-submariner-green.png";
import patekPhilippe from "@/assets/products/patek-philippe.png";
import hublotBigbangRosegold from "@/assets/products/hublot-bigbang-rosegold.png";
import vacheronOverseasBlue from "@/assets/products/vacheron-overseas-blue.png";

const watches = [
  {
    id: 1,
    slug: "rolex-submariner-kermit",
    name: "Submariner Date",
    brand: "Rolex",
    price: "$16,800",
    image: rolexSubmarinerGreen,
  },
  {
    id: 2,
    slug: "patek-philippe-grand-complications",
    name: "Grand Complications",
    brand: "Patek Philippe",
    price: "$125,000",
    image: patekPhilippe,
  },
  {
    id: 3,
    slug: "vacheron-overseas-blue",
    name: "Overseas",
    brand: "Vacheron Constantin",
    price: "$52,000",
    image: vacheronOverseasBlue,
  },
  {
    id: 4,
    slug: "hublot-big-bang-king-gold",
    name: "Big Bang",
    brand: "Hublot",
    price: "$38,000",
    image: hublotBigbangRosegold,
  },
];

const FeaturedCollection = () => {
  return (
    <section className="py-10 sm:py-12 lg:py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8 sm:mb-12 lg:mb-16">
          <div>
            <p className="text-gold tracking-[0.2em] sm:tracking-[0.3em] uppercase text-[10px] sm:text-xs mb-2 sm:mb-4">
              Curated Excellence
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold">
              Featured Timepieces
            </h2>
          </div>
          <Button variant="gold-outline" size="sm" className="w-fit" asChild>
            <Link to="/collections">
              View All
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>

        {/* Grid - Single column on mobile, 2 on tablet, 4 on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {watches.map((watch, index) => (
            <Link
              key={watch.id}
              to={`/watch/${watch.slug}`}
              className="group relative bg-card rounded-lg overflow-hidden border border-border hover:border-gold/50 transition-all duration-300 active:scale-[0.98]"
              style={{ animationDelay: `${index * 0.1}s` }}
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
                <h3 className="font-heading text-base sm:text-lg font-medium mb-2 sm:mb-3 text-foreground group-hover:text-gold transition-colors duration-300">
                  {watch.name}
                </h3>
                <div className="flex items-center justify-between">
                  <span className="text-foreground font-semibold text-sm sm:text-base">
                    {watch.price}
                  </span>
                  <span className="text-muted-foreground text-xs sm:text-sm group-hover:text-gold transition-colors duration-300 flex items-center gap-1">
                    View
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 border-2 border-gold opacity-0 group-hover:opacity-100 rounded-lg transition-opacity duration-500 pointer-events-none" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollection;
