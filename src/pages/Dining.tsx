import CategoryShowcase from "@/components/CategoryShowcase";
import heroImage from "@/assets/dining-hero.jpg";
import showcase1 from "@/assets/dining-showcase-1.jpg";
import showcase2 from "@/assets/dining-showcase-2.jpg";
import showcase3 from "@/assets/dining-showcase-3.jpg";
import showcase4 from "@/assets/dining-showcase-4.jpg";
import showcase5 from "@/assets/dining-showcase-5.jpg";

const Dining = () => {
  const showcaseImages = [
    { src: showcase1, alt: "Elegant dining table set" },
    { src: showcase2, alt: "Luxury marble top dining table" },
    { src: showcase3, alt: "Modern dining set with sculptural base" },
    { src: showcase4, alt: "Formal dining room with crystal chandelier" },
    { src: showcase5, alt: "Contemporary minimalist dining table" },
  ];

  return (
    <CategoryShowcase
      title="Dining"
      description="Create memorable dining experiences with our elegant tables and chairs designed for style and comfort"
      heroImage={heroImage}
      showcaseImages={showcaseImages}
    />
  );
};

export default Dining;
