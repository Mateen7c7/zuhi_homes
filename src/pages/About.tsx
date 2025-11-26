import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { CheckCircle2 } from "lucide-react";

const About = () => {
  const values = [
    "Quality craftsmanship in every piece",
    "Sustainable and eco-friendly materials",
    "Timeless designs that last generations",
    "Exceptional customer service",
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="pt-32 pb-24">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="max-w-3xl mx-auto text-center mb-16 animate-fade-in-up">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-foreground mb-6">
              About Zuhi Homes
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Crafting exceptional furniture experiences since our inception
            </p>
          </div>

          {/* Story Section */}
          <div className="max-w-4xl mx-auto mb-20 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="bg-card rounded-3xl p-8 md:p-12 shadow-lg">
              <h2 className="text-3xl font-serif font-bold text-foreground mb-6">Our Story</h2>
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Zuhi Homes was born from a passion for creating beautiful, functional spaces that inspire daily living. 
                  We believe that furniture is more than just functional items—they're the foundation of memories, 
                  comfort, and personal expression.
                </p>
                <p>
                  Every piece in our collection is carefully selected and crafted to meet the highest standards of 
                  quality and design. From luxurious sofas that become the heart of family gatherings to elegant 
                  wardrobes that organize your life with style, we're committed to excellence in every detail.
                </p>
                <p>
                  Our journey is guided by a simple philosophy: create furniture that not only looks beautiful but 
                  stands the test of time. We work with skilled artisans and use premium materials to ensure that 
                  every Zuhi Homes piece becomes a cherished part of your home.
                </p>
              </div>
            </div>
          </div>

          {/* Values Section */}
          <div className="max-w-4xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <h2 className="text-3xl font-serif font-bold text-foreground mb-8 text-center">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-6 bg-card rounded-xl shadow-md hover-lift"
                >
                  <CheckCircle2 className="text-primary flex-shrink-0 mt-1" size={24} />
                  <p className="text-lg text-foreground font-medium">{value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Mission Section */}
          <div className="max-w-3xl mx-auto mt-20 text-center animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl p-8 md:p-12">
              <h2 className="text-3xl font-serif font-bold text-foreground mb-4">Our Mission</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                To transform houses into homes through exceptional furniture that combines timeless elegance, 
                superior craftsmanship, and sustainable practices. We strive to make beautiful living accessible 
                to everyone while maintaining our commitment to quality and environmental responsibility.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;
