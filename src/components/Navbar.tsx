import { motion } from 'motion/react';
import { Activity, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass border-b border-white/10 py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-primary/20 flex items-center justify-center border border-primary/50">
            <Activity className="w-5 h-5 text-primary" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight">Quantster</span>
        </div>
        
        <nav className="hidden md:flex items-center gap-8">
          <a href="#platform" className="text-sm text-text-muted hover:text-white transition-colors">Platform</a>
          <a href="#features" className="text-sm text-text-muted hover:text-white transition-colors">Features</a>
          <a href="#testimonials" className="text-sm text-text-muted hover:text-white transition-colors">Results</a>
          <a href="#pricing" className="text-sm text-text-muted hover:text-white transition-colors">Pricing</a>
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <a href="#" className="text-sm font-medium hover:text-primary transition-colors">Log In</a>
          <button className="bg-primary hover:bg-primary-hover text-background px-5 py-2 rounded-md font-semibold text-sm transition-all glow-primary">
            Start Free Trial
          </button>
        </div>

        <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>
      
      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full glass border-b border-white/10 p-6 flex flex-col gap-4">
          <a href="#platform" className="text-text-muted hover:text-white" onClick={() => setMobileMenuOpen(false)}>Platform</a>
          <a href="#features" className="text-text-muted hover:text-white" onClick={() => setMobileMenuOpen(false)}>Features</a>
          <a href="#testimonials" className="text-text-muted hover:text-white" onClick={() => setMobileMenuOpen(false)}>Results</a>
          <a href="#pricing" className="text-text-muted hover:text-white" onClick={() => setMobileMenuOpen(false)}>Pricing</a>
          <div className="h-px bg-white/10 w-full my-2"></div>
          <button className="bg-primary text-background px-5 py-3 rounded-md font-semibold w-full">Start Free Trial</button>
        </div>
      )}
    </header>
  );
}
