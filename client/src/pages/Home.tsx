import { Hero } from "@/components/Hero";
import { Header } from "@/components/Header";
import { Benefits } from "@/components/Benefits";
import { Testimonials } from "@/components/Testimonials";
import { Reassurance } from "@/components/Reassurance";
import { LeadForm } from "@/components/LeadForm";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Header />
      <main>
        <Hero />
        <Benefits />
        <Testimonials />
        <Reassurance />
        <LeadForm />
      </main>
      
      <footer className="bg-foreground text-background py-12 border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-primary/20 p-2 rounded-full">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary">
                    <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z" fill="currentColor"/>
                    <path d="M12 6C8.69 6 5.91 8.69 5.91 12H7.91C7.91 9.79 9.79 8 12 8V6Z" fill="currentColor"/>
                  </svg>
                </div>
                <span className="font-serif font-semibold text-lg text-white">
                  Learn to Drive with Gene
                </span>
              </div>
              <p className="text-white/60 text-sm max-w-sm">
                Empowering women in Toronto with the skills and confidence to navigate the roads safely.
              </p>
            </div>
            
            <div className="md:text-right space-y-2 text-sm text-white/60">
              <p><a href="tel:905-928-1093" className="hover:text-primary transition-colors">905.928.1093</a></p>
              <p><a href="https://www.learntodrivewithgene.com" className="hover:text-primary transition-colors">www.learntodrivewithgene.com</a></p>
              <p className="pt-4">© {new Date().getFullYear()} Learn to Drive with Gene. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}