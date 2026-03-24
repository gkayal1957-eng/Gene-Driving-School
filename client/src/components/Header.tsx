import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";

export function Header() {
  return (
    <header className="w-full bg-[#f4f6f8] py-4 z-50 relative">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl flex items-center justify-between">
        <a href="/" className="flex items-center gap-2">
          <img 
            src="/src/assets/logo.png" 
            alt="Learn to Drive with Gene" 
            className="h-14 md:h-16 w-auto object-contain"
          />
        </a>

        <div className="hidden md:flex items-center gap-4">
          <div className="flex gap-1 text-[#FFC107]">
            <Star className="w-5 h-5 fill-current" />
            <Star className="w-5 h-5 fill-current" />
            <Star className="w-5 h-5 fill-current" />
            <Star className="w-5 h-5 fill-current" />
            <Star className="w-5 h-5 fill-current" />
          </div>
          <span className="text-sm font-bold text-secondary">5.0 Google Rating</span>
        </div>

        {/* Mobile menu button */}
        <button className="md:hidden text-secondary p-2">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3 12H21M3 6H21M3 18H21" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </header>
  );
}