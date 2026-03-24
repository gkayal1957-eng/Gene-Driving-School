import { Star } from "lucide-react";

export function Header() {
  return (
    <header className="w-full bg-[#f4f6f8] py-4 z-50 relative">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl flex items-center justify-between">
        <a href="/" className="flex items-center gap-2">
          <img 
            src="/src/assets/logo.png" 
            alt="Learn to Drive with Gene" 
            className="h-24 md:h-32 w-auto object-contain"
          />
        </a>

        <div className="hidden md:flex flex-col items-end">
          <a 
            href="https://www.google.com/search?q=learn+to+drive+with+gene+toronto" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="group flex flex-col items-end hover:opacity-80 transition-opacity"
          >
            <div className="flex gap-1 text-[#FFC107] mb-1">
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
            </div>
            <span className="text-sm font-bold text-primary underline underline-offset-4">
              Read what students have to say
            </span>
          </a>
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