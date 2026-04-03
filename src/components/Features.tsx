import { CheckCircle2 } from 'lucide-react';

export function Features() {
  const features = [
    "Real-time Telegram & Discord alerts",
    "Predictive AI price modeling",
    "Historical backtesting engine",
    "Multi-exchange API integration",
    "Dynamic risk scoring per asset",
    "Automated portfolio optimization",
    "Fear & Greed index overlay",
    "On-chain whale wallet tracking"
  ];

  return (
    <section id="features" className="py-24 bg-surface border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Everything you need to dominate the market.</h2>
            <p className="text-text-muted text-lg mb-8">Quantster replaces your fragmented stack of charting tools, news aggregators, and alert bots with one unified intelligence platform.</p>
            
            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-gray-300">{feature}</span>
                </div>
              ))}
            </div>

            <button className="mt-10 bg-white/5 hover:bg-white/10 border border-white/10 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
              View Full Feature List
            </button>
          </div>
          
          <div className="relative">
            {/* Abstract Tech Visual */}
            <div className="aspect-square rounded-full border border-white/10 flex items-center justify-center relative">
              <div className="absolute inset-0 rounded-full border border-primary/20 animate-[spin_60s_linear_infinite]"></div>
              <div className="absolute inset-4 rounded-full border border-secondary/20 animate-[spin_40s_linear_infinite_reverse]"></div>
              <div className="w-3/4 h-3/4 rounded-full glass flex items-center justify-center flex-col text-center p-8">
                <div className="text-5xl font-display font-bold text-white mb-2">92%</div>
                <div className="text-sm text-text-muted">Historical accuracy on 1D timeframe predictions</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
