import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const services = [
    "Home Construction",
    "Property Sales",
    "Property Rentals", 
    "Architectural Design",
    "Interior Finishing",
    "Property Management"
  ];

  const quickLinks = [
    "About Us",
    "Services", 
    "Properties",
    "Contact",
    "Privacy Policy",
    "Terms of Service"
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold mb-2">THE CORBAN</h3>
              <p className="text-lg text-primary-foreground/80">Homes & Construction</p>
            </div>
            <p className="text-primary-foreground/80 leading-relaxed">
              Building communities and transforming lives through quality construction, 
              innovative design, and exceptional service across Ghana.
            </p>
            <Button 
              variant="secondary" 
              className="w-full"
              onClick={() => window.open("https://wa.me/233554355922", "_blank")}
            >
              <MessageCircle className="h-4 w-4 mr-2" />
              WhatsApp Us
            </Button>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6">Our Services</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a 
                    href="#services" 
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-smooth"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-smooth"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-secondary mt-1 flex-shrink-0" />
                <div>
                  <p className="text-primary-foreground/80">
                    East Airport, Accra<br />
                    Ghana
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-secondary flex-shrink-0" />
                <a 
                  href="tel:+233554355922"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-smooth"
                >
                  +233 554 355 922
                </a>
              </div>
              
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-secondary flex-shrink-0" />
                <a 
                  href="mailto:ceo@thecorbangroupltd.co.uk"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-smooth break-all"
                >
                  ceo@thecorbangroupltd.co.uk
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-primary-foreground/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-primary-foreground/80 text-center md:text-left">
              © {currentYear} The CORBAN Homes and Construction Ltd. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-smooth">
                Privacy Policy
              </a>
              <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-smooth">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;