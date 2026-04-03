export function TrustBar() {
  return (
    <section className="py-12 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-sm text-text-muted font-medium mb-8 uppercase tracking-widest">
          Trusted by 10,000+ traders and integrated with top exchanges
        </p>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          {/* Mock Exchange Logos */}
          <div className="text-xl font-display font-bold flex items-center gap-2">
            <div className="w-6 h-6 bg-yellow-500 rounded-sm transform rotate-45"></div> Bincrypto
          </div>
          <div className="text-xl font-display font-bold flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-500 rounded-full"></div> CoinVault
          </div>
          <div className="text-xl font-display font-bold flex items-center gap-2">
            <div className="w-6 h-6 border-2 border-white rounded-sm"></div> KrakenX
          </div>
          <div className="text-xl font-display font-bold flex items-center gap-2">
            <div className="w-6 h-6 bg-green-500 rounded-tl-lg rounded-br-lg"></div> BitTrade
          </div>
        </div>
      </div>
    </section>
  );
}
