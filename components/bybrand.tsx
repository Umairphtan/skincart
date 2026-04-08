// components/TrustedBrands.tsx
import { ShieldCheck, Star } from 'lucide-react';

const brands = [
  { name: 'Cetaphil', logo: '/brands/cetaphil.png' },
  { name: 'La Roche', logo: '/brands/laroche.png' },
  { name: 'Neutrogena', logo: '/brands/neutrogena.png' },
  { name: 'CeraVe', logo: '/brands/cerave.png' },
  { name: 'The Ordinary', logo: '/brands/ordinary.png' },
];

export default function TrustedBrands() {
  return (
    <section className="py-20 bg-gradient-to-r from-emerald-50 to-teal-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-2xl shadow-lg border border-emerald-200/50 mb-6">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <span className="font-bold text-emerald-800 text-lg">Trusted By Dermatologists</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-black bg-gradient-to-r from-emerald-900 to-teal-900 bg-clip-text text-transparent mb-4">
            Shop Authentic Brands
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            100% genuine products from world's top skincare brands
          </p>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12">
          {brands.map((brand) => (
            <div key={brand.name} className="group p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-emerald-100/50">
              <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl flex items-center justify-center group-hover:bg-emerald-100 transition-colors">
                <img src={brand.logo} alt={brand.name} className="w-16 h-16 object-contain" />
              </div>
              <h4 className="font-bold text-gray-900 text-sm">{brand.name}</h4>
              <div className="flex items-center justify-center gap-1 mt-1">
                <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                <span className="text-xs text-gray-600 font-medium">4.9</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}