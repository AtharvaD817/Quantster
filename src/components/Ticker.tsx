import { ArrowDownRight, ArrowUpRight } from 'lucide-react';

const signals = [
  { pair: 'BTC/USD', action: 'STRONG BUY', price: '$64,230.50', change: '+2.4%', up: true },
  { pair: 'ETH/USD', action: 'HOLD', price: '$3,450.20', change: '-0.8%', up: false },
  { pair: 'SOL/USD', action: 'BUY', price: '$145.80', change: '+5.2%', up: true },
  { pair: 'AVAX/USD', action: 'SELL', price: '$35.40', change: '-1.2%', up: false },
  { pair: 'LINK/USD', action: 'BUY', price: '$18.90', change: '+1.5%', up: true },
  { pair: 'DOGE/USD', action: 'HOLD', price: '$0.12', change: '0.0%', up: true },
];

export function Ticker() {
  // Duplicate for seamless marquee
  const items = [...signals, ...signals, ...signals];

  return (
    <div className="w-full bg-surface border-y border-white/5 overflow-hidden py-3">
      <div className="flex w-[200%] animate-marquee">
        {items.map((signal, idx) => (
          <div key={idx} className="flex items-center gap-4 px-8 border-r border-white/5 shrink-0">
            <span className="font-mono font-medium text-white">{signal.pair}</span>
            <span className={`text-xs font-bold px-2 py-1 rounded ${
              signal.action.includes('BUY') ? 'bg-primary/20 text-primary' : 
              signal.action === 'SELL' ? 'bg-red-500/20 text-red-500' : 
              'bg-white/10 text-white'
            }`}>
              {signal.action}
            </span>
            <span className="font-mono text-text-muted">{signal.price}</span>
            <span className={`flex items-center text-sm font-mono ${signal.up ? 'text-primary' : 'text-red-500'}`}>
              {signal.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
              {signal.change}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
