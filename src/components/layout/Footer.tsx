import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-charcoal border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 py-10 sm:py-12 lg:py-20">
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-8">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-4 sm:mb-6">
              <img 
                alt="Orlando Luxury Watches" 
                className="h-10 sm:h-14 w-auto" 
                src="/lovable-uploads/8d8ee018-76e3-4e7d-9cd7-a19f8bc44ff8.png" 
              />
            </Link>
            <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed max-w-xs">
              Florida's premier destination for authentic luxury timepieces. 
              Experience excellence in every detail.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-base sm:text-lg mb-4 sm:mb-6 text-foreground">Explore</h4>
            <ul className="space-y-2.5 sm:space-y-4">
              {["Collections", "About Us", "Contact", "Book Appointment"].map(item => (
                <li key={item}>
                  <Link 
                    to={`/${item.toLowerCase().replace(" ", "-")}`} 
                    className="text-muted-foreground hover:text-gold transition-colors duration-300 text-xs sm:text-sm tracking-wide"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-base sm:text-lg mb-4 sm:mb-6 text-foreground">Contact</h4>
            <ul className="space-y-3 sm:space-y-4">
              <li className="flex items-start gap-2 sm:gap-3">
                <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold mt-0.5 flex-shrink-0" />
                <span className="text-muted-foreground text-xs sm:text-sm">
                  123 Luxury Lane<br />
                  Orlando, FL 32801
                </span>
              </li>
              <li className="flex items-center gap-2 sm:gap-3">
                <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold flex-shrink-0" />
                <a href="tel:+14075551234" className="text-muted-foreground hover:text-gold transition-colors text-xs sm:text-sm">
                  (407) 555-1234
                </a>
              </li>
              <li className="flex items-center gap-2 sm:gap-3">
                <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold flex-shrink-0" />
                <a href="mailto:info@orlandoluxury.com" className="text-muted-foreground hover:text-gold transition-colors text-xs sm:text-sm break-all">
                  info@orlandoluxury.com
                </a>
              </li>
            </ul>
          </div>

          {/* Hours & Social */}
          <div>
            <h4 className="font-heading text-base sm:text-lg mb-4 sm:mb-6 text-foreground">Hours</h4>
            <ul className="space-y-1.5 sm:space-y-2 mb-6 sm:mb-8">
              <li className="text-muted-foreground text-xs sm:text-sm">Mon - Fri: 10am - 7pm</li>
              <li className="text-muted-foreground text-xs sm:text-sm">Saturday: 10am - 6pm</li>
              <li className="text-muted-foreground text-xs sm:text-sm">Sunday: By Appointment</li>
            </ul>
            <div className="flex items-center gap-3 sm:gap-4">
              <a 
                href="#" 
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-border flex items-center justify-center hover:border-gold hover:text-gold transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="#" 
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-border flex items-center justify-center hover:border-gold hover:text-gold transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 sm:mt-12 lg:mt-16 pt-6 sm:pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-[10px] sm:text-xs tracking-wide text-center sm:text-left">
            © 2025 Orlando Luxury Watches. All rights reserved.
          </p>
          <div className="flex items-center gap-4 sm:gap-6">
            <a href="#" className="text-muted-foreground hover:text-gold text-[10px] sm:text-xs tracking-wide transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-muted-foreground hover:text-gold text-[10px] sm:text-xs tracking-wide transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
