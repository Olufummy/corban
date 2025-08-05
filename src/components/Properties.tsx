import { MapPin, Bed, Bath, Square, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import propertyImage from "@/assets/property-rental.jpg";

const Properties = () => {
  const properties = [
    {
      id: 1,
      title: "Modern 3-Bedroom Villa",
      location: "East Airport, Accra",
      price: "GH₵ 450,000",
      type: "For Sale",
      bedrooms: 3,
      bathrooms: 2,
      area: "150 sqm",
      image: propertyImage,
      featured: true
    },
    {
      id: 2,
      title: "Luxury Apartment",
      location: "Cantonments, Accra",
      price: "GH₵ 2,500/month",
      type: "For Rent",
      bedrooms: 2,
      bathrooms: 2,
      area: "120 sqm",
      image: propertyImage,
      featured: false
    },
    {
      id: 3,
      title: "Commercial Office Space",
      location: "Airport City, Accra",
      price: "GH₵ 5,000/month",
      type: "For Lease",
      bedrooms: 0,
      bathrooms: 2,
      area: "200 sqm",
      image: propertyImage,
      featured: false
    },
    {
      id: 4,
      title: "Executive 4-Bedroom House",
      location: "Trasacco Valley, Accra",
      price: "GH₵ 650,000",
      type: "For Sale",
      bedrooms: 4,
      bathrooms: 3,
      area: "220 sqm",
      image: propertyImage,
      featured: true
    },
    {
      id: 5,
      title: "Studio Apartment",
      location: "Osu, Accra",
      price: "GH₵ 1,200/month",
      type: "For Rent",
      bedrooms: 1,
      bathrooms: 1,
      area: "65 sqm",
      image: propertyImage,
      featured: false
    },
    {
      id: 6,
      title: "Retail Shop Space",
      location: "Oxford Street, Accra",
      price: "GH₵ 3,500/month",
      type: "For Lease",
      bedrooms: 0,
      bathrooms: 1,
      area: "85 sqm",
      image: propertyImage,
      featured: false
    }
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case "For Sale":
        return "bg-green-100 text-green-800 border-green-200";
      case "For Rent":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "For Lease":
        return "bg-purple-100 text-purple-800 border-purple-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const handleScheduleViewing = () => {
    window.open("https://wa.me/233554355922?text=Hello, I'd like to schedule a property viewing", "_blank");
  };

  return (
    <section id="properties" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center space-y-6 mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-primary">Featured Properties</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Discover our curated selection of premium properties available for sale, rent, and lease 
            across Accra's most desirable locations.
          </p>
        </div>

        {/* Property filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <Button variant="default" size="sm">All Properties</Button>
          <Button variant="outline" size="sm">For Sale</Button>
          <Button variant="outline" size="sm">For Rent</Button>
          <Button variant="outline" size="sm">For Lease</Button>
        </div>

        {/* Properties grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property) => (
            <Card key={property.id} className="border-border shadow-brand transition-smooth hover:shadow-brand-lg hover:-translate-y-1 overflow-hidden">
              <CardHeader className="p-0 relative">
                <img 
                  src={property.image} 
                  alt={property.title} 
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 left-4">
                  <Badge className={getTypeColor(property.type)}>
                    {property.type}
                  </Badge>
                </div>
                {property.featured && (
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary">Featured</Badge>
                  </div>
                )}
              </CardHeader>
              
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-primary mb-2">{property.title}</h3>
                    <div className="flex items-center text-muted-foreground mb-2">
                      <MapPin className="h-4 w-4 mr-2" />
                      <span className="text-sm">{property.location}</span>
                    </div>
                    <div className="text-2xl font-bold text-secondary">{property.price}</div>
                  </div>

                  <div className="flex justify-between text-sm text-muted-foreground border-t border-border pt-4">
                    {property.bedrooms > 0 && (
                      <div className="flex items-center">
                        <Bed className="h-4 w-4 mr-1" />
                        <span>{property.bedrooms} Bed</span>
                      </div>
                    )}
                    <div className="flex items-center">
                      <Bath className="h-4 w-4 mr-1" />
                      <span>{property.bathrooms} Bath</span>
                    </div>
                    <div className="flex items-center">
                      <Square className="h-4 w-4 mr-1" />
                      <span>{property.area}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="default" size="sm" className="flex-1">
                      View Details
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={handleScheduleViewing}
                      className="flex-1"
                    >
                      <Calendar className="h-4 w-4 mr-1" />
                      Schedule
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load more */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            View All Properties
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Properties;