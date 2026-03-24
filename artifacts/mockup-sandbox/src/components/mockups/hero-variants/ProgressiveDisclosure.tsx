import { useState } from "react";
import { ArrowRight, MapPin, Target } from "lucide-react";
import { Button } from "@/components/ui/button";

// Hypothesis: Reduce cognitive load by breaking the decision into small, actionable steps right in the hero section.
export function ProgressiveDisclosure() {
  const [step, setStep] = useState(1);

  return (
    <div className="min-h-screen bg-[#F0F2F5] font-sans flex items-center justify-center p-6 relative">
      <div className="absolute top-6 left-6 z-50">
        <img 
          src="/src/assets/logo.png" 
          alt="Learn to Drive with Gene" 
          className="h-12 md:h-16 w-auto object-contain"
        />
      </div>
      <div className="bg-white w-full max-w-4xl rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row min-h-[500px]">
        
        {/* Left: Branding & Value Prop */}
        <div className="w-full md:w-1/2 bg-[#1B365D] p-10 flex flex-col justify-between relative overflow-hidden">
          {/* Subtle background element */}
          <div className="absolute -top-20 -left-20 w-64 h-64 bg-[#F26D21] opacity-10 rounded-full blur-3xl"></div>
          
          <div className="relative z-10">
            <h2 className="text-white text-3xl font-bold mb-4 leading-tight">
              Learn to Drive <br/>with Gene.
            </h2>
            <p className="text-white/70">Toronto's most patient driving instruction.</p>
          </div>
          
          <div className="relative z-10 mt-12 md:mt-0">
            <div className="flex items-center gap-3 text-white/90 font-medium mb-2">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-sm">1</div>
              Beginner Friendly
            </div>
            <div className="flex items-center gap-3 text-white/90 font-medium mb-2">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-sm">2</div>
              Road-Test Prep
            </div>
            <div className="flex items-center gap-3 text-white/90 font-medium">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-sm">3</div>
              Defensive Driving
            </div>
          </div>
        </div>

        {/* Right: Interactive Questionnaire */}
        <div className="w-full md:w-1/2 p-10 flex flex-col justify-center bg-white">
          {step === 1 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <h3 className="text-2xl font-bold text-[#1B365D] mb-6">What's your current experience level?</h3>
              <div className="space-y-3">
                <button 
                  onClick={() => setStep(2)}
                  className="w-full text-left p-4 rounded-xl border-2 border-gray-100 hover:border-[#F26D21] hover:bg-[#F26D21]/5 transition-all group"
                >
                  <div className="font-bold text-[#1B365D] group-hover:text-[#F26D21]">Brand New</div>
                  <div className="text-sm text-gray-500">I have little to no driving experience.</div>
                </button>
                <button 
                  onClick={() => setStep(2)}
                  className="w-full text-left p-4 rounded-xl border-2 border-gray-100 hover:border-[#F26D21] hover:bg-[#F26D21]/5 transition-all group"
                >
                  <div className="font-bold text-[#1B365D] group-hover:text-[#F26D21]">Some Experience</div>
                  <div className="text-sm text-gray-500">I've driven before but need confidence and practice.</div>
                </button>
                <button 
                  onClick={() => setStep(2)}
                  className="w-full text-left p-4 rounded-xl border-2 border-gray-100 hover:border-[#F26D21] hover:bg-[#F26D21]/5 transition-all group"
                >
                  <div className="font-bold text-[#1B365D] group-hover:text-[#F26D21]">Test Prep</div>
                  <div className="text-sm text-gray-500">I need to prepare for an upcoming G2 or G test.</div>
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <button onClick={() => setStep(1)} className="text-sm text-gray-400 hover:text-[#1B365D] mb-4 flex items-center">
                ← Back
              </button>
              <h3 className="text-2xl font-bold text-[#1B365D] mb-2">Great. Where are you located?</h3>
              <p className="text-gray-500 text-sm mb-6">We offer free pick-up and drop-off in these areas.</p>
              
              <div className="grid grid-cols-2 gap-3 mb-8">
                 {['North York', 'Downtown', 'East York', 'Scarborough', 'Etobicoke', 'Other'].map(area => (
                   <button key={area} onClick={() => setStep(3)} className="p-3 text-center border border-gray-200 rounded-lg hover:border-[#1B365D] hover:bg-[#1B365D]/5 text-sm font-medium text-[#1B365D] transition-all">
                     {area}
                   </button>
                 ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500 text-center py-8">
               <div className="w-16 h-16 bg-[#E8F3EB] rounded-full flex items-center justify-center mx-auto mb-6">
                 <CheckCircle2 className="w-8 h-8 text-[#2E7D32]" />
               </div>
               <h3 className="text-2xl font-bold text-[#1B365D] mb-2">We've got a plan for you.</h3>
               <p className="text-gray-500 mb-8">Based on your answers, we recommend the <strong>10-Hour Confidence Builder</strong> package.</p>
               
               <Button className="w-full h-14 bg-[#F26D21] hover:bg-[#F26D21]/90 text-lg font-bold">
                 View Recommended Package
               </Button>
               <button onClick={() => setStep(1)} className="mt-4 text-sm text-gray-400 hover:underline">
                 Start over
               </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}