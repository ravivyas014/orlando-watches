import { Link } from "react-router-dom";
import { MapPin, Phone, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const LocationSection = () => {
  return (
    <section className="py-10 sm:py-12 lg:py-16 bg-charcoal">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-center">
          {/* Map / Image */}
          <div className="relative rounded-xl overflow-hidden aspect-video sm:aspect-[4/3] lg:aspect-square">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d56041.85285747683!2d-81.42003755!3d28.5383355!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88e77afda4cc5d49%3A0x7e4b3b2a3b21c44c!2sOrlando%2C%20FL!5e0!3m2!1sen!2sus!4v1703000000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) grayscale(50%)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Orlando Luxury Watches Location"
              className="absolute inset-0"
            />
            <div className="absolute inset-0 border-2 border-gold/20 rounded-xl pointer-events-none" />
          </div>

          {/* Info */}
          <div>
            <p className="text-gold tracking-[0.2em] sm:tracking-[0.3em] uppercase text-[10px] sm:text-xs mb-2 sm:mb-4">
              Visit Our Showroom
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold mb-4 sm:mb-6">
              Experience Luxury
              <span className="block text-gold">In Person</span>
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base lg:text-lg leading-relaxed mb-6 sm:mb-10">
              Step into our elegant Orlando showroom and experience the world's 
              finest timepieces firsthand. Our expert consultants are ready to 
              guide you through our curated collection.
            </p>

            {/* Contact Details */}
            <div className="space-y-4 sm:space-y-6 mb-6 sm:mb-10">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0 border border-gold/20">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-gold" />
                </div>
                <div>
                  <p className="font-medium text-foreground text-sm sm:text-base">Address</p>
                  <p className="text-muted-foreground text-sm">123 Luxury Lane, Orlando, FL 32801</p>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0 border border-gold/20">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-gold" />
                </div>
                <div>
                  <p className="font-medium text-foreground text-sm sm:text-base">Phone</p>
                  <a href="tel:+14075551234" className="text-muted-foreground hover:text-gold transition-colors text-sm">
                    (407) 555-1234
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0 border border-gold/20">
                  <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-gold" />
                </div>
                <div>
                  <p className="font-medium text-foreground text-sm sm:text-base">Hours</p>
                  <p className="text-muted-foreground text-sm">Mon-Fri 10am-7pm • Sat 10am-6pm</p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Button variant="gold" size="lg" className="w-full sm:w-auto" asChild>
                <Link to="/contact">
                  Book Appointment
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button variant="gold-outline" size="lg" className="w-full sm:w-auto" asChild>
                <a href="tel:+14075551234">Call Now</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
