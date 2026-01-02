import { MapPin, Search, Shield, Wrench } from "lucide-react";

const features = [
  {
    icon: MapPin,
    title: "Orlando Showroom",
    description:
      "Visit our elegant showroom in the heart of Orlando. Experience each timepiece in person with our expert consultants.",
  },
  {
    icon: Search,
    title: "Expert Sourcing",
    description:
      "Our network of trusted sources worldwide ensures we acquire only the finest authenticated luxury watches.",
  },
  {
    icon: Shield,
    title: "Comprehensive Warranty",
    description:
      "Every purchase includes our exclusive warranty program, providing peace of mind for your investment.",
  },
  {
    icon: Wrench,
    title: "In-House Service",
    description:
      "Our certified watchmakers provide maintenance, repairs, and restoration services on-site.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-10 sm:py-12 lg:py-16 bg-charcoal">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 lg:mb-16">
          <p className="text-gold tracking-[0.2em] sm:tracking-[0.3em] uppercase text-[10px] sm:text-xs mb-2 sm:mb-4">
            The Orlando Difference
          </p>
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold mb-4 sm:mb-6">
            Why Choose Us
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base lg:text-lg leading-relaxed px-4">
            More than a retailer—we're your trusted partner in luxury horology, 
            committed to excellence in every interaction.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 lg:gap-12">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group p-5 sm:p-6 lg:p-10 rounded-xl bg-gradient-to-br from-charcoal-light to-background border border-border hover:border-gold/30 transition-all duration-500"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0 border border-gold/20 group-hover:border-gold/50 group-hover:shadow-[0_0_20px_hsl(43_50%_60%/0.15)] transition-all duration-500">
                  <feature.icon className="w-5 h-5 sm:w-6 sm:h-6 text-gold" />
                </div>
                <div>
                  <h3 className="font-heading text-lg sm:text-xl font-medium mb-2 sm:mb-3 text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
