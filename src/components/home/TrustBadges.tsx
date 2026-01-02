import { Shield, Award, Lock, Clock } from "lucide-react";

const badges = [
  {
    icon: Shield,
    title: "Authenticity Guaranteed",
    description: "Every timepiece verified by certified experts",
  },
  {
    icon: Award,
    title: "Certified Inspection",
    description: "Rigorous multi-point quality assessment",
  },
  {
    icon: Lock,
    title: "Secure Payments",
    description: "Bank-level encryption for all transactions",
  },
  {
    icon: Clock,
    title: "Lifetime Support",
    description: "Dedicated service for every purchase",
  },
];

const TrustBadges = () => {
  return (
    <section className="py-8 sm:py-10 lg:py-12 bg-charcoal border-y border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-12">
          {badges.map((badge, index) => (
            <div
              key={badge.title}
              className="flex flex-col items-center text-center group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full bg-gold/10 flex items-center justify-center mb-3 sm:mb-4 border border-gold/20 group-hover:border-gold/50 group-hover:shadow-[0_0_30px_hsl(43_50%_60%/0.2)] transition-all duration-500">
                <badge.icon className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 text-gold" />
              </div>
              <h3 className="font-heading text-xs sm:text-sm lg:text-base font-medium mb-1 sm:mb-2 text-foreground leading-tight">
                {badge.title}
              </h3>
              <p className="text-muted-foreground text-[10px] sm:text-xs lg:text-sm leading-relaxed hidden sm:block">
                {badge.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;
