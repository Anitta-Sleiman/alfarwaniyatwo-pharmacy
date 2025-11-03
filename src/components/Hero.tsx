import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Truck, Heart } from "lucide-react";
const Hero = () => {
  return <section id="home" className="relative overflow-hidden bg-gradient-to-br from-primary-lighter via-background to-primary-lighter/50">
      <div className="container mx-auto px-4 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-block">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                <Heart className="h-4 w-4" />
                Kuwait's Trusted Pharmacy
              </span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight">
              Your Health & Wellness{" "}
              <span className="text-primary">Partner</span>
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-xl">
              From healthcare essentials to beauty and lifestyle products — discover a pharmacy experience built on convenience, variety, and care.
            </p>

            

            <div className="grid grid-cols-3 gap-6 pt-8 border-t">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Truck className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Fast Delivery</p>
                  <p className="text-sm text-muted-foreground">Same-day service</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Shield className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">100% Genuine</p>
                  <p className="text-sm text-muted-foreground">Licensed products</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Heart className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Expert Care</p>
                  <p className="text-sm text-muted-foreground">Licensed pharmacists</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative lg:h-[600px] hidden lg:block">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-3xl" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative h-96 w-96 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default Hero;