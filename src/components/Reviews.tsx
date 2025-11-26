import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const reviews = [
  {
    name: "Priya Sharma",
    location: "Mumbai",
    rating: 5,
    review: "Absolutely love the sofa set! The quality is exceptional and the design perfectly complements our living room. Highly recommended!",
    avatar: "PS",
  },
  {
    name: "Rajesh Kumar",
    location: "Delhi",
    rating: 5,
    review: "The dining table exceeded our expectations. Sturdy build, elegant finish, and the customer service was outstanding.",
    avatar: "RK",
  },
  {
    name: "Anita Desai",
    location: "Bangalore",
    rating: 5,
    review: "Beautiful bedroom furniture! The wardrobe is spacious and well-crafted. Worth every penny.",
    avatar: "AD",
  },
  {
    name: "Vikram Singh",
    location: "Pune",
    rating: 5,
    review: "Fantastic office furniture collection. The ergonomic design has made working from home so much better.",
    avatar: "VS",
  },
  {
    name: "Meera Patel",
    location: "Ahmedabad",
    rating: 5,
    review: "The recliner is incredibly comfortable! Perfect for relaxing after a long day. Great quality and finish.",
    avatar: "MP",
  },
  {
    name: "Arjun Reddy",
    location: "Hyderabad",
    rating: 5,
    review: "Outstanding craftsmanship on the outdoor furniture. Weather-resistant and looks amazing on our patio.",
    avatar: "AR",
  },
];

const Reviews = () => {
  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What Our Customers Say
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Trusted by thousands of happy customers across India
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <Card
              key={index}
              className="hover-lift animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="pt-6">
                <div className="flex items-center gap-4 mb-4">
                  <Avatar>
                    <AvatarImage src="" />
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {review.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-semibold">{review.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      {review.location}
                    </p>
                  </div>
                </div>

                <div className="flex gap-1 mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                <p className="text-muted-foreground leading-relaxed">
                  "{review.review}"
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
