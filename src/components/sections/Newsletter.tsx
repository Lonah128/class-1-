import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import newsletterBg from "@/assets/newsletter-bg.jpg";

const Newsletter = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-2xl overflow-hidden shadow-[var(--shadow-large)]">
          {/* Background */}
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${newsletterBg})` }}
          >
            <div className="absolute inset-0 bg-primary/90" />
          </div>

          {/* Content */}
          <div className="relative py-16 px-6 md:px-12 lg:px-16">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-foreground mb-4">
                Get latest discounts<br />
                <span className="text-secondary">on your email</span>
              </h2>
              <p className="text-primary-foreground/90 mb-8 text-lg">
                Subscribe to receive exclusive offers, new collection launches, and horological insights from our master watchmakers.
              </p>

              <form className="flex flex-col sm:flex-row gap-3 max-w-md">
                <Input 
                  type="email" 
                  placeholder="Enter your email address"
                  className="bg-background/90 backdrop-blur-sm border-none h-12 text-foreground placeholder:text-muted-foreground"
                />
                <Button variant="bronze" size="lg" type="submit" className="sm:w-auto whitespace-nowrap">
                  Subscribe Now
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
