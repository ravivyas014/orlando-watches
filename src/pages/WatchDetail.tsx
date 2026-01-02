import { useParams, Link } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, Shield, Award, Clock } from "lucide-react";
import { getWatchBySlug, watches } from "@/data/watches";

const WatchDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const watch = getWatchBySlug(slug || "");

  if (!watch) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-32 pb-20">
          <div className="container mx-auto px-6 lg:px-12 text-center">
            <h1 className="font-heading text-4xl font-semibold mb-4">Watch Not Found</h1>
            <p className="text-muted-foreground mb-8">The watch you're looking for doesn't exist.</p>
            <Button variant="gold" asChild>
              <Link to="/collections">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Collections
              </Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Get related watches (same brand, excluding current)
  const relatedWatches = watches
    .filter(w => w.category === watch.category && w.id !== watch.id)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Breadcrumb */}
        <section className="pt-28 lg:pt-32 pb-4 bg-charcoal">
          <div className="container mx-auto px-6 lg:px-12">
            <nav className="flex items-center gap-2 text-sm text-muted-foreground">
              <Link to="/" className="hover:text-gold transition-colors">Home</Link>
              <span>/</span>
              <Link to="/collections" className="hover:text-gold transition-colors">Collections</Link>
              <span>/</span>
              <span className="text-gold">{watch.name}</span>
            </nav>
          </div>
        </section>

        {/* Product Section */}
        <section className="py-12 lg:py-20 bg-charcoal">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
              {/* Image */}
              <div className="relative">
                <div className="aspect-square bg-background/5 rounded-2xl overflow-hidden border border-border">
                  <img
                    src={watch.image}
                    alt={watch.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute top-4 left-4 bg-gold text-primary-foreground px-4 py-1 rounded-full text-xs font-medium tracking-wide">
                  {watch.brand}
                </div>
              </div>

              {/* Details */}
              <div className="flex flex-col justify-center">
                <p className="text-gold tracking-[0.3em] uppercase text-xs mb-3">
                  {watch.brand}
                </p>
                <h1 className="font-heading text-4xl lg:text-5xl font-semibold mb-4">
                  {watch.name}
                </h1>
                <p className="text-3xl font-semibold text-gold mb-6">
                  {watch.price}
                </p>
                <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                  {watch.description}
                </p>

                {/* Specs */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-background/10 rounded-lg p-4 border border-border">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Movement</p>
                    <p className="text-foreground font-medium">{watch.specs.movement}</p>
                  </div>
                  <div className="bg-background/10 rounded-lg p-4 border border-border">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Case</p>
                    <p className="text-foreground font-medium">{watch.specs.case}</p>
                  </div>
                  <div className="bg-background/10 rounded-lg p-4 border border-border">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Diameter</p>
                    <p className="text-foreground font-medium">{watch.specs.diameter}</p>
                  </div>
                  <div className="bg-background/10 rounded-lg p-4 border border-border">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Water Resistance</p>
                    <p className="text-foreground font-medium">{watch.specs.waterResistance}</p>
                  </div>
                  <div className="bg-background/10 rounded-lg p-4 border border-border">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Bracelet</p>
                    <p className="text-foreground font-medium">{watch.specs.bracelet}</p>
                  </div>
                  <div className="bg-background/10 rounded-lg p-4 border border-border">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Crystal</p>
                    <p className="text-foreground font-medium">{watch.specs.crystal}</p>
                  </div>
                </div>

                {/* CTA */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button variant="gold" size="lg" className="flex-1" asChild>
                    <Link to={`/contact?watch=${encodeURIComponent(watch.name)}`}>
                      Inquire About This Watch
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                  <Button variant="gold-outline" size="lg" asChild>
                    <Link to="/contact">
                      Book Viewing
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Badges */}
        <section className="py-12 bg-background border-t border-border">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground">Authenticity Guaranteed</h4>
                  <p className="text-sm text-muted-foreground">Every watch is verified</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center">
                  <Award className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground">2-Year Warranty</h4>
                  <p className="text-sm text-muted-foreground">Full manufacturer warranty</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground">Expert Service</h4>
                  <p className="text-sm text-muted-foreground">In-house certified watchmakers</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Watches */}
        {relatedWatches.length > 0 && (
          <section className="py-16 lg:py-20 bg-background">
            <div className="container mx-auto px-6 lg:px-12">
              <h2 className="font-heading text-3xl font-semibold mb-10">
                More from <span className="text-gold">{watch.brand}</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {relatedWatches.map((relatedWatch) => (
                  <Link
                    key={relatedWatch.id}
                    to={`/watch/${relatedWatch.slug}`}
                    className="group bg-card rounded-lg overflow-hidden border border-border hover:border-gold/50 transition-all duration-300"
                  >
                    <div className="aspect-square overflow-hidden bg-charcoal">
                      <img
                        src={relatedWatch.image}
                        alt={relatedWatch.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>
                    <div className="p-6">
                      <p className="text-gold text-xs tracking-widest uppercase mb-2">
                        {relatedWatch.brand}
                      </p>
                      <h3 className="font-heading text-lg font-medium mb-2 text-foreground group-hover:text-gold transition-colors">
                        {relatedWatch.name}
                      </h3>
                      <span className="text-foreground font-semibold">
                        {relatedWatch.price}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Back to Collections */}
        <section className="py-12 bg-charcoal border-t border-border">
          <div className="container mx-auto px-6 lg:px-12 text-center">
            <Button variant="gold-outline" size="lg" asChild>
              <Link to="/collections">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to All Collections
              </Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default WatchDetail;
