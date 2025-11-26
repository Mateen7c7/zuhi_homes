import CategoryShowcase from "@/components/CategoryShowcase";
import heroImage from "@/assets/outdoor-hero.jpg";
import showcase1 from "@/assets/outdoor-showcase-1.jpg";
import showcase2 from "@/assets/outdoor-showcase-2.jpg";
import showcase3 from "@/assets/outdoor-showcase-3.jpg";
import showcase4 from "@/assets/outdoor-showcase-4.jpg";
import showcase5 from "@/assets/outdoor-showcase-5.jpg";

const Outdoor = () => {
  const showcaseImages = [
    { src: showcase1, alt: "Weather-resistant outdoor sofa set" },
    { src: showcase2, alt: "Elegant outdoor dining set" },
    { src: showcase3, alt: "Modern patio furniture in garden setting" },
    { src: showcase4, alt: "Luxury outdoor lounge with fire pit" },
    { src: showcase5, alt: "Covered terrace dining furniture" },
  ];

  return (
    <CategoryShowcase
      title="Outdoor Furniture"
      description="Transform your outdoor spaces with our premium weather-resistant furniture collection"
      heroImage={heroImage}
      showcaseImages={showcaseImages}
    />
  );
};

export default Outdoor;
