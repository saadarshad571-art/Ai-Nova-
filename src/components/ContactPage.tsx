import React, { useState } from 'react';
import { Mail, MessageSquare, Send, CheckCircle2, Sparkles, MapPin, Globe } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="py-16 bg-slate-950 text-slate-100 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-500/30 text-xs font-semibold">
            <Mail className="w-3.5 h-3.5" />
            <span>Get in Touch</span>
          </div>
          <h1 className="text-4xl font-extrabold font-heading text-white">Contact AI Nova</h1>
          <p className="text-sm text-slate-300 max-w-lg mx-auto">
            Have a question about an AI tool, course syllabus, partnership opportunity, or digital marketing guide? We are here to help.
          </p>
        </div>

        {/* Form Container */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
            <h3 className="text-lg font-bold font-heading text-white">Contact Details</h3>
            
            <div className="space-y-4 text-xs text-slate-300">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-slate-950 text-cyan-400 border border-slate-800">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="block font-semibold text-slate-400">Email Support</span>
                  <span className="text-white">support@ainova.edu</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-slate-950 text-cyan-400 border border-slate-800">
                  <Globe className="w-4 h-4" />
                </div>
                <div>
                  <span className="block font-semibold text-slate-400">Community Hub</span>
                  <span className="text-white">AI Nova Digital Network</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-[11px] text-slate-400 space-y-1">
              <span className="font-bold text-cyan-400 block">Response Time:</span>
              <p>We typically respond to community inquiries within 24 business hours.</p>
            </div>
          </div>

          <div className="md:col-span-7 p-6 sm:p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
            {sent ? (
              <div className="p-8 text-center space-y-3 bg-emerald-950/60 border border-emerald-500/40 rounded-2xl text-emerald-300">
                <CheckCircle2 className="w-10 h-10 mx-auto text-emerald-400" />
                <h3 className="text-lg font-bold font-heading">Message Sent Successfully!</h3>
                <p className="text-xs">Thank you for reaching out to AI Nova. Our team will get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Your Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Sarah Jenkins"
                    className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Your Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="sarah@example.com"
                    className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Subject</label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Question about AI Course"
                    className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Message</label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help you?"
                    className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500 h-28"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-extrabold text-xs transition-all shadow-lg flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message to AI Nova</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
