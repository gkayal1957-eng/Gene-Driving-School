import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "sonner";

const formSchema = z.object({
  fullName: z.string().min(2, "Full name is required as it appears on license"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  address: z.string().min(5, "Home address is required for pick-up"),
  licenseNumber: z.string().optional(),
  expiryDate: z.string().optional(),
  package: z.enum(["A", "B"], {
    required_error: "Please select a package",
  }),
});

export function LeadForm() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      address: "",
      licenseNumber: "",
      expiryDate: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast.success("Message sent successfully!", {
      description: "I'll get back to you within 24 hours.",
    });
    form.reset();
  }

  return (
    <section id="packages" className="py-24 bg-secondary/30 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Book Your First Lesson</h2>
            <p className="text-lg text-muted-foreground">
              Select your package and fill out the details below. I'll contact you to schedule your preferred times.
            </p>
          </div>

          <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-border/50">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                
                {/* Package Selection */}
                <FormField
                  control={form.control}
                  name="package"
                  render={({ field }) => (
                    <FormItem className="space-y-4">
                      <FormLabel className="text-base font-semibold text-foreground">Select a Package</FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="grid sm:grid-cols-2 gap-4"
                        >
                          <FormItem>
                            <FormControl>
                              <div className="relative">
                                <RadioGroupItem value="A" id="package-a" className="peer sr-only" />
                                <label
                                  htmlFor="package-a"
                                  className="flex flex-col items-center justify-between rounded-xl border-2 border-muted bg-transparent p-6 hover:bg-muted/50 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 cursor-pointer transition-all"
                                >
                                  <h3 className="font-serif font-bold text-xl mb-2">Package A</h3>
                                  <p className="text-sm text-center text-muted-foreground mb-4">Perfect for beginners needing comprehensive instruction.</p>
                                  <div className="text-2xl font-bold text-primary">$650</div>
                                  <ul className="mt-4 space-y-2 text-sm text-left w-full">
                                    <li className="flex items-center gap-2">✓ 10 Hours In-Car</li>
                                    <li className="flex items-center gap-2">✓ Road Test Prep</li>
                                    <li className="flex items-center gap-2">✓ Car for Road Test</li>
                                  </ul>
                                </label>
                              </div>
                            </FormControl>
                          </FormItem>
                          
                          <FormItem>
                            <FormControl>
                              <div className="relative">
                                <RadioGroupItem value="B" id="package-b" className="peer sr-only" />
                                <label
                                  htmlFor="package-b"
                                  className="flex flex-col items-center justify-between rounded-xl border-2 border-muted bg-transparent p-6 hover:bg-muted/50 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 cursor-pointer transition-all"
                                >
                                  <h3 className="font-serif font-bold text-xl mb-2">Package B</h3>
                                  <p className="text-sm text-center text-muted-foreground mb-4">Ideal for brushing up skills before a road test.</p>
                                  <div className="text-2xl font-bold text-primary">$350</div>
                                  <ul className="mt-4 space-y-2 text-sm text-left w-full">
                                    <li className="flex items-center gap-2">✓ 5 Hours In-Car</li>
                                    <li className="flex items-center gap-2">✓ Road Test Prep</li>
                                    <li className="flex items-center gap-2 text-muted-foreground">✕ Car for Road Test (Extra)</li>
                                  </ul>
                                </label>
                              </div>
                            </FormControl>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="space-y-6 pt-6 border-t border-border">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="fullName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name (As on License)</FormLabel>
                          <FormControl>
                            <Input placeholder="Jane Doe" className="h-12 rounded-xl bg-background" {...field} />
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
                          <FormLabel>Cell Phone</FormLabel>
                          <FormControl>
                            <Input placeholder="(905) 555-0123" className="h-12 rounded-xl bg-background" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="jane@example.com" className="h-12 rounded-xl bg-background" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Home Address (For Pick-up)</FormLabel>
                        <FormControl>
                          <Input placeholder="123 Main St, Toronto, ON" className="h-12 rounded-xl bg-background" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid sm:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="licenseNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Driver's License # (Optional)</FormLabel>
                          <FormControl>
                            <Input placeholder="A1234-56789-01234" className="h-12 rounded-xl bg-background" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="expiryDate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>License Expiry (Optional)</FormLabel>
                          <FormControl>
                            <Input placeholder="MM/YYYY" className="h-12 rounded-xl bg-background" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                <Button type="submit" size="lg" className="w-full h-14 rounded-xl text-base font-semibold shadow-lg hover:shadow-xl transition-all mt-4">
                  Request Booking
                </Button>
                <p className="text-center text-xs text-muted-foreground mt-4">
                  By submitting this form, you agree to be contacted via phone or email regarding your inquiry.
                </p>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </section>
  );
}