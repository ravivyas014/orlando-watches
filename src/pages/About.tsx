import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Link } from "react-router-dom";
import { ArrowRight, Award, Users, Clock, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroWatch from "@/assets/hero-watch.jpg";

const stats = [
  { value: "15+", label: "Years Experience" },
  { value: "2,500+", label: "Watches Sold" },
  { value: "500+", label: "Happy Clients" },
  { value: "100%", label: "Authenticated" },
];

const values = [
  {
    icon: Award,
    title: "Authenticity First",
    description:
      "Every timepiece undergoes rigorous authentication by our team of certified watchmakers and industry experts.",
  },
  {
    icon: Users,
    title: "Client Partnership",
    description:
      "We build lasting relationships with our clients, serving as trusted advisors in their horological journey.",
  },
  {
    icon: Clock,
    title: "Timeless Excellence",
    description:
      "We curate only the finest watches that represent the pinnacle of craftsmanship and enduring value.",
  },
  {
    icon: Target,
    title: "Precision Service",
    description:
      "From acquisition to after-sale care, we deliver meticulous attention to every detail of your experience.",
  },
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero */}
        <section className="pt-6 sm:pt-8 lg:pt-16 pb-12 sm:pb-16 lg:pb-32 bg-charcoal relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <img
              src={heroWatch}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
          <div className="container mx-auto px-4 sm:px-6 lg:px-12 relative">
            <div className="max-w-2xl lg:max-w-3xl">
              <p className="text-gold tracking-[0.2em] sm:tracking-[0.3em] uppercase text-[10px] sm:text-xs mb-2 sm:mb-4">
                Our Story
              </p>
              <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold mb-4 sm:mb-6">
                A Legacy of
                <span className="block text-gold">Excellence</span>
              </h1>
              <p className="text-muted-foreground text-sm sm:text-base lg:text-lg leading-relaxed">
                Since 2010, Orlando Luxury Watches has been Florida's premier 
                destination for discerning collectors and enthusiasts seeking 
                authentic luxury timepieces.
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-10 sm:py-12 lg:py-16 bg-background border-b border-border">
          <div className="container mx-auto px-4 sm:px-6 lg:px-12">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-12">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-gold mb-1 sm:mb-2">
                    {stat.value}
                  </p>
                  <p className="text-muted-foreground text-xs sm:text-sm tracking-wide uppercase">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Story */}
        <section className="py-12 sm:py-16 lg:py-32 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-center">
              <div className="order-2 lg:order-1">
                <p className="text-gold tracking-[0.2em] sm:tracking-[0.3em] uppercase text-[10px] sm:text-xs mb-2 sm:mb-4">
                  The Beginning
                </p>
                <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-semibold mb-4 sm:mb-6">
                  Founded on Passion
                </h2>
                <div className="space-y-4 sm:space-y-6 text-muted-foreground text-sm sm:text-base leading-relaxed">
                  <p>
                    Orlando Luxury Watches was born from a profound appreciation 
                    for horological excellence. Our founder, a lifelong collector 
                    and enthusiast, envisioned a destination where fellow 
                    connoisseurs could discover exceptional timepieces in an 
                    environment befitting their artistry.
                  </p>
                  <p>
                    What began as a private collection has evolved into Central 
                    Florida's most respected luxury watch destination. Our intimate 
                    showroom offers an unparalleled selection of authenticated 
                    timepieces from the world's most prestigious manufacturers.
                  </p>
                  <p>
                    Today, we continue to uphold the values that have defined our 
                    success: unwavering authenticity, exceptional service, and a 
                    deep respect for the art of watchmaking.
                  </p>
                </div>
              </div>
              <div className="relative order-1 lg:order-2">
                <div className="aspect-[4/3] sm:aspect-[4/5] rounded-xl overflow-hidden border border-gold/20">
                  <img
                    src={heroWatch}
                    alt="Luxury timepiece"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 w-24 h-24 sm:w-32 sm:h-32 bg-gold/10 rounded-xl border border-gold/20 flex items-center justify-center">
                  <p className="text-center">
                    <span className="block font-heading text-2xl sm:text-3xl font-semibold text-gold">15</span>
                    <span className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wide">Years</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-12 sm:py-16 lg:py-32 bg-charcoal">
          <div className="container mx-auto px-4 sm:px-6 lg:px-12">
            <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 lg:mb-16">
              <p className="text-gold tracking-[0.2em] sm:tracking-[0.3em] uppercase text-[10px] sm:text-xs mb-2 sm:mb-4">
                Our Philosophy
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold">
                Guiding Principles
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 lg:gap-12">
              {values.map((value, index) => (
                <div
                  key={value.title}
                  className="group p-5 sm:p-6 lg:p-10 rounded-xl bg-gradient-to-br from-charcoal-light to-background border border-border hover:border-gold/30 transition-all duration-500"
                >
                  <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0 border border-gold/20 group-hover:border-gold/50 transition-all duration-500">
                      <value.icon className="w-5 h-5 sm:w-6 sm:h-6 text-gold" />
                    </div>
                    <div>
                      <h3 className="font-heading text-lg sm:text-xl font-medium mb-2 sm:mb-3 text-foreground">
                        {value.title}
                      </h3>
                      <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                        {value.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 sm:py-16 lg:py-32 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-12 text-center">
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold mb-4 sm:mb-6">
              Begin Your Journey
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base lg:text-lg mb-8 sm:mb-10 max-w-xl mx-auto">
              Visit our Orlando showroom and experience the world of luxury 
              horology. Our expert team awaits to guide your discovery.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <Button variant="gold" size="lg" className="w-full sm:w-auto" asChild>
                <Link to="/contact">
                  Book Appointment
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button variant="gold-outline" size="lg" className="w-full sm:w-auto" asChild>
                <Link to="/collections">View Collection</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
