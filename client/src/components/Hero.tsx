import { Star, CheckCircle2, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative w-full bg-[#f4f6f8] overflow-hidden pt-[88px]">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl relative z-10">
        <div className="flex flex-col lg:flex-row items-center lg:items-stretch lg:min-h-[550px]">
          
          {/* Left Content Area */}
          <div className="w-full lg:w-[45%] py-10 lg:py-16 flex flex-col justify-center relative z-20">
            <h1 className="text-[2.5rem] md:text-5xl lg:text-[46px] font-bold tracking-tight text-secondary leading-[1.1] mb-6 font-sans">
              Become a <br/>
              <span className="text-primary">Calm, Confident</span><br/>
              Driver with Gene!
            </h1>
            
            <p className="text-[1.05rem] text-secondary/90 max-w-[380px] mb-2 leading-relaxed font-medium">
              Patient, supportive driving lessons for beginners and nervous drivers in Toronto.
            </p>
            
            {/* Wavy line decorative element */}
            <svg width="70" height="15" viewBox="0 0 70 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary mb-6">
              <path d="M1 8C5.5 2 12 -2 18.5 8C25 18 31 18 37.5 8C44 -2 50.5 -2 57 8C63.5 18 69 18 69 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>

            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <div className="bg-secondary text-white rounded-full flex items-center justify-center w-[22px] h-[22px] shrink-0 mt-1">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[1.1rem] text-secondary">5.0</span>
                    <div className="flex text-[#FFC107]">
                      <Star className="w-5 h-5 fill-current" />
                    </div>
                    <span className="text-secondary font-bold text-[1.1rem]">Google Rating</span>
                  </div>
                  <span className="text-secondary/90 text-sm">(60+ Reviews)</span>
                </div>
              </li>

              <li className="flex items-center gap-3">
                <div className="bg-secondary text-white rounded-full flex items-center justify-center w-[22px] h-[22px] shrink-0">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <span className="text-[1.05rem] text-secondary font-medium">Patient one-on-one instruction</span>
              </li>
              
              <li className="flex items-center gap-3">
                <div className="bg-secondary text-white rounded-full flex items-center justify-center w-[22px] h-[22px] shrink-0">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <span className="text-[1.05rem] text-secondary font-medium">G2 & G Road-Test preparation</span>
              </li>
            </ul>

            <div className="space-y-3 max-w-[360px]">
              <Button size="lg" className="w-full bg-primary hover:bg-primary/90 text-white rounded-[4px] h-[52px] text-sm font-bold shadow-md uppercase tracking-wide flex justify-between px-5" asChild>
                <a href="#form">
                  <span>START YOUR REGISTRATION</span>
                  <span className="text-lg leading-none">&rarr;</span>
                </a>
              </Button>
              <div className="flex items-center justify-center gap-2 text-sm text-secondary/70 font-medium">
                <Clock className="w-4 h-4" />
                Spots are limited &ndash; book today!
              </div>
            </div>
          </div>
          
          {/* Right Image Area */}
          <div className="w-full lg:w-[55%] relative flex justify-end z-10 pt-8 lg:pt-0">
             <div className="lg:absolute lg:right-[-5%] lg:bottom-[0%] lg:h-[110%] lg:w-[130%] flex items-end justify-end pointer-events-none">
               <img
                  src="/src/assets/gene-hero.jpg"
                  alt="Gene, Professional Driving Instructor"
                  className="w-full h-auto max-h-full object-contain object-right-bottom rounded-xl lg:rounded-none drop-shadow-xl"
                  style={{
                    WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%)',
                    maskImage: 'linear-gradient(to right, transparent, black 15%)'
                  }}
                />
             </div>
          </div>
        </div>
      </div>
      
    </section>
  );
}