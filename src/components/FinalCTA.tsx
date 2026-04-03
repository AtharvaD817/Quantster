import { ArrowRight } from 'lucide-react';

export function FinalCTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/10 pointer-events-none"></div>
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">Stop guessing. <br/>Start trading with data.</h2>
        <p className="text-xl text-text-muted mb-10 max-w-2xl mx-auto">Join the smart money. Get instant access to institutional-grade analytics and AI predictions today.</p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="w-full sm:w-auto bg-primary hover:bg-primary-hover text-background px-8 py-4 rounded-lg font-semibold text-lg transition-all glow-primary-lg flex items-center justify-center gap-2">
            Start Free Trial <ArrowRight className="w-5 h-5" />
          </button>
          <button className="w-full sm:w-auto glass hover:bg-white/5 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all flex items-center justify-center gap-2">
            Book a Demo
          </button>
        </div>
      </div>
    </section>
  );
}
