export function HowItWorks() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">From data to profit in 3 steps.</h2>
          <p className="text-text-muted text-lg">No complex coding or data science degree required.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

          {[
            { step: '01', title: 'Connect & Explore', desc: 'Link your exchange via secure API or simply use our web dashboard to explore the markets.' },
            { step: '02', title: 'Analyze Signals', desc: 'Receive real-time AI alerts on high-probability setups, complete with entry, stop-loss, and targets.' },
            { step: '03', title: 'Execute Smarter', desc: 'Place trades with confidence knowing you have institutional-grade data backing your decisions.' }
          ].map((item, idx) => (
            <div key={idx} className="relative flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full glass border-white/10 flex items-center justify-center text-3xl font-display font-bold text-white mb-6 relative z-10 bg-background">
                {item.step}
              </div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-text-muted">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
