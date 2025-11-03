import { Mail, Phone, MapPin } from "lucide-react";
import pharmazoneLogo from "@/assets/pharmazone-logo.png";

const Footer = () => {
  return (
    <footer id="contact" className="bg-foreground text-background py-12 lg:py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src={pharmazoneLogo} alt="Pharmazone Pharmacy Farwaniya Two" className="h-16 brightness-0 invert" />
            </div>
            <p className="text-sm text-background/70 mb-4">Your trusted health and wellness partner in Kuwait.</p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-sm text-background/70 hover:text-primary transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="text-sm text-background/70 hover:text-primary transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="text-sm text-background/70 hover:text-primary transition-colors">
                  Services
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Categories</h3>
            <ul className="space-y-2">
              <li className="text-sm text-background/70">Skincare</li>
              <li className="text-sm text-background/70">Beauty</li>
              <li className="text-sm text-background/70">Baby Care</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-background/70">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                <span>مبنى خيمه مول، شارع دعبل الخزاعي، منطقة شمال غرب الجهراء، محافظة الجهراء
                </span>              </li>
              <li className="flex items-start gap-2 text-sm text-background/70">
                <Phone className="h-4 w-4 mt-0.5 shrink-0" />
                <span dir="ltr">+965 2221 1100</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-background/70">
                <Mail className="h-4 w-4 mt-0.5 shrink-0" />
                <span>info@alfarwaniyatwo-pharmacy.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8">
          <div className="text-center space-y-2">
            <p className="text-sm text-background/70">
              This website is owned by صيدليه فارمازون الفروانيه تو All Rights reserved © 2025.
            </p>
            <p className="text-sm text-background/70">هذا الموقع مملوك لصيدليه فارمازون الفروانيه تو© 2025</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
