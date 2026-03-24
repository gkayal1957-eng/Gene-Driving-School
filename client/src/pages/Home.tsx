import { Hero } from "@/components/Hero";
import { Header } from "@/components/Header";
import { LeadFormSection } from "@/components/LeadFormSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans text-foreground flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <LeadFormSection />
      </main>
      
      {/* Simple footer mimicking the bottom of the image */}
      <footer className="bg-white py-4 mt-auto border-t border-border/50 text-center">
        <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Learn to Drive with Gene. All rights reserved.</p>
      </footer>
    </div>
  );
}