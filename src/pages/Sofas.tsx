import CategoryShowcase from "@/components/CategoryShowcase";
import heroImage from "@/assets/sofa-category.jpg";
import showcase1 from "@/assets/sofa-showcase-1.jpg";
import showcase2 from "@/assets/sofa-showcase-2.jpg";
import showcase3 from "@/assets/sofa-showcase-3.jpg";
import showcase4 from "@/assets/sofa-showcase-4.jpg";
import showcase5 from "@/assets/sofa-showcase-5.jpg";

const Sofas = () => {
  const showcaseImages = [
    { src: showcase1, alt: "Modern luxury sofa collection" },
    { src: showcase2, alt: "Premium velvet sectional sofa" },
    { src: showcase3, alt: "Contemporary sectional sofa with ottoman" },
    { src: showcase4, alt: "Elegant velvet sectional in upscale interior" },
    { src: showcase5, alt: "Minimalist L-shaped leather sofa" },
  ];

  return (
    <CategoryShowcase
      title="Sofas"
      description="Discover our exquisite collection of sofas that blend luxurious comfort with timeless design"
      heroImage={heroImage}
      showcaseImages={showcaseImages}
    />
  );
};

export default Sofas;
