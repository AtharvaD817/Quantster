import { Star } from 'lucide-react';

export function Testimonials() {
  const reviews = [
    {
      name: "Alex M.",
      role: "Day Trader",
      content: "Quantster's AI signals caught the BTC breakout 4 hours before it happened. The subscription paid for itself in one trade.",
      roi: "+34% ROI this month"
    },
    {
      name: "Sarah K.",
      role: "Swing Trader",
      content: "I used to spend 5 hours a day looking at charts. Now I just check the dashboard risk scores and execute. It's completely changed my workflow.",
      roi: "Saved 20hrs/week"
    },
    {
      name: "David R.",
      role: "Fund Manager",
      content: "The whale tracking and sentiment analysis combined give an edge that retail traders simply don't have access to otherwise.",
      roi: "Reduced drawdown by 15%"
    }
  ];

  return (
    <section id="testimonials" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Don't just take our word for it.</h2>
          <p className="text-text-muted text-lg">Join thousands of traders who have upgraded their edge.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review, idx) => (
            <div key={idx} className="glass-card p-8 rounded-2xl flex flex-col h-full">
              <div className="flex gap-1 mb-6">
                {[1,2,3,4,5].map(star => <Star key={star} className="w-4 h-4 fill-primary text-primary" />)}
              </div>
              <p className="text-gray-300 mb-8 flex-1">"{review.content}"</p>
              <div className="border-t border-white/10 pt-6 mt-auto">
                <div className="font-bold text-white">{review.name}</div>
                <div className="text-sm text-text-muted mb-2">{review.role}</div>
                <div className="inline-block px-2 py-1 rounded bg-primary/10 text-primary text-xs font-bold">
                  {review.roi}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
