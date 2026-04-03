import { Check } from 'lucide-react';

export function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-surface relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1 rounded-full bg-red-500/10 text-red-400 font-semibold text-sm mb-4 animate-pulse">Limited-time Launch Pricing</div>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Invest in your trading edge.</h2>
          <p className="text-text-muted text-lg">Choose the plan that fits your trading volume.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Free Tier */}
          <div className="glass p-8 rounded-2xl border border-white/5 flex flex-col">
            <h3 className="text-xl font-bold mb-2">Starter</h3>
            <div className="text-text-muted text-sm mb-6">For casual market observers.</div>
            <div className="text-4xl font-display font-bold mb-8">$0<span className="text-lg text-text-muted font-normal">/mo</span></div>
            <ul className="space-y-4 mb-8 flex-1">
              {['Basic market overview', 'Delayed signals (24h)', 'Top 10 coins only', 'Community access'].map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-gray-300">
                  <Check className="w-4 h-4 text-text-muted" /> {feature}
                </li>
              ))}
            </ul>
            <button className="w-full py-3 rounded-lg font-semibold bg-white/5 hover:bg-white/10 text-white transition-colors">
              Sign Up Free
            </button>
          </div>

          {/* Pro Tier */}
          <div className="glass-card p-8 rounded-2xl border-primary/50 relative flex flex-col transform md:-translate-y-4 shadow-[0_0_30px_rgba(0,255,163,0.1)]">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-background px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              Most Popular
            </div>
            <h3 className="text-xl font-bold mb-2">Pro Trader</h3>
            <div className="text-text-muted text-sm mb-6">For serious retail traders.</div>
            <div className="text-4xl font-display font-bold mb-8">$49<span className="text-lg text-text-muted font-normal">/mo</span></div>
            <ul className="space-y-4 mb-8 flex-1">
              {['Real-time AI signals', 'Full market screener', 'Whale tracking alerts', 'Portfolio risk scoring', 'Telegram & Discord bot'].map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-white">
                  <Check className="w-4 h-4 text-primary" /> {feature}
                </li>
              ))}
            </ul>
            <button className="w-full py-3 rounded-lg font-semibold bg-primary hover:bg-primary-hover text-background transition-colors glow-primary">
              Get Started Now
            </button>
          </div>

          {/* Institutional Tier */}
          <div className="glass p-8 rounded-2xl border border-white/5 flex flex-col">
            <h3 className="text-xl font-bold mb-2">Institutional</h3>
            <div className="text-text-muted text-sm mb-6">For funds and heavy volume.</div>
            <div className="text-4xl font-display font-bold mb-8">$299<span className="text-lg text-text-muted font-normal">/mo</span></div>
            <ul className="space-y-4 mb-8 flex-1">
              {['Everything in Pro', 'API access for algo trading', 'Custom backtesting', 'Dedicated account manager', 'Sub-second latency'].map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-gray-300">
                  <Check className="w-4 h-4 text-secondary" /> {feature}
                </li>
              ))}
            </ul>
            <button className="w-full py-3 rounded-lg font-semibold bg-white text-black hover:bg-gray-200 transition-colors">
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
