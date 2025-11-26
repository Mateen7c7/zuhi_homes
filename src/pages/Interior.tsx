import CategoryShowcase from "@/components/CategoryShowcase";
import heroImage from "@/assets/interior-hero.jpg";
import showcase1 from "@/assets/interior-showcase-1.jpg";
import showcase2 from "@/assets/interior-showcase-2.jpg";
import showcase3 from "@/assets/interior-showcase-3.jpg";
import showcase4 from "@/assets/interior-showcase-4.jpg";
import showcase5 from "@/assets/interior-showcase-5.jpg";

const Interior = () => {
  const showcaseImages = [
    { src: heroImage, alt: "Luxurious interior design showcase" },
    { src: showcase1, alt: "Modern living room interior design" },
    { src: showcase2, alt: "Contemporary bedroom interior design" },
    { src: showcase3, alt: "Open floor plan with double height ceilings" },
    { src: showcase4, alt: "Sophisticated living room with chandelier" },
    { src: showcase5, alt: "Minimalist contemporary interior design" },
  ];

  return (
    <CategoryShowcase
      title="Interior"
      description="Complete interior design solutions that transform your space into a haven of luxury and comfort"
      heroImage={heroImage}
      showcaseImages={showcaseImages}
    />
  );
};

export default Interior;
