import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="w-full bg-white py-4 shadow-sm z-50 relative">
      <div className="container mx-auto px-4 md:px-8 max-w-5xl flex items-center justify-between">
        <a href="/" className="flex items-center gap-2">
          <img 
            src="/src/assets/logo.png" 
            alt="Learn to Drive with Gene" 
            className="h-12 md:h-16 w-auto object-contain"
          />
        </a>

        <div className="hidden md:flex items-center">
          <Button className="rounded-full bg-primary hover:bg-primary/90 text-white px-8 py-5 text-sm font-bold shadow-md transition-all" asChild>
            <a href="#form">START NOW</a>
          </Button>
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