import React from 'react';
import { X, ShieldCheck } from 'lucide-react';

interface LegalModalProps {
  type: 'privacy' | 'terms' | 'cookies' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  if (!type) return null;

  const titles = {
    privacy: 'AI Nova Privacy Policy',
    terms: 'AI Nova Terms of Service',
    cookies: 'AI Nova Cookie Policy',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden p-6 sm:p-8 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-cyan-400" />
            <h3 className="text-lg font-bold text-white font-heading">{titles[type]}</h3>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-full text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto text-xs text-slate-300 space-y-3 leading-relaxed">
          <p className="font-semibold text-slate-200">Last updated: January 2026</p>
          <p>
            Welcome to AI Nova. Your trust and privacy are paramount to us. AI Nova provides educational content, AI tool recommendations, courses, and digital marketing tutorials.
          </p>

          <h4 className="font-bold text-white font-heading pt-2">1. Information Collection & Usage</h4>
          <p>
            We collect basic information required for account registration and newsletter delivery. We do not sell personal data to third parties.
          </p>

          <h4 className="font-bold text-white font-heading pt-2">2. External Links & AI Tool Partners</h4>
          <p>
            AI Nova links to official third-party AI tool providers (e.g., OpenAI, Anthropic, Google Gemini). Users are encouraged to review the terms and privacy rules of external services.
          </p>

          <h4 className="font-bold text-white font-heading pt-2">3. Educational Disclaimer</h4>
          <p>
            All AI tools, prompt examples, and marketing templates are provided for educational purposes to foster skills and digital growth.
          </p>
        </div>

        <div className="pt-2 border-t border-slate-800 text-right">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs"
          >
            Close Window
          </button>
        </div>
      </div>
    </div>
  );
};
