import { PhoneCall, Shield, Award } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Reassurance() {
  return (
    <section className="bg-foreground text-background py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white">
              Ready to take the wheel?
            </h2>
            <p className="text-white/80 text-lg max-w-xl">
              Don't let driving anxiety hold you back. With the right instructor and a supportive environment, you can become the confident driver you're meant to be.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 pt-6">
              <div className="flex items-center gap-3">
                <div className="bg-primary/20 p-3 rounded-full">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">Fully Insured</h4>
                  <p className="text-sm text-white/60">Dual-control vehicle</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-primary/20 p-3 rounded-full">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">MTO Certified</h4>
                  <p className="text-sm text-white/60">Professional instructor</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 lg:p-10 backdrop-blur-sm">
            <h3 className="text-2xl font-serif font-bold text-white mb-4">Have questions?</h3>
            <p className="text-white/70 mb-8">
              I'm happy to discuss your specific needs and create a customized lesson plan. Call or text me directly.
            </p>
            <Button size="lg" className="w-full sm:w-auto h-14 rounded-full bg-white text-foreground hover:bg-white/90 font-semibold text-base shadow-xl" asChild>
              <a href="tel:905-928-1093">
                <PhoneCall className="mr-2 h-5 w-5" />
                905.928.1093
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}