import CategoryShowcase from "@/components/CategoryShowcase";
import heroImage from "@/assets/recliner-hero.jpg";
import showcase1 from "@/assets/recliner-showcase-1.jpg";
import showcase2 from "@/assets/recliner-showcase-2.jpg";
import showcase3 from "@/assets/recliner-showcase-3.jpg";
import showcase4 from "@/assets/recliner-showcase-4.jpg";
import showcase5 from "@/assets/recliner-showcase-5.jpg";

const Recliners = () => {
  const showcaseImages = [
    { src: showcase1, alt: "Luxury power recliner" },
    { src: showcase2, alt: "Contemporary fabric recliner" },
    { src: showcase3, alt: "Premium leather recliner in relaxed position" },
    { src: showcase4, alt: "Home theater reclining seats with cup holders" },
    { src: showcase5, alt: "Sectional reclining sofa with extended footrest" },
  ];

  return (
    <CategoryShowcase
      title="Recliners"
      description="Experience ultimate relaxation with our premium recliners designed for comfort and style"
      heroImage={heroImage}
      showcaseImages={showcaseImages}
    />
  );
};

export default Recliners;
