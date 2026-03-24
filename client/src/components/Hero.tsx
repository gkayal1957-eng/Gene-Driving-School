import { Star, MessageCircle, HeartHandshake } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export function Hero() {
  return (
    <section className="relative w-full bg-[#f4f6f8] font-sans text-secondary pb-12 pt-16">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl flex-1 flex flex-col">
        
        {/* Copy Section (Compact) */}
        <div className="mb-8 max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1.5 rounded-full text-sm font-bold mb-4">
            <MessageCircle className="w-4 h-4" />
            <span>Hi, I'm Gene.</span>
          </div>
          
          <h1 className="text-[2.5rem] md:text-5xl lg:text-[46px] font-bold leading-[1.1] mb-4 text-secondary tracking-tight">
            Nervous about driving? <br className="hidden md:block" />
            <span className="text-primary">Let's change that together.</span>
          </h1>
          
          <p className="text-[1.05rem] text-secondary/80 max-w-2xl font-medium leading-relaxed">
            Patient, supportive guidance tailored to you. Learn at your own pace and pass your road test with confidence in Toronto.
          </p>
        </div>

        {/* Side by Side: Photo and Form */}
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-8 lg:gap-12 items-stretch flex-1">
          
          {/* Left side: Photo */}
          <div className="relative h-full min-h-[350px] lg:min-h-[450px] w-full flex items-center">
             <div className="absolute inset-0 bg-primary rounded-[24px] transform -rotate-2 opacity-10"></div>
             <img 
               src="/src/assets/gene-hero.jpg" 
               alt="Gene teaching a student" 
               className="relative rounded-[20px] w-full h-full object-cover shadow-xl object-top"
             />
             <div className="absolute bottom-4 -right-2 lg:-right-6 bg-white p-3 rounded-xl shadow-xl flex items-center gap-3 max-w-[200px]">
                <div className="bg-[#E8F3EB] p-2 rounded-full text-[#2E7D32] shrink-0">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-secondary leading-tight text-sm">Patient Mentor</p>
                  <p className="text-[11px] text-secondary/60">1-on-1 instruction</p>
                </div>
             </div>
             <div className="absolute top-4 -left-2 bg-white p-3 rounded-xl shadow-lg flex items-center gap-2">
                <div className="flex text-[#FFC107]">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <span className="font-bold text-xs">5.0</span>
             </div>
          </div>

          {/* Right side: Form */}
          <div id="form" className="bg-white p-6 md:p-8 rounded-[24px] shadow-xl border border-border/50 relative z-10 w-full flex flex-col justify-center">
             <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary/10 rounded-full blur-2xl -z-10"></div>
             <h3 className="text-xl md:text-2xl font-bold text-secondary mb-1">Start your registration</h3>
             <p className="text-secondary/60 mb-5 text-sm">Spots are limited – book today.</p>
             
             <form className="space-y-4">
                <div className="space-y-3">
                  <Input placeholder="Your Name" className="h-12 bg-muted/50 border-transparent text-base text-secondary" />
                  <Input placeholder="Phone Number" type="tel" className="h-12 bg-muted/50 border-transparent text-base text-secondary" />
                  <Input placeholder="Email Address" type="email" className="h-12 bg-muted/50 border-transparent text-base text-secondary" />
                </div>

                <div className="pt-1">
                  <p className="font-semibold text-sm mb-2 text-secondary">Select your package:</p>
                  <RadioGroup defaultValue="A" className="grid grid-cols-2 gap-2">
                    <div className="relative">
                      <RadioGroupItem value="A" id="pkg-a" className="peer sr-only" />
                      <label htmlFor="pkg-a" className="flex flex-col p-3 border-2 border-muted bg-transparent rounded-xl cursor-pointer peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 transition-all h-full justify-center">
                        <span className="font-bold text-secondary text-sm">Package A</span>
                        <span className="text-[11px] text-secondary/60 mt-0.5 leading-tight">10 Hrs In-Car</span>
                      </label>
                    </div>
                    <div className="relative">
                      <RadioGroupItem value="B" id="pkg-b" className="peer sr-only" />
                      <label htmlFor="pkg-b" className="flex flex-col p-3 border-2 border-muted bg-transparent rounded-xl cursor-pointer peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 transition-all h-full justify-center">
                        <span className="font-bold text-secondary text-sm">Package B</span>
                        <span className="text-[11px] text-secondary/60 mt-0.5 leading-tight">5 Hrs (Refresher)</span>
                      </label>
                    </div>
                  </RadioGroup>
                </div>

                <Button className="w-full h-[52px] bg-primary hover:bg-primary/90 text-white rounded-md text-base font-bold shadow-md mt-4 border-0 tracking-wide uppercase">
                  Claim My Spot! →
                </Button>
                <p className="text-[11px] text-center text-secondary/50 mt-3 font-medium">100% privacy. No spam ever.</p>
             </form>
          </div>
          
        </div>
      </div>
    </section>
  );
}