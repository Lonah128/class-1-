import { Shield, Award, Truck, Clock } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "5-Year Warranty",
    description: "Every timepiece comes with comprehensive coverage"
  },
  {
    icon: Award,
    title: "Swiss Quality",
    description: "Precision craftsmanship in every detail"
  },
  {
    icon: Truck,
    title: "Free Shipping",
    description: "Complimentary worldwide delivery"
  },
  {
    icon: Clock,
    title: "Lifetime Service",
    description: "Expert maintenance and repairs"
  }
];

const Features = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center text-center group transition-[var(--transition-smooth)] hover:-translate-y-2"
            >
              <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center mb-4 group-hover:bg-secondary/30 transition-[var(--transition-smooth)]">
                <feature.icon className="w-8 h-8 text-secondary-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
