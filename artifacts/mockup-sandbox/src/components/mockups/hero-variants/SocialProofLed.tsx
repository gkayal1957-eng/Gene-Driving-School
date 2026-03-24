import { Star, ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

// Hypothesis: Trust is the #1 currency. Let's lead entirely with social proof, ratings, and outcomes rather than generic marketing copy.
export function SocialProofLed() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#1B365D] flex flex-col justify-center relative">
      <div className="absolute top-6 left-6 z-50">
        <img 
          src="/src/assets/logo.png" 
          alt="Learn to Drive with Gene" 
          className="h-12 md:h-16 w-auto object-contain"
        />
      </div>
      <div className="container mx-auto px-6 max-w-5xl py-12">
        <div className="text-center space-y-6 mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="flex gap-1 text-[#F26D21]">
              {[1,2,3,4,5].map(i => <Star key={i} className="w-6 h-6 fill-current" />)}
            </div>
            <span className="font-bold text-xl ml-2">5.0/5.0</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight max-w-4xl mx-auto">
            "Gene gave me the confidence I thought I'd never have."
          </h1>
          
          <p className="text-xl text-[#1B365D]/70 max-w-2xl mx-auto">
            Join 60+ Toronto drivers who passed their G2 and G road tests with our patient, 1-on-1 instruction.
          </p>

          <div className="pt-6">
            <Button className="h-16 px-10 bg-[#1B365D] hover:bg-[#1B365D]/90 rounded-full text-lg font-bold shadow-xl">
              Start Your Lessons
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <p className="text-sm text-[#1B365D]/50 mt-4 flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4" /> Fully insured & MTO Certified
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-[#F0F2F5] p-8 rounded-2xl">
             <div className="flex text-[#F26D21] mb-4">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
             </div>
             <p className="font-medium text-lg mb-4">"Passed on my first try! Gene was so patient with my anxiety."</p>
             <p className="text-sm text-[#1B365D]/60">— Sarah M., North York</p>
          </div>
          <div className="bg-[#F0F2F5] p-8 rounded-2xl">
             <div className="flex text-[#F26D21] mb-4">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
             </div>
             <p className="font-medium text-lg mb-4">"The best instructor in Toronto. Clear instructions and calm vibe."</p>
             <p className="text-sm text-[#1B365D]/60">— David L., Downtown</p>
          </div>
          <div className="bg-[#F0F2F5] p-8 rounded-2xl">
             <div className="flex text-[#F26D21] mb-4">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
             </div>
             <p className="font-medium text-lg mb-4">"He actually cares if you become a safe driver, not just pass the test."</p>
             <p className="text-sm text-[#1B365D]/60">— Emily R., East York</p>
          </div>
        </div>
      </div>
    </div>
  );
}