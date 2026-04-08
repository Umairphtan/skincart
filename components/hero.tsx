"use client"
import Link from 'next/link';
import Image from 'next/image';
import { 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Package, 
  Leaf 
} from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-80px)] lg:min-h-screen overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-teal-50/50 to-white"></div>
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-emerald-400/10 to-teal-400/10 rounded-full blur-3xl animate-float1"></div>
        <div className="absolute top-1/2 right-20 w-96 h-96 bg-gradient-to-r from-teal-400/5 to-emerald-400/5 rounded-full blur-3xl animate-float2"></div>
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-gradient-to-r from-emerald-300/10 to-teal-300/10 rounded-full blur-2xl animate-float3"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 lg:pt-28 pb-20 lg:pb-32">
        <div className="grid lg:grid-cols-2 items-center gap-12 lg:gap-20">
          
          {/* Left Content */}
          <div className="lg:pr-12 space-y-8 lg:space-y-12">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-200/50 rounded-full text-emerald-700 font-semibold text-sm backdrop-blur-sm">
              <Sparkles className="w-4 h-4" />
              50K+ Happy Customers
            </div>

            {/* Main Heading */}
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black leading-tight tracking-tight mb-6">
                <span className="bg-gradient-to-r from-gray-900 via-emerald-900 to-teal-900 bg-clip-text text-transparent">
                  Premium Skincare
                </span>
                <span className="block bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 bg-clip-text text-transparent">
                  Marketplace
                </span>
              </h1>
              <p className="text-xl sm:text-2xl lg:text-2xl text-gray-600 font-medium max-w-lg leading-relaxed">
                Trusted brands. Best prices. Natural ingredients. 
                Dermatologist approved results.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:gap-8 max-w-2xl">
              <div className="text-center p-4 rounded-2xl bg-white/60 backdrop-blur-sm border border-emerald-100/50 shadow-lg">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-black bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-2">
                  50K+
                </div>
                <div className="text-sm text-emerald-700 font-semibold">Happy Customers</div>
              </div>
              <div className="text-center p-4 rounded-2xl bg-white/60 backdrop-blur-sm border border-emerald-100/50 shadow-lg">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-black bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-2">
                  100+
                </div>
                <div className="text-sm text-emerald-700 font-semibold">Brands</div>
              </div>
              <div className="text-center p-4 rounded-2xl bg-white/60 backdrop-blur-sm border border-emerald-100/50 shadow-lg">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-black bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-2">
                  24h
                </div>
                <div className="text-sm text-emerald-700 font-semibold">Delivery</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href="/products"
                className="group bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-bold py-4 px-8 rounded-2xl shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 active:translate-y-0 transition-all duration-300 text-lg flex items-center gap-3 w-full sm:w-auto justify-center"
              >
                Shop Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
              </Link>
              <Link
                href="/about"
                className="flex items-center justify-center gap-3 font-semibold py-4 px-8 border-2 border-emerald-500/50 text-emerald-700 hover:bg-emerald-500/10 hover:border-emerald-500 rounded-2xl transition-all duration-300 hover:shadow-xl w-full sm:w-auto"
              >
                <ShieldCheck className="w-5 h-5" />
                Why SkinMart?
              </Link>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="relative w-full h-80 lg:h-96 xl:h-[500px] rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-emerald-500/5 to-teal-500/5 border border-emerald-200/30">
              {/* Decorative elements */}
              <div className="absolute top-8 -right-8 w-32 h-32 bg-gradient-to-r from-emerald-400/20 to-teal-400/20 rounded-full blur-xl animate-pulse"></div>
              <div className="absolute bottom-12 left-8 w-24 h-24 bg-gradient-to-r from-teal-400/20 to-emerald-400/20 rounded-full blur-lg animate-bounce [animation-delay:1s]"></div>
              
              {/* Main Product Image */}
              <div className="absolute inset-0 flex items-center justify-center p-8 lg:p-12">
                <div className="relative w-full max-w-md h-64 lg:h-80 bg-gradient-to-br from-white/80 to-emerald-50/50 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/50 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 lg:w-40 lg:h-40 mx-auto bg-gradient-to-br from-emerald-400/30 to-teal-400/30 rounded-2xl flex items-center justify-center mb-4 shadow-xl">
                      <Leaf className="w-12 h-12 lg:w-16 lg:h-16 text-emerald-600 mx-auto" />
                    </div>
                    <h3 className="font-bold text-xl lg:text-2xl text-emerald-900 mb-2">Skincare</h3>
                    <p className="text-emerald-700 font-semibold text-sm lg:text-base">Premium Collection</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float1 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-20px) rotate(120deg); }
          66% { transform: translateY(-10px) rotate(240deg); }
        }
        @keyframes float2 {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-30px) scale(1.05); }
        }
        @keyframes float3 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-25px); }
        }
        .animate-float1 { animation: float1 8s ease-in-out infinite; }
        .animate-float2 { animation: float2 10s ease-in-out infinite; }
        .animate-float3 { animation: float3 12s ease-in-out infinite; }
      `}</style>
    </section>
  );
}