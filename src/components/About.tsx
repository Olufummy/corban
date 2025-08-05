import { Building, Users, Award, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  const features = [
    {
      icon: Building,
      title: "Quality Construction",
      description: "Modern infrastructure development with attention to detail and quality materials."
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Experienced professionals dedicated to bringing your vision to life."
    },
    {
      icon: Award,
      title: "Proven Excellence",
      description: "Track record of successful projects across residential and commercial sectors."
    },
    {
      icon: MapPin,
      title: "Local Expertise",
      description: "Deep understanding of Ghanaian real estate market and building standards."
    }
  ];

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center space-y-6 mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-primary">About The CORBAN</h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Building communities and transforming lives through quality construction and design
            </p>
          </div>

          {/* Main content */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-primary">Our Story</h3>
              <p className="text-muted-foreground leading-relaxed">
                The CORBAN Homes and Construction Ltd is a modern real estate and infrastructure 
                development firm headquartered in East Airport, Accra. With a passion for quality 
                construction and intentional design, we focus on creating homes and commercial 
                spaces that stand the test of time.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our services span residential and commercial developments, architectural design, 
                interior finishing, property management, and consultancy. Our goal is to transform 
                spaces, build communities, and improve lives one project at a time.
              </p>
            </div>

            <div className="bg-card p-8 rounded-2xl shadow-brand border border-border">
              <h4 className="text-xl font-bold text-primary mb-4">Company Info</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Founded</span>
                  <span className="font-medium">2020</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Location</span>
                  <span className="font-medium">East Airport, Accra</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Speciality</span>
                  <span className="font-medium">Real Estate & Construction</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Team Size</span>
                  <span className="font-medium">25+ Professionals</span>
                </div>
              </div>
            </div>
          </div>

          {/* Features grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="border-border shadow-brand transition-smooth hover:shadow-brand-lg">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="h-6 w-6 text-secondary" />
                  </div>
                  <h5 className="font-bold text-primary mb-2">{feature.title}</h5>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;