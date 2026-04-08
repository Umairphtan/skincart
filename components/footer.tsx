import Link from 'next/link';
import { 
  MessageCircle,  // Facebook
  Play,          // Youtube  
  Send,          // TikTok
  Phone,
  Mail,
  MapPin,
  Clock3,
  ArrowUp,
  Sparkles
} from 'lucide-react';

const socialLinks = [
  { name: 'Facebook', href: 'https://facebook.com', icon: MessageCircle },
  { name: 'TikTok', href: 'https://tiktok.com', icon: Send },
  { name: 'Youtube', href: 'https://youtube.com', icon: Play },
];

const quickLinks = [
  { name: 'Home', href: '/' },
  { name: 'Products', href: '/products' },
  { name: 'Skincare', href: '/skincare' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

const supportLinks = [
  { name: 'Help Center', href: '/help' },
  { name: 'Shipping', href: '/shipping' },
  { name: 'Returns', href: '/returns' },
  { name: 'Privacy', href: '/privacy' },
  { name: 'Terms', href: '/terms' },
];

const contactInfo = [
  { icon: MapPin, label: '123 Glow Street', detail: 'Skincare City' },
  { icon: Phone, label: '+1 (555) 123-4567', detail: '' },
  { icon: Mail, label: 'hello@glowskin.com', detail: '' },
  { icon: Clock3, label: 'Mon-Sat 9AM-6PM', detail: '' },
];

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-rose-900/95 to-pink-900/95 text-white py-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-pink-500/5 to-rose-500/5 blur-3xl"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          
          {/* Logo & Description */}
          <div className="lg:col-span-1 space-y-6">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <div className="w-14 h-14 bg-gradient-to-r from-pink-500 to-rose-500 rounded-2xl flex items-center justify-center shadow-2xl group-hover:scale-110 transition-all duration-300">
                <span className="text-xl font-bold text-white">GS</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold bg-gradient-to-r from-white to-pink-100 bg-clip-text text-transparent">
                  GlowSkin
                </h2>
              </div>
            </Link>
            <p className="text-rose-200/80 text-sm leading-relaxed max-w-sm">
              Premium skincare for radiant, healthy skin. 
              Natural ingredients for your glow.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">Quick Links</h4>
            <div className="space-y-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block py-2 px-3 rounded-lg text-rose-200 hover:text-white hover:bg-white/10 transition-all duration-300 font-medium hover:translate-x-2"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">Support</h4>
            <div className="space-y-3">
              {supportLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block py-2 px-3 rounded-lg text-rose-200 hover:text-white hover:bg-white/10 transition-all duration-300 font-medium hover:translate-x-2"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">Contact Us</h4>
            <div className="space-y-4 text-sm">
              {contactInfo.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="flex items-start gap-3 py-2">
                    <div className="w-8 h-8 bg-gradient-to-r from-pink-500/20 to-rose-500/20 rounded-lg flex items-center justify-center mt-0.5 flex-shrink-0">
                      <Icon className="w-4 h-4 text-pink-300" />
                    </div>
                    <div>
                      <p className="text-rose-200 font-medium">{item.label}</p>
                      {item.detail && <p className="text-rose-300/80">{item.detail}</p>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <hr className="border-rose-500/30 my-12" />

        {/* Bottom */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-6 text-sm text-rose-300">
          
          {/* Social Icons */}
          <div className="flex gap-4 mb-4 lg:mb-0">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <Link
                  key={social.name}
                  href={social.href}
                  className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-xl shadow-lg border border-white/20 group"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon className="w-5 h-5 text-pink-300 group-hover:text-pink-400" />
                </Link>
              );
            })}
          </div>

          {/* Copyright */}
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center">
            <p>&copy; 2024 GlowSkin. All rights reserved.</p>
            <Link href="#top" className="flex items-center gap-2 p-3 bg-white/10 hover:bg-white/20 rounded-xl transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl">
              <ArrowUp className="w-4 h-4" />
              <span className="hidden sm:inline">Top</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}