'use client';

import { useState } from 'react';
import { useAuth } from '@/context/authcontext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/btn';
import { Input } from '@/components/input';
import { Card, CardContent } from '@/components/card';
import { 
  User, 
  Mail, 
  Lock, 
  ArrowRight, 
  Sparkles,
  Leaf,
  Droplets,
  UserPlus
} from 'lucide-react';

export default function SignupPage() {
  const [credentials, setCredentials] = useState({
    username: '',
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { signup } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await signup(credentials);
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8 overflow-hidden relative">
      {/* Animated Background - Same as Login */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-rose-50 via-pink-50 to-peach-50"></div>
        
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-pink-200/30 to-rose-200/30 rounded-full blur-xl animate-float1"></div>
        <div className="absolute top-40 right-20 w-48 h-48 bg-gradient-to-r from-peach-200/20 to-amber-200/20 rounded-full blur-2xl animate-float2"></div>
        <div className="absolute bottom-32 left-1/4 w-24 h-24 bg-gradient-to-r from-rose-300/40 to-pink-300/40 rounded-full blur-lg animate-float3"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-gradient-to-r from-peach-200/30 to-amber-200/30 rounded-full blur-xl animate-float4"></div>
      </div>

      <div className="relative z-10 w-full max-w-md sm:max-w-lg lg:max-w-xl xl:max-w-2xl">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-12 lg:mb-16">
          <div className="mx-auto w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 bg-gradient-to-r from-pink-400 via-rose-400 to-peach-400 rounded-2xl flex items-center justify-center mb-6 shadow-2xl border-4 border-white/50">
            <UserPlus className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-white drop-shadow-lg" />
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-gray-900 via-rose-900 to-pink-900 bg-clip-text text-transparent mb-4">
            Join GlowSkin
          </h1>
          <p className="text-lg sm:text-xl text-rose-700/80 font-medium max-w-md mx-auto leading-relaxed">
            Start your glowing journey today ✨
          </p>
        </div>

        {/* Main Card */}
        <Card className="shadow-2xl border-0 bg-white/90 backdrop-blur-xl overflow-hidden">
          <CardContent className="p-6 sm:p-8 lg:p-10 space-y-6">
            {/* Error Message */}
            {error && (
              <div className="p-4 bg-gradient-to-r from-rose-50 to-pink-50 border border-rose-200 rounded-2xl text-sm shadow-sm animate-in slide-in-from-top-2 duration-300">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-rose-400 rounded-full mt-2 flex-shrink-0 animate-pulse"></div>
                  <span className="font-medium text-rose-800 leading-relaxed">{error}</span>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Username Input */}
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2">
                  <User className="w-4 h-4 text-rose-500" />
                  Username
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-rose-400 group-focus-within:text-rose-500 transition-colors" />
                  </div>
                  <Input
                    type="text"
                    placeholder="Your username"
                    className="pl-12 pr-4 py-4 w-full text-lg border-2 border-rose-100 focus:border-rose-300 focus:ring-4 focus:ring-rose-100/50 rounded-2xl shadow-sm transition-all duration-300 bg-rose-50/50 hover:bg-rose-50"
                    value={credentials.username}
                    onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                    required
                  />
                </div>
              </div>

              {/* Email Input */}
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2">
                  <Mail className="w-4 h-4 text-rose-500" />
                  Email Address
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-rose-400 group-focus-within:text-rose-500 transition-colors" />
                  </div>
                  <Input
                    type="email"
                    placeholder="your@email.com"
                    className="pl-12 pr-4 py-4 w-full text-lg border-2 border-rose-100 focus:border-rose-300 focus:ring-4 focus:ring-rose-100/50 rounded-2xl shadow-sm transition-all duration-300 bg-rose-50/50 hover:bg-rose-50"
                    value={credentials.email}
                    onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              {/* Password Input */}
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2">
                  <Lock className="w-4 h-4 text-rose-500" />
                  Password
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-rose-400 group-focus-within:text-rose-500 transition-colors" />
                  </div>
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className="pl-12 pr-12 py-4 w-full text-lg border-2 border-rose-100 focus:border-rose-300 focus:ring-4 focus:ring-rose-100/50 rounded-2xl shadow-sm transition-all duration-300 bg-rose-50/50 hover:bg-rose-50"
                    value={credentials.password}
                    onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                    required
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-4 flex items-center"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <svg className="h-5 w-5 text-gray-400 hover:text-rose-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      {showPassword ? (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      ) : (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                      )}
                    </svg>
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <Button 
                type="submit" 
                className="w-full h-14 text-lg font-bold bg-gradient-to-r from-pink-500 via-rose-500 to-peach-500 hover:from-pink-600 hover:via-rose-600 hover:to-peach-600 shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none rounded-2xl border-0"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Creating Account...
                  </>
                ) : (
                  <>
                    Create Account
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </Button>
            </form>

            {/* Footer Links */}
            <div className="text-center space-y-3 pt-6">
              <p className="text-sm text-gray-600">
                Already have an account?{' '}
                <Link 
                  href="/login" 
                  className="font-semibold text-rose-600 hover:text-rose-700 hover:underline transition-all duration-200 flex items-center justify-center gap-1 mx-auto"
                >
                  login
                  <Sparkles className="w-4 h-4" />
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Bottom Text */}
        <p className="text-center text-xs text-rose-500/70 mt-8 sm:mt-10">
          ✨ Join 50K+ glowing customers
        </p>
      </div>

      <style jsx>{`
        @keyframes float1 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        @keyframes float2 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-30px) rotate(90deg); }
        }
        @keyframes float3 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(360deg); }
        }
        @keyframes float4 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-25px) rotate(270deg); }
        }
        .animate-float1 { animation: float1 6s ease-in-out infinite; }
        .animate-float2 { animation: float2 8s ease-in-out infinite; }
        .animate-float3 { animation: float3 7s ease-in-out infinite; }
        .animate-float4 { animation: float4 9s ease-in-out infinite; }
      `}</style>
    </main>
  );
}