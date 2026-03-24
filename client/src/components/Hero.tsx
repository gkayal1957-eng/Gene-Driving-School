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
          <div className="flex-1 md:text-right text-center order-1 md:order-1">
            <h1 className="text-[36px] md:text-[34px] lg:text-[40px] font-extrabold leading-[1.15] text-secondary tracking-tight">
              Nervous about driving? <br className="hidden md:block"/>
              <span className="text-primary relative inline-block mt-1 md:mt-0">
                Let's change that together.
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-primary/20 -z-10" viewBox="0 0 100 20" preserveAspectRatio="none">
                  <path d="M0,10 Q50,20 100,10" stroke="currentColor" strokeWidth="8" fill="none" strokeLinecap="round"/>
                </svg>
              </span>
            </h1>
          </div>
          
          {/* Middle: Photo */}
          <div className="relative w-48 h-48 md:w-44 md:h-44 shrink-0 z-10 mx-auto order-2 md:order-2 mt-2 md:mt-0">
             <div className="absolute inset-0 bg-primary rounded-[20px] transform rotate-6 opacity-15"></div>
             <div className="absolute inset-0 bg-secondary rounded-[20px] transform -rotate-3 opacity-10"></div>
             <img 
               src="/src/assets/gene-hero.jpg" 
               alt="Gene teaching a student" 
               className="relative rounded-[20px] w-full h-full object-cover shadow-lg object-top border-[4px] border-white"
             />
             <div className="absolute -bottom-3 -right-3 bg-white px-3 py-1.5 rounded-full shadow-md border border-border/40 flex items-center gap-1 z-20">
               <span className="flex h-2.5 w-2.5 rounded-full bg-green-500"></span>
               <span className="text-[11px] font-bold text-secondary uppercase tracking-wider">Accepting Students</span>
             </div>
          </div>

          {/* Right Text: Toronto section */}
          <div className="flex-1 md:text-left text-center order-3 md:order-3 mt-2 md:mt-0">
            <p className="text-[16px] md:text-[16px] text-secondary/80 font-medium leading-relaxed max-w-[340px] mx-auto md:mx-0 px-4 md:px-0 bg-white/50 md:bg-transparent py-3 md:py-0 rounded-2xl border border-white md:border-transparent shadow-sm md:shadow-none">
              Patient, supportive guidance tailored to you. Learn at your own pace and pass your road test with confidence in <strong className="text-secondary font-bold">Toronto</strong>.
            </p>
          </div>
          
        </div>

        {/* Bottom Section: Full Width Horizontal Form */}
        <div className="bg-white p-6 md:p-6 rounded-[24px] shadow-xl shadow-primary/5 border border-primary/10 relative w-full mt-6 md:mt-4">
           {/* Decorative top accent */}
           <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent rounded-b-full"></div>
           
           <form className="flex flex-col gap-5">
             
             <div className="text-center md:hidden mb-2">
               <h3 className="text-lg font-bold text-secondary">Ready to get started?</h3>
               <p className="text-sm text-secondary/60">Fill out the form below and I'll reach out.</p>
             </div>

             {/* Top row of form: 3 inputs */}
             <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
                <div className="relative">
                  <Input placeholder="Your Name" className="h-14 bg-[#f8fafc] border-border/60 focus:border-primary/50 focus:bg-white text-[15px] text-secondary px-5 rounded-xl transition-all" />
                </div>
                <div className="relative">
                  <Input placeholder="Phone Number" type="tel" className="h-14 bg-[#f8fafc] border-border/60 focus:border-primary/50 focus:bg-white text-[15px] text-secondary px-5 rounded-xl transition-all" />
                </div>
                <div className="relative">
                  <Input placeholder="Email Address" type="email" className="h-14 bg-[#f8fafc] border-border/60 focus:border-primary/50 focus:bg-white text-[15px] text-secondary px-5 rounded-xl transition-all" />
                </div>
             </div>

             {/* Bottom row of form: Packages and Button */}
             <div className="flex flex-col md:flex-row gap-4 md:gap-5 items-stretch mt-1">
                <div className="flex-1">
                  <RadioGroup defaultValue="A" className="grid grid-cols-1 sm:grid-cols-2 gap-3 h-full">
                    <div className="relative h-full">
                      <RadioGroupItem value="A" id="pkg-a" className="peer sr-only" />
                      <label htmlFor="pkg-a" className="flex flex-col px-5 py-4 border-2 border-border/60 bg-[#f8fafc] rounded-xl cursor-pointer peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 hover:border-primary/30 transition-all h-full justify-center">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-bold text-secondary text-[16px]">Package A</span>
                          <span className="w-4 h-4 rounded-full border border-primary/30 peer-data-[state=checked]:border-primary peer-data-[state=checked]:border-[4px] bg-white transition-all"></span>
                        </div>
                        <span className="text-[14px] text-secondary/70 font-medium">10 Hrs In-Car</span>
                      </label>
                    </div>
                    <div className="relative h-full">
                      <RadioGroupItem value="B" id="pkg-b" className="peer sr-only" />
                      <label htmlFor="pkg-b" className="flex flex-col px-5 py-4 border-2 border-border/60 bg-[#f8fafc] rounded-xl cursor-pointer peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 hover:border-primary/30 transition-all h-full justify-center">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-bold text-secondary text-[16px]">Package B</span>
                          <span className="w-4 h-4 rounded-full border border-primary/30 peer-data-[state=checked]:border-primary peer-data-[state=checked]:border-[4px] bg-white transition-all"></span>
                        </div>
                        <span className="text-[14px] text-secondary/70 font-medium">5 Hrs (Refresher)</span>
                      </label>
                    </div>
                  </RadioGroup>
                </div>
                
                <div className="md:w-[300px] flex flex-col justify-center mt-2 md:mt-0">
                  <Button className="w-full h-[64px] bg-primary hover:bg-primary/90 text-white rounded-xl text-[17px] font-bold shadow-lg shadow-primary/20 border-0 tracking-wide transition-all hover:-translate-y-0.5">
                    Let's get started
                  </Button>
                  <p className="text-[12px] text-center text-secondary/50 mt-3 font-medium flex items-center justify-center gap-1.5">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                    100% privacy. No spam ever.
                  </p>
                </div>
             </div>
             
           </form>
        </div>

      </div>
    </section>
  );
}