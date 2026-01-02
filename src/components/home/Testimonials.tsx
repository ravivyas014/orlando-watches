import { useState } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Michael Thompson",
    title: "CEO, Thompson Enterprises",
    content:
      "The team at Orlando Luxury Watches provided an exceptional experience. Their expertise and attention to detail helped me find the perfect Patek Philippe for my collection. Outstanding service from start to finish.",
    rating: 5,
  },
  {
    id: 2,
    name: "Sarah Mitchell",
    title: "Real Estate Executive",
    content:
      "I've purchased several timepieces from Orlando Luxury Watches over the years. Their authentication process and after-sale service are unmatched. They truly understand luxury.",
    rating: 5,
  },
  {
    id: 3,
    name: "David Chen",
    title: "Private Collector",
    content:
      "As a serious collector, I appreciate their knowledge and access to rare pieces. The showroom experience is world-class, and their team treats every client like royalty.",
    rating: 5,
  },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-10 sm:py-12 lg:py-16 bg-background relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] bg-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 relative">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12 lg:mb-16">
          <p className="text-gold tracking-[0.2em] sm:tracking-[0.3em] uppercase text-[10px] sm:text-xs mb-2 sm:mb-4">
            Client Stories
          </p>
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold">
            Trusted by Collectors
          </h2>
        </div>

        {/* Testimonial Carousel */}
        <div className="max-w-3xl lg:max-w-4xl mx-auto">
          <div className="relative">
            {/* Quote Icon - Hidden on mobile */}
            <Quote className="hidden sm:block absolute -top-4 left-0 w-12 h-12 lg:w-16 lg:h-16 text-gold/20" />

            {/* Content */}
            <div className="text-center px-2 sm:px-8 lg:px-16">
              {/* Stars */}
              <div className="flex items-center justify-center gap-0.5 sm:gap-1 mb-6 sm:mb-8">
                {[...Array(testimonials[current].rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-gold text-gold" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="font-heading text-base sm:text-xl md:text-2xl lg:text-3xl font-normal leading-relaxed mb-6 sm:mb-8 lg:mb-10 text-foreground">
                "{testimonials[current].content}"
              </blockquote>

              {/* Author */}
              <div>
                <p className="font-heading text-base sm:text-lg font-medium text-gold">
                  {testimonials[current].name}
                </p>
                <p className="text-muted-foreground text-xs sm:text-sm mt-0.5 sm:mt-1">
                  {testimonials[current].title}
                </p>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 sm:gap-6 mt-8 sm:mt-10 lg:mt-12">
              <button
                onClick={prev}
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-border flex items-center justify-center hover:border-gold hover:text-gold transition-all duration-300 active:scale-95"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>

              {/* Dots */}
              <div className="flex items-center gap-2 sm:gap-3">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrent(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === current
                        ? "bg-gold w-6 sm:w-8"
                        : "bg-border hover:bg-muted-foreground w-2"
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-border flex items-center justify-center hover:border-gold hover:text-gold transition-all duration-300 active:scale-95"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
