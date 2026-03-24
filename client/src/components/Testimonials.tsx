import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function Testimonials() {
  const testimonials = [
    {
      name: "Sarah M.",
      location: "North York",
      text: "Gene is incredible. I had so much anxiety after a minor accident years ago, but her calm demeanor and clear instructions helped me pass my G2 on the first try. Highly recommend!",
      rating: 5
    },
    {
      name: "Jessica L.",
      location: "Downtown Toronto",
      text: "I was nervous about driving in the city, but Gene taught me practical defensive driving techniques. She's patient, professional, and genuinely cares about her students.",
      rating: 5
    },
    {
      name: "Amanda K.",
      location: "East York",
      text: "Finding a female instructor who understands my concerns was a game changer. The lessons were structured perfectly and I felt so confident going into my road test.",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-72 h-72 bg-secondary/30 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Don't just take my word for it</h2>
          <p className="text-lg text-muted-foreground">
            See what other women are saying about their experience learning to drive with confidence.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-white border-none shadow-md hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-8">
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-foreground/80 mb-6 leading-relaxed italic">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-4 border-t border-border/50 pt-6">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-primary font-serif font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">{testimonial.name}</h4>
                    <p className="text-xs text-muted-foreground">{testimonial.location}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}