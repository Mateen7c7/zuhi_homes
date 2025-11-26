import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ProductCategories from "@/components/ProductCategories";
import Reviews from "@/components/Reviews";
import Footer from "@/components/Footer";

const Home = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <ProductCategories />
      <Reviews />
      <Footer />
    </div>
  );
};

export default Home;
