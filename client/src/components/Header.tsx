import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="w-full bg-white py-4 shadow-sm z-50 relative">
      <div className="container mx-auto px-4 md:px-8 max-w-5xl flex items-center justify-between">
        <a href="/" className="flex items-center gap-2">
          {/* Logo representation matching the image */}
          <div className="flex items-center text-secondary">
            <div className="relative w-12 h-12 flex items-center justify-center mr-1">
              <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                {/* Steering wheel outer ring */}
                <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="8" />
                {/* Inner parts */}
                <path d="M50 10 L50 30" stroke="currentColor" strokeWidth="8" />
                <path d="M10 50 L35 50" stroke="currentColor" strokeWidth="8" />
                <path d="M90 50 L65 50" stroke="currentColor" strokeWidth="8" />
                {/* Orange swoosh */}
                <path d="M20 80 Q 50 100 90 70" stroke="#F37021" strokeWidth="8" strokeLinecap="round" fill="none" />
              </svg>
            </div>
            <div className="flex flex-col justify-center -mt-1">
              <span className="font-bold text-xl tracking-tight text-secondary leading-none">
                LEARN TO DRIVE
              </span>
              <span className="font-cursive text-primary text-2xl leading-none mt-1">
                with Gene
              </span>
            </div>
          </div>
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