import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Build mailto link with form data
    const mailtoSubject = encodeURIComponent(formData.subject || "Inquiry from Website");
    const mailtoBody = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Phone: ${formData.phone || "Not provided"}\n\n` +
      `Message:\n${formData.message}`
    );
    
    // Open email client
    window.location.href = `mailto:ravivyas14@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;
    
    toast({
      title: "Opening Email Client",
      description: "Your default email client will open with your message pre-filled.",
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero */}
        <section className="pt-6 sm:pt-8 lg:pt-16 pb-8 sm:pb-12 lg:pb-20 bg-charcoal">
          <div className="container mx-auto px-4 sm:px-6 lg:px-12">
            <div className="max-w-2xl lg:max-w-3xl">
              <p className="text-gold tracking-[0.2em] sm:tracking-[0.3em] uppercase text-[10px] sm:text-xs mb-2 sm:mb-4">
                Get in Touch
              </p>
              <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold mb-3 sm:mb-6">
                Visit Our
                <span className="block text-gold">Showroom</span>
              </h1>
              <p className="text-muted-foreground text-sm sm:text-base lg:text-lg leading-relaxed max-w-xl">
                Experience luxury in person. Book an appointment or walk in to 
                explore our curated collection of exceptional timepieces.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Grid */}
        <section className="py-10 sm:py-16 lg:py-32 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20">
              {/* Contact Form - First on mobile */}
              <div className="order-1 lg:order-2">
                <div className="bg-card rounded-xl border border-border p-5 sm:p-6 lg:p-10">
                  <h2 className="font-heading text-xl sm:text-2xl md:text-3xl font-semibold mb-2">
                    Book an Appointment
                  </h2>
                  <p className="text-muted-foreground text-sm sm:text-base mb-6 sm:mb-8">
                    Schedule a private viewing or send us an inquiry.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                    <div className="space-y-4 sm:space-y-0 sm:grid sm:grid-cols-2 sm:gap-4 lg:gap-6">
                      <div>
                        <label className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2 text-foreground">
                          Full Name *
                        </label>
                        <Input
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="John Smith"
                          required
                          className="bg-background border-border focus:border-gold h-11 sm:h-12 text-base"
                        />
                      </div>
                      <div>
                        <label className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2 text-foreground">
                          Email *
                        </label>
                        <Input
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          required
                          className="bg-background border-border focus:border-gold h-11 sm:h-12 text-base"
                        />
                      </div>
                    </div>

                    <div className="space-y-4 sm:space-y-0 sm:grid sm:grid-cols-2 sm:gap-4 lg:gap-6">
                      <div>
                        <label className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2 text-foreground">
                          Phone
                        </label>
                        <Input
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="(407) 555-1234"
                          className="bg-background border-border focus:border-gold h-11 sm:h-12 text-base"
                        />
                      </div>
                      <div>
                        <label className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2 text-foreground">
                          Subject *
                        </label>
                        <Input
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          placeholder="Private Viewing"
                          required
                          className="bg-background border-border focus:border-gold h-11 sm:h-12 text-base"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2 text-foreground">
                        Message *
                      </label>
                      <Textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your interests or the timepiece you're looking for..."
                        rows={4}
                        required
                        className="bg-background border-border focus:border-gold resize-none text-base"
                      />
                    </div>

                    <Button variant="gold" size="lg" className="w-full h-12 sm:h-14 text-base">
                      Send Message
                      <Send className="w-4 h-4 ml-2" />
                    </Button>
                  </form>
                </div>
              </div>

              {/* Contact Info */}
              <div className="order-2 lg:order-1">
                <h2 className="font-heading text-xl sm:text-2xl md:text-3xl font-semibold mb-6 sm:mb-8">
                  Contact Information
                </h2>

                <div className="space-y-5 sm:space-y-8 mb-8 sm:mb-12">
                  <div className="flex items-start gap-4 sm:gap-5">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0 border border-gold/20">
                      <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-gold" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground text-sm sm:text-base mb-0.5 sm:mb-1">Address</h3>
                      <p className="text-muted-foreground text-sm sm:text-base">
                        123 Luxury Lane<br />
                        Orlando, FL 32801
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 sm:gap-5">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0 border border-gold/20">
                      <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-gold" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground text-sm sm:text-base mb-0.5 sm:mb-1">Phone</h3>
                      <a 
                        href="tel:+14075551234" 
                        className="text-muted-foreground hover:text-gold transition-colors text-sm sm:text-base"
                      >
                        (407) 555-1234
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 sm:gap-5">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0 border border-gold/20">
                      <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-gold" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground text-sm sm:text-base mb-0.5 sm:mb-1">Email</h3>
                      <a 
                        href="mailto:ravivyas14@gmail.com" 
                        className="text-muted-foreground hover:text-gold transition-colors text-sm sm:text-base break-all"
                      >
                        ravivyas14@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 sm:gap-5">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0 border border-gold/20">
                      <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-gold" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground text-sm sm:text-base mb-0.5 sm:mb-1">Hours</h3>
                      <div className="text-muted-foreground text-sm sm:text-base space-y-0.5 sm:space-y-1">
                        <p>Monday - Friday: 10am - 7pm</p>
                        <p>Saturday: 10am - 6pm</p>
                        <p>Sunday: By Appointment Only</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Map */}
                <div className="rounded-xl overflow-hidden border border-border aspect-video sm:aspect-[4/3]">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d56041.85285747683!2d-81.42003755!3d28.5383355!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88e77afda4cc5d49%3A0x7e4b3b2a3b21c44c!2sOrlando%2C%20FL!5e0!3m2!1sen!2sus!4v1703000000000!5m2!1sen!2sus"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) grayscale(50%)" }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Orlando Luxury Watches Location"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
