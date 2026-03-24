import { HeartHandshake } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export function Hero() {
  return (
    <section className="relative w-full bg-[#f4f6f8] font-sans text-secondary pb-12 pt-8 overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 max-w-[1000px] flex flex-col md:flex-row gap-10 items-start">
        
        {/* Left Side: Copy and Form */}
        <div className="w-full md:w-[60%] flex flex-col gap-8">
          
          {/* Copy Section */}
          <div className="max-w-xl">
            <h1 className="text-3xl md:text-4xl lg:text-[42px] font-bold leading-[1.1] mb-3 text-secondary tracking-tight">
              Nervous about driving? <br className="hidden sm:block" />
              <span className="text-primary">Let's change that together.</span>
            </h1>
            
            <p className="text-[15px] text-secondary/80 font-medium leading-relaxed">
              Patient, supportive guidance tailored to you. Learn at your own pace and pass your road test with confidence in Toronto.
            </p>
          </div>

          {/* Form */}
          <div className="bg-white p-5 md:p-6 rounded-[16px] shadow-lg border border-border/50 relative z-10 w-full">
            <div className="absolute -top-4 -left-4 w-16 h-16 bg-primary/10 rounded-full blur-xl -z-10"></div>
            <h3 className="text-lg font-bold text-secondary mb-1">Start your registration</h3>
            <p className="text-secondary/60 mb-5 text-xs">Spots are limited – book today.</p>
            
            <form className="flex flex-col gap-4">
              
              <div className="flex flex-col sm:flex-row gap-5">
                {/* Left side of form: Inputs */}
                <div className="w-full sm:w-1/2 space-y-3">
                  <Input placeholder="Your Name" className="h-11 bg-muted/50 border-transparent text-sm text-secondary" />
                  <Input placeholder="Phone Number" type="tel" className="h-11 bg-muted/50 border-transparent text-sm text-secondary" />
                  <Input placeholder="Email Address" type="email" className="h-11 bg-muted/50 border-transparent text-sm text-secondary" />
                </div>
                
                {/* Right side of form: Packages */}
                <div className="w-full sm:w-1/2 flex flex-col">
                  <p className="font-semibold text-xs mb-2 text-secondary">Select your package:</p>
                  <RadioGroup defaultValue="A" className="flex flex-col gap-3 flex-1">
                    <div className="relative flex-1">
                      <RadioGroupItem value="A" id="pkg-a" className="peer sr-only" />
                      <label htmlFor="pkg-a" className="flex flex-col p-3 border-2 border-muted bg-transparent rounded-lg cursor-pointer peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 transition-all h-full justify-center">
                        <span className="font-bold text-secondary text-sm">Package A</span>
                        <span className="text-[11px] text-secondary/60 mt-0.5 leading-tight">10 Hrs In-Car</span>
                        {/* Space to add more info later */}
                        <div className="mt-1 min-h-[12px]"></div>
                      </label>
                    </div>
                    <div className="relative flex-1">
                      <RadioGroupItem value="B" id="pkg-b" className="peer sr-only" />
                      <label htmlFor="pkg-b" className="flex flex-col p-3 border-2 border-muted bg-transparent rounded-lg cursor-pointer peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 transition-all h-full justify-center">
                        <span className="font-bold text-secondary text-sm">Package B</span>
                        <span className="text-[11px] text-secondary/60 mt-0.5 leading-tight">5 Hrs (Refresher)</span>
                        {/* Space to add more info later */}
                        <div className="mt-1 min-h-[12px]"></div>
                      </label>
                    </div>
                  </RadioGroup>
                </div>
              </div>

              <Button className="w-full h-12 bg-primary hover:bg-primary/90 text-white rounded-md text-[15px] font-bold shadow-sm border-0 tracking-wide mt-2">
                Let's get started
              </Button>
              <p className="text-[10px] text-center text-secondary/50 mt-1 font-medium">100% privacy. No spam ever.</p>
            </form>
          </div>
        </div>

        {/* Right Side: Photo */}
        <div className="w-full md:w-[40%] relative flex justify-end md:justify-end">
          <div className="relative w-full max-w-[340px] aspect-[4/5]">
             <div className="absolute inset-0 bg-primary rounded-[16px] transform rotate-2 opacity-10"></div>
             <img 
               src="/src/assets/gene-hero.jpg" 
               alt="Gene teaching a student" 
               className="relative rounded-[16px] w-full h-full object-cover shadow-lg object-top"
             />
             <div className="absolute -bottom-4 -left-4 bg-white p-3 rounded-xl shadow-md flex items-center gap-2 max-w-[160px] z-20">
                <div className="bg-[#E8F3EB] p-2 rounded-full text-[#2E7D32] shrink-0">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-secondary leading-tight text-xs">Patient Mentor</p>
                  <p className="text-[10px] text-secondary/60">1-on-1 instruction</p>
                </div>
             </div>
          </div>
        </div>

      </div>
    </section>
  );
}