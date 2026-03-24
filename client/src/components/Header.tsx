import { Phone, MessageSquare } from "lucide-react";

export function Header() {
  return (
    <header className="w-full bg-[#f4f6f8] py-4 z-50 relative border-b border-border/40">
      <div className="container mx-auto px-4 md:px-8 max-w-[1000px] flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0">
        
        <div className="flex flex-col md:flex-row items-center md:items-start gap-2 md:gap-1 w-full md:w-auto">
          <a href="/" className="flex items-center gap-2">
            <img 
              src="/src/assets/logo.png" 
              alt="Learn to Drive with Gene" 
              className="h-14 md:h-32 w-auto object-contain"
            />
          </a>
          <a href="https://www.learntodrivewithgene.com" target="_blank" rel="noopener noreferrer" className="hidden md:block text-sm font-medium text-primary hover:underline underline-offset-2">
            www.learntodrivewithgene.com
          </a>
        </div>

        <div className="flex flex-col items-center md:items-end gap-3 md:gap-2 w-full md:w-auto mt-4 md:mt-0">
          <div className="bg-primary/10 border border-primary/20 px-5 py-3 md:px-4 md:py-2 rounded-xl flex items-center justify-center gap-3 hover:bg-primary/15 transition-colors w-full md:w-auto shadow-sm md:shadow-none">
            <div className="flex gap-2 text-primary border-r border-primary/20 pr-3">
              <Phone className="w-5 h-5 md:w-4 md:h-4" />
              <MessageSquare className="w-5 h-5 md:w-4 md:h-4" />
            </div>
            <div className="flex flex-col md:flex-row md:items-center md:gap-2">
              <span className="text-[11px] md:hidden text-secondary/70 uppercase tracking-wider font-bold mb-0.5">Call or Text</span>
              <a href="tel:9059281093" className="font-bold text-secondary text-[18px] md:text-base tracking-wide leading-none">
                905.928.1093
              </a>
            </div>
          </div>
          <p className="text-[13px] text-center md:text-right font-medium">
            <span className="text-yellow-500 mr-1 text-base">★★★★★</span>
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
    </header>
  );
}