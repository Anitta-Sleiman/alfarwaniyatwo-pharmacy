import { Heart, Shield, Sparkles } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block text-sm font-semibold text-primary mb-4">ABOUT US</span>
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-6">
              Health & Beauty Made <span className="text-primary">Accessible</span>
            </h2>
          </div>

          <div className="bg-card rounded-2xl border p-8 lg:p-12 shadow-sm">
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              At Pharmazone Pharmacy Farwaniya Two, we believe that health and beauty should be accessible, trusted, and effortless.
              Based in Kuwait, we offer a wide-ranging online pharmacy and wellness destination — from essential
              medications and health devices to skincare, beauty, baby-care and lifestyle products.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              With fast, secure shipping, temperature-controlled delivery, and offers tailored to your needs, our goal
              is to support your well-being every day. Whether you're managing a chronic condition, preparing for a new
              baby, or simply treating yourself to better skincare, we're here to make it simple and reliable.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Discover a pharmacy experience built on convenience, variety, and care — because your health matters to
              us.
            </p>

            <div className="grid md:grid-cols-3 gap-6 pt-8 border-t">
              <div className="text-center">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-4">
                  <Heart className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Customer First</h3>
                <p className="text-sm text-muted-foreground">Your well-being is our priority</p>
              </div>

              <div className="text-center">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-4">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Trusted Quality</h3>
                <p className="text-sm text-muted-foreground">100% genuine products</p>
              </div>

              <div className="text-center">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-4">
                  <Sparkles className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Wide Range</h3>
                <p className="text-sm text-muted-foreground">Everything you need in one place</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
