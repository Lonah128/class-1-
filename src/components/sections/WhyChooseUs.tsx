import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import craftsmanshipImage from "@/assets/craftsmanship.jpg";

const reasons = [
  "Hand-assembled by master watchmakers",
  "Swiss-grade automatic movements",
  "Sapphire crystal with anti-reflective coating",
  "Water-resistant up to 100 meters",
  "Premium Italian leather straps",
  "Certified quality control process"
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="order-2 lg:order-1">
            <div className="relative rounded-lg overflow-hidden shadow-[var(--shadow-large)]">
              <img 
                src={craftsmanshipImage} 
                alt="Watch craftsmanship and assembly" 
                className="w-full h-[400px] md:h-[500px] object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-4">
                Why Choose Your Next<br />
                <span className="text-secondary">Timepiece From Us</span>
              </h2>
              <p className="text-muted-foreground mb-8 text-lg">
                We blend centuries-old horological traditions with cutting-edge innovation to create watches that stand the test of time.
              </p>

              <div className="space-y-4 mb-8">
                {reasons.map((reason, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-4 h-4 text-secondary-foreground" />
                    </div>
                    <p className="text-foreground">{reason}</p>
                  </div>
                ))}
              </div>

              <Button variant="hero" size="lg">
                Discover Our Story
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
