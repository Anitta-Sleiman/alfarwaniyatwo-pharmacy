import { Phone, Mail } from "lucide-react";
import pharmazoneLogo from "@/assets/pharmazone-logo.png";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between">
          <div className="flex items-center gap-2">
            <img src={pharmazoneLogo} alt="Pharmazone Pharmacy Farwaniya Two" className="h-16" />
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Home
            </a>
            <a href="#about" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              About Us
            </a>
            <a href="#services" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Services
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <a href="#contact" className="hidden lg:flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
              <Phone className="h-4 w-4" />
              <span>Contact Us</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
