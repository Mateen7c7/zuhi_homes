import CategoryShowcase from "@/components/CategoryShowcase";
import heroImage from "@/assets/wardrobe-category.jpg";
import showcase1 from "@/assets/wardrobe-showcase-1.jpg";
import showcase2 from "@/assets/wardrobe-showcase-2.jpg";
import showcase3 from "@/assets/wardrobe-showcase-3.jpg";
import showcase4 from "@/assets/wardrobe-showcase-4.jpg";
import showcase5 from "@/assets/wardrobe-showcase-5.jpg";
import showcase6 from "@/assets/wardrobe-showcase-6.jpg";
import showcase7 from "@/assets/wardrobe-showcase-7.jpg";

const Wardrobes = () => {
  const showcaseImages = [
    { src: showcase1, alt: "Contemporary wooden wardrobe" },
    { src: showcase2, alt: "Elegant walk-in wardrobe" },
    { src: showcase3, alt: "Modern wardrobe with sliding glass doors and LED lighting" },
    { src: showcase4, alt: "Sleek minimalist wardrobe with mirrored doors" },
    { src: showcase5, alt: "Spacious custom walk-in wardrobe with wooden shelving" },
    { src: showcase6, alt: "Modern wardrobe with open shelving and closed cabinets" },
    { src: showcase7, alt: "Elegant wardrobe with carved wooden details and brass handles" },
  ];

  return (
    <CategoryShowcase
      title="Wardrobes"
      description="Elegant storage solutions that combine functionality with sophisticated design for modern living"
      heroImage={heroImage}
      showcaseImages={showcaseImages}
    />
  );
};

export default Wardrobes;
