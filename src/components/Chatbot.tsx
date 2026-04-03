import { MessageSquare, X, Send, BrainCircuit } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Toggle Button */}
      <button 
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 w-14 h-14 rounded-full bg-primary text-background flex items-center justify-center shadow-lg hover:scale-105 transition-transform z-50 ${isOpen ? 'hidden' : 'flex'}`}
      >
        <MessageSquare className="w-6 h-6" />
      </button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 w-80 sm:w-96 h-[500px] glass-card rounded-2xl border border-white/10 z-50 flex flex-col overflow-hidden shadow-2xl"
          >
            {/* Header */}
            <div className="p-4 border-b border-white/10 bg-[#0A0A0A] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <BrainCircuit className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <div className="font-bold text-sm">Quantster AI</div>
                  <div className="text-xs text-primary flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary"></span> Online
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-text-muted hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-4 bg-[#050505]">
              <div className="self-start bg-surface border border-white/5 p-3 rounded-2xl rounded-tl-sm max-w-[85%] text-sm text-gray-300">
                Hi there! I'm the Quantster AI assistant. I can answer questions about our predictive models, pricing, or give you a quick market overview. What would you like to know?
              </div>
              <div className="self-end bg-primary text-background p-3 rounded-2xl rounded-tr-sm max-w-[85%] text-sm font-medium">
                What's the current sentiment on BTC?
              </div>
              <div className="self-start bg-surface border border-white/5 p-3 rounded-2xl rounded-tl-sm max-w-[85%] text-sm text-gray-300">
                <div className="font-bold text-white mb-1">BTC/USD Analysis:</div>
                Our NLP models indicate a <span className="text-primary font-bold">Bullish (78%)</span> sentiment over the last 24h. Whale accumulation has increased by 4.2% since yesterday.
              </div>
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-white/10 bg-[#0A0A0A]">
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Ask about crypto or our platform..." 
                  className="w-full bg-surface border border-white/10 rounded-full py-2.5 pl-4 pr-10 text-sm focus:outline-none focus:border-primary/50 text-white placeholder:text-gray-600"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary/20 transition-colors">
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
