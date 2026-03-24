import { Button } from "@/components/ui/button";
import { PhoneCall } from "lucide-react";

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-background pt-24 pb-16 md:pt-32 md:pb-24 lg:pt-40 lg:pb-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          <div className="flex flex-col justify-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
            <div className="space-y-4">
              <div className="inline-block rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-2">
                Serving Toronto & GTA
              </div>
              <h1 className="text-4xl font-serif font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl/tight text-balance">
                Become a <span className="text-primary italic">calm & confident</span> driver.
              </h1>
              <p className="max-w-[600px] text-lg md:text-xl text-muted-foreground leading-relaxed">
                Patient, personalized driving instruction designed specifically for women. Whether you're getting behind the wheel for the first time or looking to refine your skills, I'm here to guide you every step of the way.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" className="rounded-full px-8 h-14 text-base font-medium shadow-md hover:shadow-lg transition-all" asChild>
                <a href="#packages">View Packages</a>
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-base font-medium border-primary/20 hover:bg-primary/5 hover:text-primary transition-all group" asChild>
                <a href="tel:905-928-1093">
                  <PhoneCall className="mr-2 h-5 w-5 text-primary group-hover:scale-110 transition-transform" />
                  905.928.1093
                </a>
              </Button>
            </div>
            
            <div className="flex items-center gap-4 pt-4 border-t border-border/50">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-10 w-10 rounded-full border-2 border-background bg-secondary flex items-center justify-center overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="Student" className="h-full w-full object-cover" />
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground font-medium">
                Join 500+ confident female drivers
              </p>
            </div>
          </div>
          
          <div className="relative mx-auto w-full max-w-[500px] lg:max-w-none animate-in fade-in slide-in-from-right-8 duration-1000 ease-out delay-200 fill-mode-both">
            <div className="absolute -inset-4 bg-primary/10 rounded-[2.5rem] transform rotate-3 scale-105 -z-10"></div>
            <div className="relative overflow-hidden rounded-3xl aspect-[4/5] lg:aspect-[3/4] shadow-xl">
              <img
                src="/src/assets/instructor-hero.jpg"
                alt="Gene, Professional Driving Instructor"
                className="object-cover w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-lg inline-block">
                  <p className="font-serif font-bold text-foreground text-lg">Hi, I'm Gene 👋</p>
                  <p className="text-sm text-muted-foreground">MTO Certified Driving Instructor</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}