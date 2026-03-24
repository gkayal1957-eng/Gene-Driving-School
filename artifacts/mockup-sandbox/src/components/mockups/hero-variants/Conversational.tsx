import { Star, MessageCircle, HeartHandshake } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

// Hypothesis: Driving lessons are scary for beginners. Let's make the hero section feel like a conversation with a supportive mentor.
export function Conversational() {
  return (
    <div className="min-h-screen bg-[#FFFBF7] font-sans text-[#2A3B52] flex flex-col relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl pt-6 pb-12 flex-1 flex flex-col">
        {/* Header / Logo */}
        <div className="mb-6 z-50 flex items-center justify-between">
          <img 
            src="/src/assets/logo.png" 
            alt="Learn to Drive with Gene" 
            className="h-16 md:h-20 w-auto object-contain"
          />
          <div className="hidden md:flex items-center gap-4">
            <div className="flex gap-1 text-[#FFC107]">
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
            </div>
            <span className="text-sm font-bold text-[#2A3B52]">5.0 Google Rating</span>
          </div>
        </div>
        
        {/* Copy Section (Compact) */}
        <div className="mb-8 max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1.5 rounded-full text-sm font-bold mb-4">
            <MessageCircle className="w-4 h-4" />
            <span>Hi, I'm Gene.</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold leading-[1.1] mb-3">
            Nervous about driving? <br className="hidden md:block" />
            <span className="text-[#F26D21]">Let's change that together.</span>
          </h1>
          
          <p className="text-lg text-[#2A3B52]/80 max-w-2xl">
            Patient, supportive guidance tailored to you. Learn at your own pace and pass your road test with confidence.
          </p>
        </div>

        {/* Side by Side: Photo and Form */}
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-8 lg:gap-12 items-stretch flex-1">
          
          {/* Left side: Photo */}
          <div className="relative h-full min-h-[300px] lg:min-h-0 w-full flex items-center">
             <div className="absolute inset-0 bg-[#F26D21] rounded-[24px] transform -rotate-2 opacity-10"></div>
             <img 
               src="/__mockup/images/hero.jpg" 
               alt="Gene teaching a student" 
               className="relative rounded-[20px] w-full h-full object-cover shadow-xl max-h-[450px]"
               onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1549315617-578852df85e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }}
             />
             <div className="absolute bottom-4 -right-4 lg:-right-6 bg-white p-3 rounded-xl shadow-xl flex items-center gap-3 max-w-[200px]">
                <div className="bg-[#E8F3EB] p-2 rounded-full text-[#2E7D32] shrink-0">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-[#2A3B52] leading-tight text-sm">Patient Mentor</p>
                  <p className="text-[11px] text-[#2A3B52]/60">1-on-1 instruction</p>
                </div>
             </div>
          </div>

          {/* Right side: Form */}
          <div className="bg-white p-6 md:p-8 rounded-[24px] shadow-2xl border border-[#F0F2F5] relative z-10 w-full flex flex-col justify-center">
             <div className="absolute -top-6 -right-6 w-24 h-24 bg-[#F26D21]/10 rounded-full blur-2xl -z-10"></div>
             <h3 className="text-xl md:text-2xl font-bold text-[#1B365D] mb-1">Start your registration</h3>
             <p className="text-[#2A3B52]/60 mb-5 text-sm">Spots are limited – book today.</p>
             
             <form className="space-y-4">
                <div className="space-y-3">
                  <Input placeholder="Your Name" className="h-11 bg-[#F8F9FA] border-transparent" />
                  <Input placeholder="Phone Number" type="tel" className="h-11 bg-[#F8F9FA] border-transparent" />
                  <Input placeholder="Email Address" type="email" className="h-11 bg-[#F8F9FA] border-transparent" />
                </div>

                <div className="pt-1">
                  <p className="font-semibold text-sm mb-2">Select your package:</p>
                  <RadioGroup defaultValue="A" className="grid grid-cols-2 gap-2">
                    <div className="relative">
                      <RadioGroupItem value="A" id="pkg-a" className="peer sr-only" />
                      <label htmlFor="pkg-a" className="flex flex-col p-3 border-2 border-[#F8F9FA] rounded-xl cursor-pointer peer-data-[state=checked]:border-[#F26D21] peer-data-[state=checked]:bg-[#F26D21]/5 transition-all h-full justify-center">
                        <span className="font-bold text-[#1B365D] text-sm">Package A</span>
                        <span className="text-[11px] text-[#2A3B52]/60 mt-0.5 leading-tight">10 Hrs In-Car</span>
                      </label>
                    </div>
                    <div className="relative">
                      <RadioGroupItem value="B" id="pkg-b" className="peer sr-only" />
                      <label htmlFor="pkg-b" className="flex flex-col p-3 border-2 border-[#F8F9FA] rounded-xl cursor-pointer peer-data-[state=checked]:border-[#F26D21] peer-data-[state=checked]:bg-[#F26D21]/5 transition-all h-full justify-center">
                        <span className="font-bold text-[#1B365D] text-sm">Package B</span>
                        <span className="text-[11px] text-[#2A3B52]/60 mt-0.5 leading-tight">5 Hrs (Refresher)</span>
                      </label>
                    </div>
                  </RadioGroup>
                </div>

                <Button className="w-full h-12 bg-[#F26D21] hover:bg-[#F26D21]/90 rounded-xl text-base font-bold shadow-md mt-2 text-white">
                  Claim My Spot! →
                </Button>
                <p className="text-[10px] text-center text-[#2A3B52]/50 mt-2">100% privacy. No spam ever.</p>
             </form>
          </div>
          
        </div>
      </div>
    </div>
  );
}