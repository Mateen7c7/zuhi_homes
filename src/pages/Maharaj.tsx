import CategoryShowcase from "@/components/CategoryShowcase";
import heroImage from "@/assets/maharaj-hero.jpg";
import showcase1 from "@/assets/maharaj-showcase-1.jpg";
import showcase2 from "@/assets/maharaj-showcase-2.jpg";
import showcase3 from "@/assets/maharaj-showcase-3.jpg";
import showcase4 from "@/assets/maharaj-showcase-4.jpg";
import showcase5 from "@/assets/maharaj-showcase-5.jpg";

const Maharaj = () => {
  const showcaseImages = [
    { src: heroImage, alt: "Royal maharaja style furniture collection" },
    { src: showcase1, alt: "Ornate maharaja sofa with gold accents" },
    { src: showcase2, alt: "Traditional maharaja dining furniture" },
    { src: showcase3, alt: "Royal sofa with intricate carved wooden frame" },
    { src: showcase4, alt: "Opulent maharaja throne chair with gold embellishments" },
    { src: showcase5, alt: "Grand maharaja dining set in palace setting" },
  ];

  return (
    <CategoryShowcase
      title="Maharaj Collection"
      description="Experience royal heritage with our exquisite collection inspired by traditional Indian craftsmanship"
      heroImage={heroImage}
      showcaseImages={showcaseImages}
    />
  );
};

export default Maharaj;
