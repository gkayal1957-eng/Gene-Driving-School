import { Hero } from "@/components/Hero";
import { Phone, MessageSquare } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f4f6f8] font-sans text-foreground flex flex-col">
      <main className="flex-1">
        <Hero />
      </main>
      
      {/* Bottom info section */}
      <section className="w-full bg-[#f4f6f8] py-10">
        <div className="container mx-auto px-4 md:px-8 max-w-3xl flex flex-col items-center gap-8">
          <img 
            src="/src/assets/logo.png" 
            alt="Learn to Drive with Gene" 
            className="h-24 md:h-32 w-auto object-contain"
          />

          <div className="flex flex-col items-center gap-4 w-full md:w-auto">
            <div className="bg-primary/10 border border-primary/20 px-6 py-4 rounded-xl flex items-center justify-center gap-4 hover:bg-primary/15 transition-colors shadow-sm w-full md:w-auto">
              <div className="flex gap-3 text-primary border-r border-primary/20 pr-4">
                <Phone className="w-6 h-6" />
                <MessageSquare className="w-6 h-6" />
              </div>
              <div className="flex flex-col md:flex-row md:items-center md:gap-3">
                <span className="text-[12px] text-secondary/70 uppercase tracking-wider font-bold mb-0.5">Call or Text</span>
                <a href="tel:9059281093" className="font-bold text-secondary text-[22px] tracking-wide leading-none">
                  905.928.1093
                </a>
              </div>
            </div>

            <p className="text-[15px] text-center font-medium mt-2">
              <span className="text-yellow-500 mr-1.5 text-lg">★★★★★</span>
              <a 
                href="https://www.google.com/search?q=learn+to+drive+with+gene+toronto" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-secondary hover:text-primary hover:underline transition-colors decoration-primary/30 underline-offset-4"
              >
                See our Google reviews →
              </a>
            </p>
          </div>
        </div>
      </section>

      <footer className="bg-[#f4f6f8] pb-10 text-center flex flex-col items-center gap-2">
        <a href="https://www.learntodrivewithgene.com" target="_blank" rel="noopener noreferrer" className="text-[15px] font-bold text-primary hover:underline underline-offset-2">
          www.learntodrivewithgene.com
        </a>
        <p className="text-xs text-muted-foreground mt-4">© {new Date().getFullYear()} Learn to Drive with Gene. All rights reserved.</p>
      </footer>
    </div>
  );
}