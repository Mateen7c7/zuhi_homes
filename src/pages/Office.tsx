import CategoryShowcase from "@/components/CategoryShowcase";
import heroImage from "@/assets/office-hero.jpg";
import showcase1 from "@/assets/office-showcase-1.jpg";
import showcase2 from "@/assets/office-showcase-2.jpg";
import showcase3 from "@/assets/office-showcase-3.jpg";
import showcase4 from "@/assets/office-showcase-4.jpg";
import showcase5 from "@/assets/office-showcase-5.jpg";

const Office = () => {
  const showcaseImages = [
    { src: showcase1, alt: "Modern executive office desk" },
    { src: showcase2, alt: "Contemporary office chair" },
    { src: showcase3, alt: "Ergonomic office desk with mesh chair" },
    { src: showcase4, alt: "Executive office with premium wooden furniture" },
    { src: showcase5, alt: "Modern modular home office workspace" },
  ];

  return (
    <CategoryShowcase
      title="Office Furniture"
      description="Professional workspace solutions that combine ergonomic design with executive elegance"
      heroImage={heroImage}
      showcaseImages={showcaseImages}
    />
  );
};

export default Office;
