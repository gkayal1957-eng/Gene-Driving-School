import { CheckCircle2, ChevronRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

// Hypothesis: People don't want driving lessons, they want their license and freedom. Focus entirely on the end goal and the steps to get there.
export function OutcomeFocused() {
  return (
    <div className="min-h-screen bg-[#1B365D] font-sans text-white flex items-center relative overflow-hidden">
      <div className="absolute top-6 left-6 z-50">
        <img 
          src="/src/assets/logo.png" 
          alt="Learn to Drive with Gene" 
          className="h-12 md:h-16 w-auto object-contain brightness-0 invert"
        />
      </div>
      {/* Decorative background lines */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <path d="M-100 200 Q 400 100 800 500 T 1500 300" fill="none" stroke="white" strokeWidth="2" />
            <path d="M-100 400 Q 400 300 800 700 T 1500 500" fill="none" stroke="white" strokeWidth="1" />
         </svg>
      </div>

      <div className="container mx-auto px-6 max-w-6xl py-20 relative z-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-[#F26D21]/20 text-[#F26D21] border border-[#F26D21]/30 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider mb-6">
            MTO Certified Driving School
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8">
            Get your license. <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F26D21] to-[#FF9E5E]">
              Get your freedom.
            </span>
          </h1>
          
          <p className="text-xl text-white/80 mb-10 max-w-2xl leading-relaxed">
            Stop waiting for rides. We'll take you from nervous beginner to confident G-licensed driver with a clear, proven roadmap.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <Button size="lg" className="h-14 px-8 bg-[#F26D21] hover:bg-[#F26D21]/90 rounded-none text-lg font-bold">
              Start the Roadmap
              <ChevronRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 border-white/20 text-white hover:bg-white/10 rounded-none text-lg font-bold">
              <Play className="mr-2 w-4 h-4 fill-current" /> Watch How We Teach
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 pt-10 border-t border-white/10">
          <div className="space-y-3">
             <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold text-[#F26D21]">1</div>
             <h3 className="font-bold text-xl">Build Basics</h3>
             <p className="text-white/60">Master vehicle control in quiet, safe neighborhoods before hitting main roads.</p>
          </div>
          <div className="space-y-3">
             <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold text-[#F26D21]">2</div>
             <h3 className="font-bold text-xl">Gain Confidence</h3>
             <p className="text-white/60">Learn defensive driving, highway merging, and complex city intersections.</p>
          </div>
          <div className="space-y-3">
             <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold text-[#F26D21]">3</div>
             <h3 className="font-bold text-xl">Pass the Test</h3>
             <p className="text-white/60">Mock road tests and targeted practice to ensure you pass on your first try.</p>
          </div>
        </div>
      </div>
    </div>
  );
}