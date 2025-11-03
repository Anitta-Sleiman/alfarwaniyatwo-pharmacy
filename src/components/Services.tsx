import { ShoppingBag, Truck, FileText, Sparkles, Headphones, Package } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Enjoy same-day and temperature-controlled delivery to ensure your products arrive safely and on time.",
  },
  {
    icon: Sparkles,
    title: "Health & Beauty Store",
    description: "Explore a curated range of skincare, baby care, supplements, and wellness products.",
  },
  {
    icon: Headphones,
    title: "Customer Care",
    description: "Our expert team is available to guide you with product advice, refill assistance, and health tips.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 lg:py-32 bg-gradient-to-b from-background to-primary-lighter/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-primary mb-4">OUR SERVICES</span>
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-6">
            Beyond Just a{" "}
            <span className="text-primary">Pharmacy</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We're your trusted health and wellness partner. Our services are designed to make your care journey simple, safe, and personalized.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg group"
              >
                <CardContent className="p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <Icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
