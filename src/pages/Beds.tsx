import CategoryShowcase from "@/components/CategoryShowcase";
import heroImage from "@/assets/bed-category.jpg";
import showcase1 from "@/assets/bed-showcase-1.jpg";
import showcase2 from "@/assets/bed-showcase-2.jpg";
import showcase3 from "@/assets/bed-showcase-3.jpg";
import showcase4 from "@/assets/bed-showcase-4.jpg";
import showcase5 from "@/assets/bed-showcase-5.jpg";

const Beds = () => {
  const showcaseImages = [
    { src: showcase1, alt: "Modern king size bed with tufted headboard" },
    { src: showcase2, alt: "Contemporary platform bed" },
    { src: showcase3, alt: "Luxury tufted bed with ambient lighting" },
    { src: showcase4, alt: "Minimalist wooden platform bed" },
    { src: showcase5, alt: "Elegant upholstered bed with bench" },
  ];

  return (
    <CategoryShowcase
      title="Beds"
      description="Rest in style with our premium collection of beds designed for ultimate comfort and elegance"
      heroImage={heroImage}
      showcaseImages={showcaseImages}
    />
  );
};

export default Beds;
