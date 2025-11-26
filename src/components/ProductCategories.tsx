import { Link } from "react-router-dom";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

// Sofa images
import sofaImage from "@/assets/sofa-category.jpg";
import sofaShowcase1 from "@/assets/sofa-showcase-1.jpg";
import sofaShowcase2 from "@/assets/sofa-showcase-2.jpg";

// Bed images
import bedImage from "@/assets/bed-category.jpg";
import bedShowcase1 from "@/assets/bed-showcase-1.jpg";
import bedShowcase2 from "@/assets/bed-showcase-2.jpg";

// Dining images
import diningHero from "@/assets/dining-hero.jpg";
import diningShowcase1 from "@/assets/dining-showcase-1.jpg";
import diningShowcase2 from "@/assets/dining-showcase-2.jpg";

// Office images
import officeHero from "@/assets/office-hero.jpg";
import officeShowcase1 from "@/assets/office-showcase-1.jpg";
import officeShowcase2 from "@/assets/office-showcase-2.jpg";

// Outdoor images
import outdoorHero from "@/assets/outdoor-hero.jpg";
import outdoorShowcase1 from "@/assets/outdoor-showcase-1.jpg";
import outdoorShowcase2 from "@/assets/outdoor-showcase-2.jpg";

// Recliner images
import reclinerHero from "@/assets/recliner-hero.jpg";
import reclinerShowcase1 from "@/assets/recliner-showcase-1.jpg";
import reclinerShowcase2 from "@/assets/recliner-showcase-2.jpg";

// Interior and Maharaj images
import interiorHero from "@/assets/interior-hero.jpg";
import interiorShowcase1 from "@/assets/interior-showcase-1.jpg";
import interiorShowcase2 from "@/assets/interior-showcase-2.jpg";
import interiorShowcase3 from "@/assets/interior-showcase-3.jpg";
import interiorShowcase4 from "@/assets/interior-showcase-4.jpg";
import interiorShowcase5 from "@/assets/interior-showcase-5.jpg";
import maharajHero from "@/assets/maharaj-hero.jpg";
import maharajShowcase1 from "@/assets/maharaj-showcase-1.jpg";
import maharajShowcase2 from "@/assets/maharaj-showcase-2.jpg";
import maharajShowcase3 from "@/assets/maharaj-showcase-3.jpg";
import maharajShowcase4 from "@/assets/maharaj-showcase-4.jpg";
import maharajShowcase5 from "@/assets/maharaj-showcase-5.jpg";


const categories = [
  {
    title: "Sofas",
    description: "Luxurious comfort meets timeless design",
    images: [sofaImage, sofaShowcase1, sofaShowcase2],
    path: "/sofas",
  },
  {
    title: "Beds",
    description: "Rest in style with our premium collection",
    images: [bedImage, bedShowcase1, bedShowcase2],
    path: "/beds",
  },
  {
    title: "Dining",
    description: "Transform meals into memorable moments",
    images: [diningHero, diningShowcase1, diningShowcase2],
    path: "/dining",
  },
  {
    title: "Office",
    description: "Professional elegance for your workspace",
    images: [officeHero, officeShowcase1, officeShowcase2],
    path: "/office",
  },
  {
    title: "Outdoor",
    description: "Bring comfort to your outdoor spaces",
    images: [outdoorHero, outdoorShowcase1, outdoorShowcase2],
    path: "/outdoor",
  },
  {
    title: "Recliners",
    description: "Ultimate relaxation and comfort",
    images: [reclinerHero, reclinerShowcase1, reclinerShowcase2],
    path: "/recliners",
  },
  {
    title: "Interior",
    description: "Complete interior design solutions",
    images: [interiorHero, interiorShowcase1, interiorShowcase2, interiorShowcase3, interiorShowcase4, interiorShowcase5],
    path: "/interior",
  },
  {
    title: "Maharaj",
    description: "Royal craftsmanship and luxury",
    images: [maharajHero, maharajShowcase1, maharajShowcase2, maharajShowcase3, maharajShowcase4, maharajShowcase5],
    path: "/maharaj",
  },
];

const ProductCategories = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Our Collection
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our carefully curated furniture pieces designed to bring elegance and comfort to every corner of your home
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {categories.map((category, index) => (
            <div
              key={category.title}
              className="group animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <Carousel className="mb-4 hover-lift">
                <CarouselContent>
                  {category.images.map((image, imgIndex) => (
                    <CarouselItem key={imgIndex}>
                      <Link to={category.path}>
                        <div className="relative overflow-hidden rounded-2xl aspect-square shadow-lg">
                          <img
                            src={image}
                            alt={`${category.title} ${imgIndex + 1}`}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </div>
                      </Link>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="left-2" />
                <CarouselNext className="right-2" />
              </Carousel>
              <Link to={category.path}>
                <h3 className="text-2xl font-serif font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {category.title}
                </h3>
                <p className="text-muted-foreground">
                  {category.description}
                </p>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductCategories;
