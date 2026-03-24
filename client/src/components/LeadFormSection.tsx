import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

const formSchema = z.object({
  fullName: z.string().min(2, "Name is required"),
  phone: z.string().min(10, "Phone number is required"),
  email: z.string().email("Valid email is required"),
});

export function LeadFormSection() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast.success("Message sent successfully!", {
      description: "I'll get back to you soon.",
    });
    form.reset();
  }

  return (
    <section id="form" className="relative w-full">
      <div className="flex flex-col lg:flex-row w-full">
        {/* Left side Form Area */}
        <div className="w-full lg:w-[45%] bg-[#F0F2F5] py-16 px-4 md:px-8 lg:pl-0 xl:pl-[max(1rem,calc((100vw-72rem)/2+2rem))] lg:pr-12 flex justify-center lg:justify-start">
          <div className="w-full max-w-md">
            <h2 className="text-3xl lg:text-[2rem] font-bold text-secondary mb-3 tracking-tight font-sans">
              Start Your Driving<br/>Lessons Today!
            </h2>
            <p className="text-[17px] text-secondary/80 mb-8 leading-relaxed">
              Book your first lesson with Gene – <br className="hidden lg:block"/> spots are limited!
            </p>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input 
                          placeholder="Your Name" 
                          className="h-[52px] bg-white border-transparent rounded-[4px] text-base px-5 shadow-sm focus-visible:ring-primary focus-visible:ring-offset-0 placeholder:text-muted-foreground/60" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input 
                          placeholder="Phone Number" 
                          className="h-[52px] bg-white border-transparent rounded-[4px] text-base px-5 shadow-sm focus-visible:ring-primary focus-visible:ring-offset-0 placeholder:text-muted-foreground/60" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input 
                          placeholder="Email Address" 
                          className="h-[52px] bg-white border-transparent rounded-[4px] text-base px-5 shadow-sm focus-visible:ring-primary focus-visible:ring-offset-0 placeholder:text-muted-foreground/60" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" className="w-full h-[52px] bg-primary hover:bg-primary/90 text-white rounded-[4px] text-lg font-bold shadow-md uppercase tracking-wider flex justify-between px-6 mt-6">
                  <span>CLAIM MY SPOT!</span>
                  <span className="text-xl">→</span>
                </Button>
                
                <div className="flex items-center justify-center gap-2 text-sm text-secondary/60 mt-4">
                  <ClockIcon />
                  100% privacy. No spam ever.
                </div>
              </form>
            </Form>
          </div>
        </div>

        {/* Right side Image Area */}
        <div className="w-full lg:w-[55%] relative min-h-[400px] lg:min-h-auto">
          {/* Top curve divider on desktop */}
          <div className="hidden lg:block absolute top-0 left-0 w-full h-24 bg-white rounded-br-[100px] z-20"></div>
          
          <img 
            src="/src/assets/driving-background.jpg" 
            alt="Driving dashboard view" 
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

function ClockIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <polyline points="12 6 12 12 16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}