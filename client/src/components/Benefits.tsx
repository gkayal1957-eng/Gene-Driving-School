import { CheckCircle2, ShieldCheck, Clock, MapPin } from "lucide-react";

export function Benefits() {
  const benefits = [
    {
      title: "Patient & Calm Environment",
      description: "No yelling, no stress. I understand anxiety behind the wheel and create a safe space for you to learn at your own pace.",
      icon: CheckCircle2,
    },
    {
      title: "Female-Focused Instruction",
      description: "Tailored approaches recognizing the unique challenges and concerns many women face when learning to drive in Toronto.",
      icon: ShieldCheck,
    },
    {
      title: "Flexible Scheduling",
      description: "Lessons available on weekends and evenings to fit around your work or school schedule.",
      icon: Clock,
    },
    {
      title: "Convenient Pick-up",
      description: "Serving North York, Downtown, East York, and Scarborough with door-to-door service.",
      icon: MapPin,
    },
  ];

  return (
    <section id="benefits" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Why learn with Gene?</h2>
          <p className="text-lg text-muted-foreground">
            Learning to drive shouldn't be a stressful experience. My approach is built on patience, clear communication, and building genuine confidence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div 
              key={index} 
              className="bg-background p-8 rounded-2xl border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="bg-primary/10 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <benefit.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-serif font-semibold mb-3">{benefit.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}