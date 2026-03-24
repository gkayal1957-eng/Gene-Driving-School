import { Star, MessageCircle, HeartHandshake } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

// Hypothesis: Driving lessons are scary for beginners. Let's make the hero section feel like a conversation with a supportive mentor.
export function Conversational() {
  return (
    <div className="min-h-screen bg-[#FFFBF7] font-sans text-[#2A3B52] flex flex-col relative">
      <div className="pt-6 pl-6 z-50">
        <img 
          src="/src/assets/logo.png" 
          alt="Learn to Drive with Gene" 
          className="h-24 md:h-32 w-auto object-contain"
        />
      </div>
      <div className="container mx-auto px-6 max-w-7xl py-12 flex-1 flex items-center">
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-bold">
              <MessageCircle className="w-4 h-4" />
              <span>Hi, I'm Gene.</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1]">
              Nervous about driving? <br/>
              <span className="text-[#F26D21]">Let's change that together.</span>
            </h1>
            
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#F0F2F5] relative">
              <div className="absolute -left-3 top-6 w-0 h-0 border-t-8 border-t-transparent border-r-[12px] border-r-white border-b-8 border-b-transparent"></div>
              <p className="text-lg leading-relaxed text-[#2A3B52]/80">
                "I specialize in helping beginners and anxious drivers find their confidence behind the wheel. No yelling, no stress—just patient, supportive guidance tailored to how you learn best."
              </p>
              <div className="mt-4 flex items-center gap-4 pt-4 border-t border-[#F0F2F5]">
                <div className="flex gap-1 text-[#FFC107]">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <span className="text-sm font-medium text-[#2A3B52]/60">5.0 from 60+ confident students</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[32px] shadow-2xl border border-[#F0F2F5] relative z-10">
             <div className="absolute -top-6 -right-6 w-24 h-24 bg-[#F26D21]/10 rounded-full blur-2xl -z-10"></div>
             <h3 className="text-2xl font-bold text-[#1B365D] mb-2">Start your registration</h3>
             <p className="text-[#2A3B52]/60 mb-6 text-sm">Spots are limited – book today to secure your place.</p>
             
             <form className="space-y-4">
                <div className="space-y-3">
                  <Input placeholder="Your Name" className="h-12 bg-[#F8F9FA] border-transparent" />
                  <Input placeholder="Phone Number" type="tel" className="h-12 bg-[#F8F9FA] border-transparent" />
                  <Input placeholder="Email Address" type="email" className="h-12 bg-[#F8F9FA] border-transparent" />
                </div>

                <div className="pt-2">
                  <p className="font-semibold text-sm mb-3">Select your package:</p>
                  <RadioGroup defaultValue="A" className="grid grid-cols-2 gap-3">
                    <div className="relative">
                      <RadioGroupItem value="A" id="pkg-a" className="peer sr-only" />
                      <label htmlFor="pkg-a" className="flex flex-col p-4 border-2 border-[#F8F9FA] rounded-xl cursor-pointer peer-data-[state=checked]:border-[#F26D21] peer-data-[state=checked]:bg-[#F26D21]/5 transition-all">
                        <span className="font-bold text-[#1B365D]">Package A</span>
                        <span className="text-xs text-[#2A3B52]/60 mt-1">10 Hrs In-Car + Road Test Prep</span>
                      </label>
                    </div>
                    <div className="relative">
                      <RadioGroupItem value="B" id="pkg-b" className="peer sr-only" />
                      <label htmlFor="pkg-b" className="flex flex-col p-4 border-2 border-[#F8F9FA] rounded-xl cursor-pointer peer-data-[state=checked]:border-[#F26D21] peer-data-[state=checked]:bg-[#F26D21]/5 transition-all">
                        <span className="font-bold text-[#1B365D]">Package B</span>
                        <span className="text-xs text-[#2A3B52]/60 mt-1">5 Hrs In-Car (Refresher)</span>
                      </label>
                    </div>
                  </RadioGroup>
                </div>

                <Button className="w-full h-14 bg-[#F26D21] hover:bg-[#F26D21]/90 rounded-xl text-lg font-bold shadow-md mt-2">
                  Claim My Spot! →
                </Button>
                <p className="text-xs text-center text-[#2A3B52]/50 mt-2">100% privacy. No spam ever.</p>
             </form>
          </div>
        </div>
      </div>
    </div>
  );
}