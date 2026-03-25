import { Hero } from "@/components/Hero";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f4f6f8] font-sans text-foreground flex flex-col">
      <main className="flex-1">
        <Hero />
      </main>
      
      <footer className="bg-[#f4f6f8] py-1 pb-2 text-center flex flex-col items-center gap-2">
        <p className="text-xs text-muted-foreground mt-2">© {new Date().getFullYear()} Learn to Drive with Gene. All rights reserved.</p>
      </footer>
    </div>
  );
}