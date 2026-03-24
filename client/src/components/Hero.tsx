import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export function Hero() {
  return (
    <section className="relative w-full bg-[#f4f6f8] font-sans text-secondary pb-8 pt-6 overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl flex-1 flex flex-col gap-8 md:gap-10">
        
        {/* Top Section: Headline (Left) - Photo (Middle) - Subtext (Right) */}
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8 justify-between w-full">
          
          {/* Left Text: Nervous section */}
          <div className="flex-1 md:text-right text-center">
            <h1 className="text-3xl md:text-[34px] lg:text-[40px] font-bold leading-[1.1] text-secondary tracking-tight">
              Nervous about driving? <br className="hidden md:block"/>
              <span className="text-primary">Let's change that together.</span>
            </h1>
          </div>
          
          {/* Middle: Photo */}
          <div className="relative w-36 h-36 md:w-44 md:h-44 shrink-0 z-10 mx-auto">
             <div className="absolute inset-0 bg-primary rounded-[16px] transform rotate-3 opacity-10"></div>
             <img 
               src="/src/assets/gene-hero.jpg" 
               alt="Gene teaching a student" 
               className="relative rounded-[16px] w-full h-full object-cover shadow-sm object-top border-[3px] border-white"
             />
          </div>

          {/* Right Text: Toronto section */}
          <div className="flex-1 md:text-left text-center">
            <p className="text-[15px] md:text-[16px] text-secondary/80 font-medium leading-relaxed max-w-sm mx-auto md:mx-0">
              Patient, supportive guidance tailored to you. Learn at your own pace and pass your road test with confidence in Toronto.
            </p>
          </div>
          
        </div>

        {/* Bottom Section: Full Width Horizontal Form */}
        <div className="bg-white p-5 md:p-6 rounded-[16px] shadow-sm border border-border/50 relative w-full mt-2">
           <form className="flex flex-col gap-4">
             
             {/* Top row of form: 3 inputs */}
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Input placeholder="Your Name" className="h-12 bg-muted/50 border-transparent text-[14px] text-secondary" />
                <Input placeholder="Phone Number" type="tel" className="h-12 bg-muted/50 border-transparent text-[14px] text-secondary" />
                <Input placeholder="Email Address" type="email" className="h-12 bg-muted/50 border-transparent text-[14px] text-secondary" />
             </div>

             {/* Bottom row of form: Packages and Button */}
             <div className="flex flex-col md:flex-row gap-4 items-stretch">
                <div className="flex-1">
                  <RadioGroup defaultValue="A" className="grid grid-cols-2 gap-4 h-full">
                    <div className="relative">
                      <RadioGroupItem value="A" id="pkg-a" className="peer sr-only" />
                      <label htmlFor="pkg-a" className="flex flex-col px-4 py-3 border-2 border-muted bg-transparent rounded-xl cursor-pointer peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 transition-all h-full justify-center min-h-[64px]">
                        <span className="font-bold text-secondary text-[14px]">Package A</span>
                        <span className="text-[12px] text-secondary/60 leading-tight mt-0.5">10 Hrs In-Car</span>
                      </label>
                    </div>
                    <div className="relative">
                      <RadioGroupItem value="B" id="pkg-b" className="peer sr-only" />
                      <label htmlFor="pkg-b" className="flex flex-col px-4 py-3 border-2 border-muted bg-transparent rounded-xl cursor-pointer peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 transition-all h-full justify-center min-h-[64px]">
                        <span className="font-bold text-secondary text-[14px]">Package B</span>
                        <span className="text-[12px] text-secondary/60 leading-tight mt-0.5">5 Hrs (Refresher)</span>
                      </label>
                    </div>
                  </RadioGroup>
                </div>
                
                <div className="md:w-[280px] flex flex-col justify-center">
                  <Button className="w-full h-full min-h-[64px] bg-primary hover:bg-primary/90 text-white rounded-xl text-[16px] font-bold shadow-sm border-0 tracking-wide">
                    Let's get started
                  </Button>
                </div>
             </div>
             
           </form>
        </div>

      </div>
    </section>
  );
}