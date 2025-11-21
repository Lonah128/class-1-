import { Button } from "@/components/ui/button";
import { ShoppingCart, Heart } from "lucide-react";

interface ProductCardProps {
  image: string;
  name: string;
  price: string;
  description: string;
}

const ProductCard = ({ image, name, price, description }: ProductCardProps) => {
  return (
    <div className="group bg-card rounded-lg overflow-hidden shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-large)] transition-[var(--transition-smooth)]">
      <div className="relative overflow-hidden aspect-square">
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-background">
          <Heart className="w-5 h-5 text-foreground" />
        </button>
      </div>
      
      <div className="p-6">
        <h3 className="text-lg font-semibold text-card-foreground mb-1">{name}</h3>
        <p className="text-sm text-muted-foreground mb-3">{description}</p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-secondary">{price}</span>
          <Button variant="bronze" size="sm" className="gap-2">
            <ShoppingCart className="w-4 h-4" />
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
