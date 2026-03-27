import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Phone, MessageSquare, CheckCircle2 } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

export function Hero() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [pkg, setPkg] = useState("A");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const mutation = useMutation({
    mutationFn: (data: { name: string; phone: string; email: string; package: string }) =>
      apiRequest("POST", "/api/leads", data),
    onSuccess: () => {
      setSubmitted(true);
    },
    onError: (err: any) => {
      console.error(err);
    },
  });

  function validate() {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = "Please enter your name";
    if (!phone.trim()) e.phone = "Please enter your phone number";
    if (!email.trim() || !email.includes("@")) e.email = "Please enter a valid email";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (!validate()) return;
    mutation.mutate({ name, phone, email, package: pkg });
  }

  return (
    <section className="relative w-full bg-[#f4f6f8] font-sans text-secondary pb-8 pt-10 md:pt-16 overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl flex-1 flex flex-col gap-8 md:gap-10">
        
        {/* Headline — full width, centered */}
        <div className="w-full text-center">
          <h1 className="text-[38px] md:text-[46px] lg:text-[52px] font-extrabold leading-[1.15] text-secondary tracking-tight">
            Nervous about driving? <br className="hidden xl:block"/>
            <span className="text-primary relative inline-block mt-2 md:mt-3">
              Let's change that together.
              <svg className="absolute w-full h-3 -bottom-1 left-0 text-primary/20 -z-10" viewBox="0 0 100 20" preserveAspectRatio="none">
                <path d="M0,10 Q50,20 100,10" stroke="currentColor" strokeWidth="8" fill="none" strokeLinecap="round"/>
              </svg>
            </span>
          </h1>
        </div>

        {/* Photo + Bullets + Right Column */}
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8 lg:gap-10 w-full">

          {/* Left: Photo */}
          <div className="relative w-44 h-44 md:w-52 md:h-52 shrink-0 z-10">
            <div className="absolute -inset-2 bg-gradient-to-br from-primary/30 to-secondary/10 rounded-full blur-sm transform rotate-6 opacity-60"></div>
            <div className="absolute inset-0 bg-primary rounded-full transform -rotate-3 opacity-20"></div>
            <div className="relative rounded-full w-full h-full overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.12)] border-[4px] border-primary/20 ring-[4px] ring-white">
              <img 
                src="/src/assets/gene-hero-new.png" 
                alt="Gene teaching a student" 
                className="w-full h-full object-cover scale-[1.15]"
                style={{ objectPosition: "35% 58%" }}
              />
            </div>
          </div>

          {/* Middle: Bullets */}
          <div className="flex-1 flex flex-col justify-center">
            <ul className="text-[15px] md:text-[16px] text-secondary/80 font-medium leading-snug space-y-3">
              <li className="flex items-center gap-2.5">
                <span className="text-primary text-xl leading-none mb-[2px]">•</span>
                <span>Patient, encouraging instruction</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="text-primary text-xl leading-none mb-[2px]">•</span>
                <span>Learn at your own pace</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="text-primary text-xl leading-none mb-[2px]">•</span>
                <span>Drive with confidence in <strong className="text-secondary font-bold">Toronto</strong></span>
              </li>
            </ul>

            {/* Mobile only: review + call box below bullets */}
            <div className="flex flex-col gap-4 mt-5 lg:hidden">
              <a 
                href="https://www.google.com/search?q=learn+to+drive+with+gene+toronto" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-white border border-border/80 rounded-full shadow-sm text-[14px] font-semibold text-secondary hover:text-primary hover:border-primary/40 transition-all group w-fit"
              >
                <span>See what our students have to say</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-70 group-hover:translate-x-0.5 transition-transform"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
              </a>
              <div className="bg-primary/10 border border-primary/20 px-6 py-4 rounded-xl flex items-center hover:bg-primary/15 transition-colors shadow-sm">
                <div className="flex gap-3 text-primary border-r border-primary/20 pr-4">
                  <Phone className="w-6 h-6" />
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div className="flex flex-col items-center text-center justify-center flex-1">
                  <span className="text-[12px] text-secondary/70 uppercase tracking-wider font-bold mb-0.5">Call or Text</span>
                  <a href="tel:9059281093" className="font-bold text-secondary text-[22px] tracking-wide leading-none">
                    905.928.1093
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Review link + Call box — desktop only */}
          <div className="hidden lg:flex flex-col gap-4 w-[280px] shrink-0 justify-center">
            <a 
              href="https://www.google.com/search?q=learn+to+drive+with+gene+toronto" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-white border border-border/80 rounded-full shadow-sm text-[14px] font-semibold text-secondary hover:text-primary hover:border-primary/40 transition-all group w-full"
            >
              <span>See what our students have to say</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-70 group-hover:translate-x-0.5 transition-transform"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
            </a>
            <div className="bg-primary/10 border border-primary/20 px-6 py-4 rounded-xl flex items-center hover:bg-primary/15 transition-colors shadow-sm">
              <div className="flex gap-3 text-primary border-r border-primary/20 pr-4">
                <Phone className="w-6 h-6" />
                <MessageSquare className="w-6 h-6" />
              </div>
              <div className="flex flex-col items-center text-center justify-center flex-1">
                <span className="text-[12px] text-secondary/70 uppercase tracking-wider font-bold mb-0.5">Call or Text</span>
                <a href="tel:9059281093" className="font-bold text-secondary text-[22px] tracking-wide leading-none">
                  905.928.1093
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Section: Full Width Horizontal Form */}
        <div className="bg-white p-6 md:p-6 rounded-[24px] shadow-xl shadow-primary/5 border border-primary/10 relative w-full mt-6 md:mt-4">
           <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent rounded-b-full"></div>
           
           {submitted ? (
             <div className="flex flex-col items-center justify-center py-10 gap-4 text-center">
               <CheckCircle2 className="w-14 h-14 text-primary" />
               <h3 className="text-2xl font-bold text-secondary">You're all set, {name.split(" ")[0]}!</h3>
               <p className="text-secondary/60 text-[15px] max-w-sm">
                 Thanks for reaching out. Gene will be in touch with you shortly to get you started.
               </p>
             </div>
           ) : (
           <form className="flex flex-col gap-5" onSubmit={handleSubmit} noValidate>
             
             <div className="text-center md:hidden mb-2">
               <h3 className="text-lg font-bold text-secondary">Ready to get started?</h3>
               <p className="text-sm text-secondary/60">Fill out the form below and I'll reach out.</p>
             </div>

             {/* Top row of form: 3 inputs */}
             <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
                <div className="relative flex flex-col gap-1">
                  <Input
                    data-testid="input-name"
                    placeholder="Your Name"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className={`h-14 bg-[#f8fafc] border-border/60 focus:border-primary/50 focus:bg-white text-[15px] text-secondary px-5 rounded-xl transition-all ${errors.name ? "border-red-400" : ""}`}
                  />
                  {errors.name && <span className="text-red-500 text-xs px-1">{errors.name}</span>}
                </div>
                <div className="relative flex flex-col gap-1">
                  <Input
                    data-testid="input-phone"
                    placeholder="Phone Number"
                    type="tel"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    className={`h-14 bg-[#f8fafc] border-border/60 focus:border-primary/50 focus:bg-white text-[15px] text-secondary px-5 rounded-xl transition-all ${errors.phone ? "border-red-400" : ""}`}
                  />
                  {errors.phone && <span className="text-red-500 text-xs px-1">{errors.phone}</span>}
                </div>
                <div className="relative flex flex-col gap-1">
                  <Input
                    data-testid="input-email"
                    placeholder="Email Address"
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className={`h-14 bg-[#f8fafc] border-border/60 focus:border-primary/50 focus:bg-white text-[15px] text-secondary px-5 rounded-xl transition-all ${errors.email ? "border-red-400" : ""}`}
                  />
                  {errors.email && <span className="text-red-500 text-xs px-1">{errors.email}</span>}
                </div>
             </div>

             {/* Bottom row of form: Packages and Button */}
             <div className="flex flex-col md:flex-row gap-4 md:gap-5 items-stretch mt-1">
                <div className="flex-1">
                  <RadioGroup value={pkg} onValueChange={setPkg} className="grid grid-cols-1 sm:grid-cols-2 gap-3 h-full">
                    <div className="relative h-full">
                      <RadioGroupItem value="A" id="pkg-a" className="peer sr-only" />
                      <label htmlFor="pkg-a" data-testid="radio-package-a" className="flex flex-col px-5 py-4 border-2 border-border/60 bg-[#f8fafc] rounded-xl cursor-pointer peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 hover:border-primary/30 transition-all h-full justify-center">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-bold text-secondary text-[16px]">Package A</span>
                          <span className="w-4 h-4 rounded-full border border-primary/30 peer-data-[state=checked]:border-primary peer-data-[state=checked]:border-[4px] bg-white transition-all"></span>
                        </div>
                        <span className="text-[14px] text-secondary/70 font-medium">10 Hrs In-Car</span>
                      </label>
                    </div>
                    <div className="relative h-full">
                      <RadioGroupItem value="B" id="pkg-b" className="peer sr-only" />
                      <label htmlFor="pkg-b" data-testid="radio-package-b" className="flex flex-col px-5 py-4 border-2 border-border/60 bg-[#f8fafc] rounded-xl cursor-pointer peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 hover:border-primary/30 transition-all h-full justify-center">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-bold text-secondary text-[16px]">Package B</span>
                          <span className="w-4 h-4 rounded-full border border-primary/30 peer-data-[state=checked]:border-primary peer-data-[state=checked]:border-[4px] bg-white transition-all"></span>
                        </div>
                        <span className="text-[14px] text-secondary/70 font-medium">5 Hrs (Refresher)</span>
                      </label>
                    </div>
                  </RadioGroup>
                </div>
                
                <div className="md:w-[300px] flex flex-col justify-center mt-2 md:mt-0">
                  <Button
                    data-testid="button-submit"
                    type="submit"
                    disabled={mutation.isPending}
                    className="w-full h-[64px] bg-primary hover:bg-primary/90 text-white rounded-xl text-[17px] font-bold shadow-lg shadow-primary/20 border-0 tracking-wide transition-all hover:-translate-y-0.5 disabled:opacity-70"
                  >
                    {mutation.isPending ? "Sending..." : "Let's get started"}
                  </Button>
                  {mutation.isError && (
                    <p className="text-red-500 text-xs text-center mt-2">Something went wrong. Please try again.</p>
                  )}
                  <div className="flex flex-col items-center mt-3 gap-1">
                    <img src="/src/assets/logo.png" alt="Learn to Drive with Gene" className="h-28 w-auto object-contain" />
                    <a href="https://www.learntodrivewithgene.com" target="_blank" rel="noopener noreferrer" className="text-[13px] font-bold text-primary hover:underline underline-offset-2 text-center">
                      www.learntodrivewithgene.com
                    </a>
                  </div>
                  <p className="text-[12px] text-center text-secondary/50 mt-2 font-medium flex items-center justify-center gap-1.5">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                    100% privacy. No spam ever.
                  </p>
                </div>
             </div>
             
           </form>
           )}
        </div>

      </div>
    </section>
  );
}
