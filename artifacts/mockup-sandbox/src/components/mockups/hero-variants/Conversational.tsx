import { Star, CheckCircle2, Navigation, MessageCircle, HeartHandshake } from "lucide-react";
import { Button } from "@/components/ui/button";

// Hypothesis: Driving lessons are scary for beginners. Let's make the hero section feel like a conversation with a supportive mentor.
export function Conversational() {
  return (
    <div className="min-h-screen bg-[#FFFBF7] font-sans text-[#2A3B52] flex flex-col relative">
      <div className="pt-6 pl-6 z-50">
        <img 
          src="/src/assets/logo.png" 
          alt="Learn to Drive with Gene" 
          className="h-32 md:h-40 w-auto object-contain"
        />
      </div>
      <div className="container mx-auto px-6 max-w-6xl py-12 flex-1 flex items-center">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-bold">
              <MessageCircle className="w-4 h-4" />
              <span>Hi, I'm Gene.</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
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

            <div className="flex flex-col sm:flex-row gap-4">
               <Button className="h-14 px-8 bg-[#F26D21] hover:bg-[#F26D21]/90 rounded-xl text-lg font-bold">
                 Book a Chat First
               </Button>
               <Button variant="outline" className="h-14 px-8 border-[#2A3B52]/20 text-[#2A3B52] hover:bg-[#2A3B52]/5 rounded-xl text-lg font-bold">
                 See Lesson Plans
               </Button>
            </div>
          </div>

          <div className="relative">
             <div className="absolute inset-0 bg-[#F26D21] rounded-[40px] transform rotate-3 opacity-10"></div>
             <img 
               src="/__mockup/images/hero.jpg" 
               alt="Gene teaching a student" 
               className="relative rounded-[32px] w-full object-cover shadow-2xl aspect-square"
               onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1549315617-578852df85e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }}
             />
             <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl flex items-center gap-4">
                <div className="bg-[#E8F3EB] p-3 rounded-full text-[#2E7D32]">
                  <HeartHandshake className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-[#2A3B52]">Supportive Environment</p>
                  <p className="text-sm text-[#2A3B52]/60">Learn at your own pace</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}