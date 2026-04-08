'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingCart, User, Menu, X } from 'lucide-react';

interface NavItem {
  name: string;
  href: string;
}

const navItems: NavItem[] = [
  { name: 'Home', href: '/' },
  { name: 'Products', href: '/products' },
  { name: 'Contact Us', href: '/contact' },
  { name: 'Policy', href: '/policy' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 20);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const toggleMenu = () => {
    setIsOpen(prev => !prev);
    if (!isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  };

  useEffect(() => {
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <>
      <nav 
        className={`
          fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out
          ${scrolled 
            ? 'bg-white/95 backdrop-blur-xl shadow-lg border-b border-emerald-100/50' 
            : 'bg-white/90 backdrop-blur-md'
          }
        `}
        style={{ 
          WebkitBackdropFilter: 'blur(20px)',
          backdropFilter: 'blur(20px)'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 lg:h-20">
            
            {/* SkinMart Logo - No Image */}
            <Link href="/" className="flex items-center space-x-3 group" onClick={() => setIsOpen(false)}>
              <div className="w-12 h-12 lg:w-14 lg:h-14 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-all duration-300">
                <span className="text-xl lg:text-2xl font-black text-white tracking-tight">SM</span>
              </div>
              <span className="hidden sm:inline-block font-bold text-xl lg:text-2xl bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent tracking-tight">
                SkinMart
              </span>
            </Link>

            {/* Desktop Nav - Simplified */}
            <div className="hidden md:flex items-center space-x-1 sm:space-x-2 lg:space-x-6">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`
                    px-3 py-2 lg:px-4 lg:py-2 font-semibold text-sm lg:text-base text-gray-700 hover:text-emerald-600 transition-all duration-300 rounded-xl hover:bg-emerald-50
                    ${pathname === item.href ? 'text-emerald-600 bg-emerald-50 shadow-md' : ''}
                  `}
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>

            {/* Right Icons */}
            <div className="flex items-center space-x-2 z-10">
              <Link 
                href="/cart" 
                className="relative p-2 text-gray-700 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all duration-300 group shadow-sm hover:shadow-md"
                aria-label="Shopping Cart"
                onClick={() => setIsOpen(false)}
              >
                <ShoppingCart size={20} />
                <span className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs rounded-full flex items-center justify-center font-bold shadow-lg group-hover:scale-110 transition-all duration-300 border-2 border-white">
                  3
                </span>
              </Link>

              <Link
                href="/login"
                className="hidden md:inline-flex items-center px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-xl hover:from-emerald-600 hover:to-teal-600 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300"
                onClick={() => setIsOpen(false)}
              >
                <User size={18} className="mr-2" />
                Login
              </Link>

              <button
                onClick={toggleMenu}
                className="md:hidden p-2 text-gray-700 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all duration-300 shadow-sm hover:shadow-md"
                aria-label="Toggle menu"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-xl shadow-2xl border-t border-emerald-100/50">
            <div className="px-4 pt-4 pb-6 space-y-2 max-h-[70vh] overflow-y-auto">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`
                    block px-4 py-4 rounded-xl font-semibold text-base transition-all duration-300 flex items-center gap-3
                    ${pathname === item.href 
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-xl' 
                      : 'text-gray-700 hover:text-emerald-600 hover:bg-emerald-50 hover:shadow-lg hover:pl-4'
                    }
                  `}
                  onClick={() => {
                    setIsOpen(false);
                    document.body.style.overflow = 'unset';
                  }}
                >
                  <div className="w-2 h-2 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full" />
                  {item.name}
                </Link>
              ))}
              
              <Link
                href="/login"
                className="block w-full text-center px-6 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-xl hover:from-emerald-600 hover:to-teal-600 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 mt-3"
                onClick={() => {
                  setIsOpen(false);
                  document.body.style.overflow = 'unset';
                }}
              >
                <User size={20} className="mx-auto mb-1 inline-block" />
                Login / Signup
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Overlay */}
      {isOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
          onClick={toggleMenu}
        />
      )}
    </>
  );
}