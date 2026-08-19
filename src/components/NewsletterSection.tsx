import React, { useState } from 'react';
import { Mail, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';

export const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(true);
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!consent) {
      setError('Please check the consent box to subscribe.');
      return;
    }

    setError('');
    setSubscribed(true);
  };

  return (
    <section className="py-16 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 border-t border-slate-800" id="newsletter-section">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative p-8 sm:p-12 rounded-3xl bg-slate-950 border border-slate-800/80 shadow-2xl overflow-hidden text-center space-y-6">
          {/* Subtle Background Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-cyan-500/10 blur-[90px] rounded-full pointer-events-none" />

          <div className="relative z-10 space-y-3 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-500/30 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Weekly AI Digest</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
              Stay Ahead with AI
            </h2>

            <p className="text-sm sm:text-base text-slate-300">
              Get useful AI tools, practical tutorials, course announcements, and digital marketing tips delivered directly to your inbox every week.
            </p>
          </div>

          {subscribed ? (
            <div className="p-6 rounded-2xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 max-w-md mx-auto space-y-2 animate-in fade-in zoom-in duration-300">
              <CheckCircle2 className="w-8 h-8 mx-auto text-emerald-400" />
              <h3 className="text-lg font-bold font-heading">You are subscribed to AI Nova!</h3>
              <p className="text-xs text-emerald-300/80">
                Welcome aboard! Check your email inbox for our welcome prompt library download.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="max-w-lg mx-auto space-y-4">
              <div className="flex flex-col sm:flex-row items-center gap-2">
                <div className="relative w-full">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address..."
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-cyan-500 placeholder-slate-500"
                    id="newsletter-email-input"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 via-cyan-300 to-blue-400 hover:from-cyan-300 hover:to-blue-300 text-slate-950 font-extrabold text-xs transition-all shadow-lg shadow-cyan-500/20 whitespace-nowrap"
                  id="subscribe-newsletter-btn"
                >
                  Subscribe Free
                </button>
              </div>

              {error && <p className="text-xs text-red-400 font-medium">{error}</p>}

              <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400">
                <input
                  type="checkbox"
                  id="consent-check"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="rounded bg-slate-900 border-slate-800 text-cyan-500 focus:ring-0"
                />
                <label htmlFor="consent-check" className="cursor-pointer">
                  I agree to receive educational AI emails. Zero spam. Unsubscribe anytime.
                </label>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
