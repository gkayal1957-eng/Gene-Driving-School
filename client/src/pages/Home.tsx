import { Hero } from "@/components/Hero";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f4f6f8] font-sans text-foreground flex flex-col">
      <main className="flex-1">
        <Hero />
      </main>
      
      <section className="w-full bg-[#f4f6f8] pt-8 pb-4">
        <div className="container mx-auto px-4 md:px-8 max-w-3xl flex flex-col items-center gap-4">
          <img 
            src="/src/assets/logo.png" 
            alt="Learn to Drive with Gene" 
            className="h-24 md:h-32 w-auto object-contain"
          />
          <a href="https://www.learntodrivewithgene.com" target="_blank" rel="noopener noreferrer" className="text-[15px] font-bold text-primary hover:underline underline-offset-2">
            www.learntodrivewithgene.com
          </a>
        </div>
      </section>

      <footer className="bg-[#f4f6f8] pb-8 text-center flex flex-col items-center gap-2">
        <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Learn to Drive with Gene. All rights reserved.</p>
      </footer>
    </div>
  );
}