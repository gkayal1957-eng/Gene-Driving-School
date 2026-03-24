import { HeartHandshake } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export function Hero() {
  return (
    <section className="relative w-full bg-[#f4f6f8] font-sans text-secondary pb-8 pt-4 overflow-hidden">
      <div className="container mx-auto px-4 max-w-[900px] flex-1 flex flex-col">
        
        {/* Copy Section */}
        <div className="mb-4 max-w-2xl">
          <h1 className="text-2xl md:text-3xl lg:text-[34px] font-bold leading-[1.1] mb-2 text-secondary tracking-tight">
            Nervous about driving? <br className="hidden sm:block" />
            <span className="text-primary">Let's change that together.</span>
          </h1>
          
          <p className="text-[14px] text-secondary/80 font-medium leading-relaxed max-w-[600px]">
            Patient, supportive guidance tailored to you. Learn at your own pace and pass your road test with confidence in Toronto.
          </p>
        </div>

        {/* Side by Side: Photo and Form - strictly forced to flex-row and half-width each to never stack */}
        <div className="flex flex-row gap-4 items-stretch w-full max-w-[700px]">
          
          {/* Left side: Photo */}
          <div className="relative w-1/2 min-h-[260px]">
             <div className="absolute inset-0 bg-primary rounded-[12px] transform -rotate-2 opacity-10"></div>
             <img 
               src="/src/assets/gene-hero.jpg" 
               alt="Gene teaching a student" 
               className="relative rounded-[12px] w-full h-full object-cover shadow-sm object-top"
             />
             <div className="absolute bottom-2 -right-2 bg-white p-1.5 rounded-lg shadow-md flex items-center gap-1.5 max-w-[130px] z-20">
                <div className="bg-[#E8F3EB] p-1 rounded-full text-[#2E7D32] shrink-0">
                  <HeartHandshake className="w-3 h-3" />
                </div>
                <div>
                  <p className="font-bold text-secondary leading-tight text-[10px]">Patient Mentor</p>
                  <p className="text-[8px] text-secondary/60">1-on-1 instruction</p>
                </div>
             </div>
          </div>

          {/* Right side: Form */}
          <div className="w-1/2 bg-white p-4 rounded-[12px] shadow-sm border border-border/50 relative z-10 flex flex-col justify-center">
             <div className="absolute -top-3 -right-3 w-12 h-12 bg-primary/10 rounded-full blur-lg -z-10"></div>
             <h3 className="text-[15px] font-bold text-secondary mb-0.5">Start your registration</h3>
             <p className="text-secondary/60 mb-2 text-[11px]">Spots are limited – book today.</p>
             
             <form className="space-y-2">
                <div className="space-y-1.5">
                  <Input placeholder="Your Name" className="h-8 bg-muted/50 border-transparent text-xs text-secondary px-2.5" />
                  <Input placeholder="Phone Number" type="tel" className="h-8 bg-muted/50 border-transparent text-xs text-secondary px-2.5" />
                  <Input placeholder="Email Address" type="email" className="h-8 bg-muted/50 border-transparent text-xs text-secondary px-2.5" />
                </div>

                <div className="pt-0.5">
                  <p className="font-semibold text-[11px] mb-1 text-secondary">Select your package:</p>
                  <RadioGroup defaultValue="A" className="grid grid-cols-2 gap-1.5">
                    <div className="relative">
                      <RadioGroupItem value="A" id="pkg-a" className="peer sr-only" />
                      <label htmlFor="pkg-a" className="flex flex-col p-1.5 border border-muted bg-transparent rounded-md cursor-pointer peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 transition-all h-full justify-center">
                        <span className="font-bold text-secondary text-[10px]">Package A</span>
                        <span className="text-[8px] text-secondary/60 mt-0.5 leading-tight">10 Hrs In-Car</span>
                      </label>
                    </div>
                    <div className="relative">
                      <RadioGroupItem value="B" id="pkg-b" className="peer sr-only" />
                      <label htmlFor="pkg-b" className="flex flex-col p-1.5 border border-muted bg-transparent rounded-md cursor-pointer peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 transition-all h-full justify-center">
                        <span className="font-bold text-secondary text-[10px]">Package B</span>
                        <span className="text-[8px] text-secondary/60 mt-0.5 leading-tight">5 Hrs (Refresher)</span>
                      </label>
                    </div>
                  </RadioGroup>
                </div>

                <Button className="w-full h-9 bg-primary hover:bg-primary/90 text-white rounded-md text-xs font-bold shadow-sm mt-2 border-0 tracking-wide uppercase">
                  Claim My Spot! →
                </Button>
                <p className="text-[9px] text-center text-secondary/50 mt-1.5 font-medium">100% privacy. No spam ever.</p>
             </form>
          </div>
          
        </div>
      </div>
    </section>
  );
}