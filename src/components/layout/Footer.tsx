import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center">
                <span className="text-secondary-foreground font-bold text-lg">C</span>
              </div>
              <span className="text-xl font-serif font-bold">Revival Company</span>
            </div>
            <p className="text-primary-foreground/80 text-sm mb-6">
              Crafting exceptional timepieces since 2010. Swiss precision, timeless design.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-secondary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-secondary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-secondary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-secondary transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Collections */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Collections</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-primary-foreground/80 hover:text-secondary transition-colors">Classic Watches</a></li>
              <li><a href="#" className="text-primary-foreground/80 hover:text-secondary transition-colors">Sport Chronographs</a></li>
              <li><a href="#" className="text-primary-foreground/80 hover:text-secondary transition-colors">Dress Watches</a></li>
              <li><a href="#" className="text-primary-foreground/80 hover:text-secondary transition-colors">Limited Editions</a></li>
              <li><a href="#" className="text-primary-foreground/80 hover:text-secondary transition-colors">Vintage Collection</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Customer Service</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-primary-foreground/80 hover:text-secondary transition-colors">Warranty Information</a></li>
              <li><a href="#" className="text-primary-foreground/80 hover:text-secondary transition-colors">Watch Service</a></li>
              <li><a href="#" className="text-primary-foreground/80 hover:text-secondary transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="text-primary-foreground/80 hover:text-secondary transition-colors">Size Guide</a></li>
              <li><a href="#" className="text-primary-foreground/80 hover:text-secondary transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-primary-foreground/80 hover:text-secondary transition-colors">About Revival Company</a></li>
              <li><a href="#" className="text-primary-foreground/80 hover:text-secondary transition-colors">Our Craftsmen</a></li>
              <li><a href="#" className="text-primary-foreground/80 hover:text-secondary transition-colors">Sustainability</a></li>
              <li><a href="#" className="text-primary-foreground/80 hover:text-secondary transition-colors">Press</a></li>
              <li><a href="#" className="text-primary-foreground/80 hover:text-secondary transition-colors">Careers</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-primary-foreground/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/70">
            <p>&copy; 2024 Revival Company Watches. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-secondary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-secondary transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-secondary transition-colors">Cookie Settings</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
