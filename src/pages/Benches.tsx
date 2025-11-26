import CategoryShowcase from "@/components/CategoryShowcase";
import heroImage from "@/assets/bench-category.jpg";
import showcase1 from "@/assets/bench-showcase-1.jpg";
import showcase2 from "@/assets/bench-showcase-2.jpg";
import showcase3 from "@/assets/bench-showcase-3.jpg";
import showcase4 from "@/assets/bench-showcase-4.jpg";
import showcase5 from "@/assets/bench-showcase-5.jpg";
import showcase6 from "@/assets/bench-showcase-6.jpg";
import showcase7 from "@/assets/bench-showcase-7.jpg";

const Benches = () => {
  const showcaseImages = [
    { src: showcase1, alt: "Stylish upholstered bench" },
    { src: showcase2, alt: "Modern storage bench" },
    { src: showcase3, alt: "Luxurious velvet bench with gold legs" },
    { src: showcase4, alt: "Contemporary storage bench with cushioned seating" },
    { src: showcase5, alt: "Elegant tufted bench with button detailing" },
    { src: showcase6, alt: "Minimalist wooden bench with clean lines" },
    { src: showcase7, alt: "Outdoor bench with weather-resistant cushions" },
  ];

  return (
    <CategoryShowcase
      title="Benches"
      description="Versatile seating with sophisticated charm, perfect for any space in your home"
      heroImage={heroImage}
      showcaseImages={showcaseImages}
    />
  );
};

export default Benches;
