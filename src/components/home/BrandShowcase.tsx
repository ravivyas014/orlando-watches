import cartier from "@/assets/brands/cartier.png";
import iwc from "@/assets/brands/iwc.png";
import ulysseNardin from "@/assets/brands/ulysse-nardin.png";
import patekPhilippe from "@/assets/brands/patek-philippe.png";
import audemarsPiguet from "@/assets/brands/audemars-piguet.png";
import rolex from "@/assets/brands/rolex.png";
import panerai from "@/assets/brands/panerai.png";
import hublot from "@/assets/brands/hublot.png";
import vacheronConstantin from "@/assets/brands/vacheron-constantin.png";

const brands = [
  { name: "Rolex", logo: rolex, dark: true },
  { name: "Patek Philippe", logo: patekPhilippe, dark: true },
  { name: "Audemars Piguet", logo: audemarsPiguet, dark: false },
  { name: "Vacheron Constantin", logo: vacheronConstantin, dark: false },
  { name: "Cartier", logo: cartier, dark: false },
  { name: "Hublot", logo: hublot, dark: true },
  { name: "IWC", logo: iwc, dark: true },
  { name: "Panerai", logo: panerai, dark: false },
  { name: "Ulysse Nardin", logo: ulysseNardin, dark: false },
];

const BrandShowcase = () => {
  return (
    <section className="py-10 sm:py-12 lg:py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-10">
          <p className="text-gold tracking-[0.2em] sm:tracking-[0.3em] uppercase text-[10px] sm:text-xs mb-3">
            Authorized Dealer
          </p>
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold mb-3 sm:mb-4">
            World's Finest Brands
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base max-w-xl mx-auto px-4">
            We are proud to offer an exceptional selection of the most prestigious watch brands in the world.
          </p>
        </div>

        {/* Brand Grid - 2 columns on mobile, 3 on tablet, 5 on desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">
          {brands.slice(0, 6).map((brand) => (
            <div
              key={brand.name}
              className={`group relative aspect-square rounded-lg sm:rounded-xl overflow-hidden flex items-center justify-center p-4 sm:p-5 transition-all duration-500 hover:scale-105 ${
                brand.dark ? "bg-charcoal" : "bg-muted/30"
              }`}
            >
              <img
                src={brand.logo}
                alt={brand.name}
                className="w-full h-full object-contain transition-all duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gold/0 group-hover:bg-gold/5 transition-colors duration-500" />
            </div>
          ))}
        </div>

        {/* Second Row - Centered on larger screens */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:justify-center gap-3 sm:gap-4 lg:gap-5 mt-3 sm:mt-4 lg:mt-5">
          {brands.slice(6).map((brand) => (
            <div
              key={brand.name}
              className={`group relative aspect-square lg:w-[calc(20%-1rem)] lg:max-w-[200px] rounded-lg sm:rounded-xl overflow-hidden flex items-center justify-center p-4 sm:p-5 transition-all duration-500 hover:scale-105 ${
                brand.dark ? "bg-charcoal" : "bg-muted/30"
              }`}
            >
              <img
                src={brand.logo}
                alt={brand.name}
                className="w-full h-full object-contain transition-all duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gold/0 group-hover:bg-gold/5 transition-colors duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandShowcase;
