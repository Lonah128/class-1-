import ProductCard from "@/components/common/ProductCard";
import { Button } from "@/components/ui/button";
import watch1 from "@/assets/watch-1.jpg";
import watch2 from "@/assets/watch-2.jpg";
import watch3 from "@/assets/watch-3.jpg";
import watch4 from "@/assets/watch-4.jpg";
import watch5 from "@/assets/watch-5.jpg";
import watch6 from "@/assets/watch-6.jpg";
import watch7 from "@/assets/watch-7.jpg";
import watch8 from "@/assets/watch-8.jpg";

const products = [
  {
    image: watch1,
    name: "Rose Gold Chronograph",
    price: "$2,450",
    description: "Automatic movement, sapphire crystal, grey dial"
  },
  {
    image: watch2,
    name: "Minimalist Silver",
    price: "$890",
    description: "Quartz precision, mesh steel bracelet"
  },
  {
    image: watch3,
    name: "Sport Diver Pro",
    price: "$3,200",
    description: "300m water resistant, orange accents"
  },
  {
    image: watch4,
    name: "Heritage Aviator",
    price: "$1,950",
    description: "Bronze case, vintage cream dial"
  },
  {
    image: watch5,
    name: "Skeleton Tourbillon",
    price: "$8,850",
    description: "Visible movement, platinum case"
  },
  {
    image: watch6,
    name: "Diamond Elegance",
    price: "$5,200",
    description: "Mother of pearl, diamond bezel"
  },
  {
    image: watch7,
    name: "GMT Explorer",
    price: "$3,650",
    description: "Dual timezone, blue bezel insert"
  },
  {
    image: watch8,
    name: "Racing Chronograph",
    price: "$4,100",
    description: "Carbon fiber dial, titanium case"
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
