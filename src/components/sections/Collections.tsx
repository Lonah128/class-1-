import watch1 from "@/assets/watch-1.jpg";
import watch2 from "@/assets/watch-2.jpg";
import watch3 from "@/assets/watch-3.jpg";
import watch4 from "@/assets/watch-4.jpg";

const collections = [
  {
    image: watch1,
    title: "Classic",
    description: "Timeless elegance"
  },
  {
    image: watch2,
    title: "Minimal",
    description: "Modern simplicity"
  },
  {
    image: watch3,
    title: "Sport",
    description: "Performance driven"
  },
  {
    image: watch4,
    title: "Vintage",
    description: "Heritage inspired"
  }
];

const Collections = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-4">
            Shop by <span className="text-secondary">Style</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From classic dress watches to rugged sports chronographs, find the perfect timepiece for every occasion
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {collections.map((collection, index) => (
            <div 
              key={index} 
              className="group relative overflow-hidden rounded-lg shadow-[var(--shadow-medium)] cursor-pointer transition-[var(--transition-smooth)] hover:shadow-[var(--shadow-large)]"
            >
              <div className="aspect-square overflow-hidden">
                <img 
                  src={collection.image} 
                  alt={`${collection.title} collection watches`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6 text-center">
                  <h3 className="text-xl font-serif font-bold text-primary-foreground mb-1">
                    {collection.title}
                  </h3>
                  <p className="text-sm text-primary-foreground/90">{collection.description}</p>
                </div>
              </div>
              <div className="absolute bottom-4 left-0 right-0 text-center opacity-100 group-hover:opacity-0 transition-opacity duration-300">
                <h3 className="text-lg font-serif font-bold text-background drop-shadow-lg">
                  {collection.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Collections;
