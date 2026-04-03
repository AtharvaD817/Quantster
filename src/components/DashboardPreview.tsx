import { motion } from 'motion/react';
import { Activity, ArrowRight, BarChart3, Bell, ChevronDown, PieChart, BrainCircuit } from 'lucide-react';

export function DashboardPreview() {
  return (
    <section className="py-24 bg-surface relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[500px] bg-primary/5 blur-[150px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Institutional-grade dashboard.</h2>
            <p className="text-text-muted text-lg max-w-xl">Everything you need to execute profitable trades, unified in one lightning-fast interface.</p>
          </div>
          <button className="mt-6 md:mt-0 bg-white text-black hover:bg-gray-200 px-6 py-3 rounded-lg font-semibold transition-colors flex items-center gap-2">
            Try Live Demo <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Dashboard Mockup */}
        <div className="rounded-2xl border border-white/10 bg-[#0A0A0A] shadow-2xl overflow-hidden flex flex-col">
          {/* Topbar */}
          <div className="h-14 border-b border-white/10 flex items-center justify-between px-6 bg-[#0F0F0F]">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-primary" />
                <span className="font-display font-bold text-sm">Quantster</span>
              </div>
              <div className="hidden md:flex items-center gap-4 text-xs font-medium text-text-muted">
                <span className="text-white">Overview</span>
                <span>Signals</span>
                <span>Screener</span>
                <span>Portfolio</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Bell className="w-4 h-4 text-text-muted" />
              <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-primary to-secondary"></div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex flex-1 min-h-[500px]">
            {/* Sidebar */}
            <div className="w-64 border-r border-white/10 p-4 hidden lg:block bg-[#0A0A0A]">
              <div className="text-xs font-mono text-text-muted mb-4 uppercase tracking-wider">Active Signals</div>
              <div className="space-y-2">
                {[
                  { pair: 'BTC/USDT', type: 'Long', entry: '64,200', target: '68,500', prob: '94%' },
                  { pair: 'SOL/USDT', type: 'Long', entry: '142.50', target: '160.00', prob: '88%' },
                  { pair: 'ADA/USDT', type: 'Short', entry: '0.45', target: '0.38', prob: '82%' },
                ].map((sig, i) => (
                  <div key={i} className="p-3 rounded-lg border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] cursor-pointer transition-colors">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-bold text-sm">{sig.pair}</span>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${sig.type === 'Long' ? 'bg-primary/20 text-primary' : 'bg-red-500/20 text-red-500'}`}>{sig.type}</span>
                    </div>
                    <div className="flex justify-between text-xs text-text-muted">
                      <span>Entry: {sig.entry}</span>
                      <span className="text-secondary">{sig.prob} Win</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Chart Area */}
            <div className="flex-1 p-6 flex flex-col">
              <div className="flex justify-between items-end mb-6">
                <div>
                  <h1 className="text-2xl font-bold font-mono">BTC/USDT</h1>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xl text-primary font-mono">$64,820.50</span>
                    <span className="text-sm text-primary bg-primary/10 px-2 py-0.5 rounded">+2.45%</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  {['1H', '4H', '1D', '1W'].map(tf => (
                    <button key={tf} className={`px-3 py-1 text-xs font-medium rounded ${tf === '1D' ? 'bg-white/10 text-white' : 'text-text-muted hover:text-white'}`}>{tf}</button>
                  ))}
                </div>
              </div>

              {/* Mock Chart */}
              <div className="flex-1 border border-white/5 rounded-xl bg-[#0F0F0F] relative overflow-hidden p-4 flex items-end">
                {/* Grid lines */}
                <div className="absolute inset-0 flex flex-col justify-between p-4 pointer-events-none opacity-20">
                  {[1,2,3,4,5].map(i => <div key={i} className="w-full h-px bg-white/20"></div>)}
                </div>
                
                {/* Mock Candlesticks/Line */}
                <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                  <path d="M0,80 L10,75 L20,85 L30,60 L40,65 L50,40 L60,50 L70,30 L80,35 L90,15 L100,20" fill="none" stroke="url(#gradient)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                  <path d="M0,80 L10,75 L20,85 L30,60 L40,65 L50,40 L60,50 L70,30 L80,35 L90,15 L100,20 L100,100 L0,100 Z" fill="url(#fillGradient)" opacity="0.2" />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#00FFA3" />
                      <stop offset="100%" stopColor="#00E5FF" />
                    </linearGradient>
                    <linearGradient id="fillGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#00FFA3" />
                      <stop offset="100%" stopColor="transparent" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* AI Overlay Mock */}
                <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 glass px-3 py-2 rounded-lg border-primary/30 flex items-center gap-2">
                  <BrainCircuit className="w-4 h-4 text-primary" />
                  <div className="text-xs">
                    <div className="font-bold text-white">AI Breakout Detected</div>
                    <div className="text-text-muted">Target: $68,500</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
