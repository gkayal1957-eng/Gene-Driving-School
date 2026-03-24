import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border/40 transition-all duration-300">
      <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2 group">
          <div className="bg-primary/10 p-2 rounded-full group-hover:bg-primary/20 transition-colors">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary">
              <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z" fill="currentColor"/>
              <path d="M12 6C8.69 6 5.91 8.69 5.91 12H7.91C7.91 9.79 9.79 8 12 8V6Z" fill="currentColor"/>
            </svg>
          </div>
          <span className="font-serif font-semibold text-lg md:text-xl tracking-tight text-foreground">
            Learn to Drive with Gene
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#about" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">About</a>
          <a href="#benefits" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Why Choose Us</a>
          <a href="#testimonials" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Success Stories</a>
        </nav>

        <div className="flex items-center gap-4">
          <Button className="hidden sm:inline-flex rounded-full px-6 shadow-sm hover:shadow-md transition-shadow" asChild>
            <a href="#packages">Book Lesson</a>
          </Button>
        </div>
      </div>
    </header>
  );
}