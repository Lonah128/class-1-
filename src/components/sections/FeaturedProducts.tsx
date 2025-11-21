import ProductCard from "@/components/common/ProductCard";
import { Button } from "@/components/ui/button";
import watch1 from "@/assets/watch-1.jpg";
import watch2 from "@/assets/watch-2.jpg";
import watch3 from "@/assets/watch-3.jpg";
import watch4 from "@/assets/watch-4.jpg";

const products = [
  {
    image: watch1,
    name: "Chronograph Elite",
    price: "$2,450",
    description: "Automatic movement, sapphire crystal"
  },
  {
    image: watch2,
    name: "Minimalist Rose",
    price: "$890",
    description: "Quartz precision, Italian leather"
  },
  {
    image: watch3,
    name: "Sport Titanium",
    price: "$3,200",
    description: "Dive-ready, ceramic bezel"
  },
  {
    image: watch4,
    name: "Heritage Pilot",
    price: "$1,950",
    description: "Vintage design, modern movement"
  },
  {
    image: watch1,
    name: "GMT Master",
    price: "$2,850",
    description: "Dual time zone, 200m water resistant"
  },
  {
    image: watch2,
    name: "Elegance Classic",
    price: "$1,200",
    description: "Dress watch, ultra-slim profile"
  },
  {
    image: watch3,
    name: "Racing Chrono",
    price: "$3,650",
    description: "Tachymeter, carbon fiber dial"
  },
  {
    image: watch4,
    name: "Bronze Aviator",
    price: "$2,100",
    description: "Patina finish, luminous hands"
  }
];

const FeaturedProducts = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-4">
            The Best <span className="text-secondary">Timepieces</span><br />
            Handcrafted At Our Atelier
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Each watch is meticulously assembled by skilled artisans, ensuring the highest standards of Swiss watchmaking
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-12">
          {products.map((product, index) => (
            <ProductCard key={index} {...product} />
          ))}
        </div>

        <div className="text-center">
          <Button variant="hero" size="lg">
            View All Watches
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
