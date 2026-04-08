// components/Newsletter.tsx
import { Mail } from 'lucide-react';

export default function Newsletter() {
  return (
    <section className="py-24 bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 blur-3xl"></div>
      <div className="relative max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Mail className="w-20 h-20 mx-auto mb-8 text-white/80" />
        <h2 className="text-4xl lg:text-5xl font-black mb-6">
          Get 10% OFF Your First Order
        </h2>
        <p className="text-xl text-emerald-100/90 mb-12 max-w-lg mx-auto leading-relaxed">
          Join 50K+ customers for exclusive deals and skincare tips
        </p>
        <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <input 
            type="email" 
            placeholder="Enter your email"
            className="flex-1 px-6 py-4 rounded-2xl text-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/70 focus:outline-none focus:border-white/50 transition-all"
          />
          <button className="px-10 py-4 bg-white text-emerald-600 font-bold rounded-2xl shadow-2xl hover:shadow-3xl hover:-translate-y-1 transition-all duration-300 text-lg whitespace-nowrap">
            Subscribe Now
          </button>
        </div>
        <p className="text-sm text-emerald-200/80 mt-6">
          No spam. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}