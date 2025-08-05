import { Home, Building2, Palette, Wrench, Key, FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import constructionImage from "@/assets/construction-services.jpg";
import designImage from "@/assets/design-services.jpg";

const Services = () => {
  const services = [
    {
      icon: Home,
      title: "Home Construction",
      description: "Residential and commercial construction with modern designs and quality materials.",
      features: ["Custom Designs", "Quality Materials", "Timely Delivery", "Warranty Included"]
    },
    {
      icon: Key,
      title: "Property Rentals & Sales",
      description: "Find your perfect home or investment property with our extensive portfolio.",
      features: ["Prime Locations", "Competitive Prices", "Legal Support", "Property Tours"]
    },
    {
      icon: Palette,
      title: "Architectural Design",
      description: "3D visualization and architectural planning tailored to your vision.",
      features: ["3D Modeling", "Floor Plans", "Interior Design", "Landscape Design"]
    },
    {
      icon: Wrench,
      title: "Interior Finishing",
      description: "Complete interior solutions from flooring to fixtures and everything in between.",
      features: ["Modern Finishes", "Custom Furniture", "Lighting Solutions", "Space Planning"]
    },
    {
      icon: Building2,
      title: "Property Management",
      description: "Comprehensive property management services for landlords and investors.",
      features: ["Tenant Screening", "Maintenance", "Rent Collection", "Regular Inspections"]
    },
    {
      icon: FileText,
      title: "Project Consultation",
      description: "Expert advice and consultation for your construction and real estate projects.",
      features: ["Site Analysis", "Cost Estimation", "Project Planning", "Permit Assistance"]
    }
  ];

  return (
    <section id="services" className="py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center space-y-6 mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-primary">Our Services</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            From concept to completion, we provide comprehensive real estate and construction 
            services to bring your vision to life.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <Card key={index} className="border-border shadow-brand transition-smooth hover:shadow-brand-lg hover:-translate-y-1">
              <CardHeader>
                <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle className="text-xl text-primary">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm">
                      <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Featured services */}
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <img 
              src={constructionImage} 
              alt="Construction services" 
              className="w-full h-64 object-cover rounded-2xl shadow-brand"
            />
            <div>
              <h3 className="text-2xl font-bold text-primary mb-4">Construction Excellence</h3>
              <p className="text-muted-foreground leading-relaxed">
                Our construction team brings decades of experience in building homes and commercial 
                properties that stand the test of time. We use only the finest materials and 
                latest construction techniques.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <img 
              src={designImage} 
              alt="Design services" 
              className="w-full h-64 object-cover rounded-2xl shadow-brand"
            />
            <div>
              <h3 className="text-2xl font-bold text-primary mb-4">Design Innovation</h3>
              <p className="text-muted-foreground leading-relaxed">
                From initial concept to detailed 3D visualization, our design team creates 
                spaces that are both beautiful and functional. Every project is tailored 
                to your unique needs and lifestyle.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <Button size="lg" className="text-lg px-8 py-6 shadow-brand">
            Request Consultation
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;