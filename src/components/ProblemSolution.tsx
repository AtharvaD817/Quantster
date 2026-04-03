import { motion } from 'motion/react';
import { AlertTriangle, BrainCircuit, LineChart, Search, TrendingDown, Wallet } from 'lucide-react';

export function ProblemSolution() {
  return (
    <section id="platform" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Problem Section */}
        <div className="mb-32">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Trading crypto is broken.</h2>
            <p className="text-text-muted text-lg">Most traders lose money because they rely on emotion, outdated news, and gut feelings in a market driven by algorithms.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="glass-card p-8 rounded-2xl border-red-500/20 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-red-500/50 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform"></div>
              <TrendingDown className="w-10 h-10 text-red-400 mb-6" />
              <h3 className="text-xl font-bold mb-3">Market Volatility</h3>
              <p className="text-text-muted">Sudden drops wipe out portfolios before you even get the alert.</p>
            </div>
            <div className="glass-card p-8 rounded-2xl border-orange-500/20 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-orange-500/50 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform"></div>
              <AlertTriangle className="w-10 h-10 text-orange-400 mb-6" />
              <h3 className="text-xl font-bold mb-3">Emotional Trading</h3>
              <p className="text-text-muted">FOMO buying at the top and panic selling at the bottom destroys ROI.</p>
            </div>
            <div className="glass-card p-8 rounded-2xl border-blue-500/20 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-blue-500/50 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform"></div>
              <Search className="w-10 h-10 text-blue-400 mb-6" />
              <h3 className="text-xl font-bold mb-3">Information Overload</h3>
              <p className="text-text-muted">Too many charts, conflicting Twitter gurus, and noise to make clear decisions.</p>
            </div>
          </div>
        </div>

        {/* Solution Section */}
        <div>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4">The Quantster Edge</div>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Trade like a machine.</h2>
            <p className="text-text-muted text-lg">We level the playing field by giving you the same predictive models used by institutional quant funds.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: BrainCircuit, title: "AI Predictions", desc: "Proprietary ML models forecast price action with 92% historical accuracy.", benefit: "Front-run the market" },
              { icon: Search, title: "Whale Tracking", desc: "Monitor large wallet movements in real-time across multiple chains.", benefit: "Follow the smart money" },
              { icon: LineChart, title: "Sentiment Analysis", desc: "NLP algorithms scan Twitter, Reddit, and news to gauge market fear/greed.", benefit: "Fade the crowd" },
              { icon: Wallet, title: "Portfolio Insights", desc: "Automated risk scoring and rebalancing suggestions for your holdings.", benefit: "Protect your capital" }
            ].map((feature, idx) => (
              <div key={idx} className="glass p-6 rounded-xl hover:bg-white/5 transition-colors">
                <div className="w-12 h-12 rounded-lg bg-surface flex items-center justify-center mb-6 border border-white/10">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                <p className="text-sm text-text-muted mb-4">{feature.desc}</p>
                <div className="text-xs font-mono text-secondary flex items-center gap-1">
                  <span className="w-1 h-1 rounded-full bg-secondary"></span> {feature.benefit}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
