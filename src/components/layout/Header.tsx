import { Search, ShoppingCart, User, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border shadow-[var(--shadow-soft)]">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <a href="/" className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">C</span>
              </div>
              <span className="text-xl font-serif font-bold text-foreground">Revival Company</span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            <a href="#" className="text-sm font-medium text-foreground hover:text-primary transition-[var(--transition-smooth)]">
              Collections
            </a>
            <a href="#" className="text-sm font-medium text-foreground hover:text-primary transition-[var(--transition-smooth)]">
              Men
            </a>
            <a href="#" className="text-sm font-medium text-foreground hover:text-primary transition-[var(--transition-smooth)]">
              Women
            </a>
            <a href="#" className="text-sm font-medium text-foreground hover:text-primary transition-[var(--transition-smooth)]">
              About
            </a>
            <a href="#" className="text-sm font-medium text-foreground hover:text-primary transition-[var(--transition-smooth)]">
              Contact
            </a>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" className="hidden sm:inline-flex">
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <User className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-accent text-accent-foreground text-xs flex items-center justify-center">
                0
              </span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2 border-t border-border mt-2">
            <a href="#" className="block px-3 py-2 text-sm font-medium text-foreground hover:bg-muted rounded-md">
              Collections
            </a>
            <a href="#" className="block px-3 py-2 text-sm font-medium text-foreground hover:bg-muted rounded-md">
              Men
            </a>
            <a href="#" className="block px-3 py-2 text-sm font-medium text-foreground hover:bg-muted rounded-md">
              Women
            </a>
            <a href="#" className="block px-3 py-2 text-sm font-medium text-foreground hover:bg-muted rounded-md">
              About
            </a>
            <a href="#" className="block px-3 py-2 text-sm font-medium text-foreground hover:bg-muted rounded-md">
              Contact
            </a>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
