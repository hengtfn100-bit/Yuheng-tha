import { Scissors, Star, ShieldCheck, Clock, MapPin, ChevronDown } from 'lucide-react';
import { HERO_IMAGE, SHOP_INFO } from '../data/mockData';

interface HeroProps {
  onBookClick: () => void;
  onExploreServicesClick: () => void;
}

export function Hero({ onBookClick, onExploreServicesClick }: HeroProps) {
  return (
    <section id="hero" className="relative min-h-[80vh] bg-stone-100 text-stone-900 flex items-center overflow-hidden border-b border-stone-200 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Hero Text Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center space-x-2 bg-stone-200 border border-stone-300 rounded-none px-3.5 py-1 text-xs text-stone-800 font-bold tracking-wider">
              <Star className="w-3.5 h-3.5 fill-stone-800 text-stone-800" />
              <span>ចំណាប់អារម្មណ៍ 4.0 ផ្កាយ ⭐</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-stone-900 leading-[1.05]">
              ហាងកាត់សក់ ឯករាជ
            </h1>

            <p className="text-base sm:text-lg text-stone-600 font-medium max-w-xl leading-relaxed">
              {SHOP_INFO.tagline}
            </p>

            {/* Quick Specs / Trust Pills */}
            <div className="pt-2 flex flex-wrap gap-3 text-xs text-stone-700 font-medium">
              <div className="flex items-center space-x-2 bg-white px-3.5 py-2 border border-stone-200">
                <ShieldCheck className="w-4 h-4 text-stone-900" />
                <span>អ្នកកាត់សក់ជំនាញ</span>
              </div>
              <div className="flex items-center space-x-2 bg-white px-3.5 py-2 border border-stone-200">
                <Clock className="w-4 h-4 text-stone-900" />
                <span>សេវាកម្មរហ័ស</span>
              </div>
              <div className="flex items-center space-x-2 bg-white px-3.5 py-2 border border-stone-200">
                <MapPin className="w-4 h-4 text-stone-900" />
                <span>ទីតាំង ខេត្តព្រះសីហនុ</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
              <button
                id="hero-book-appointment-btn"
                onClick={onBookClick}
                className="bg-stone-900 hover:bg-stone-800 text-stone-50 font-bold px-8 py-4 text-xs tracking-[0.2em] transition-colors flex items-center justify-center space-x-3 group"
              >
                <Scissors className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                <span>កក់អីឡូវនេះ</span>
              </button>

              <button
                id="hero-view-services-btn"
                onClick={onExploreServicesClick}
                className="bg-white hover:bg-stone-200 text-stone-900 font-bold px-6 py-4 text-xs uppercase tracking-[0.2em] border border-stone-900 transition-colors flex items-center justify-center space-x-2"
              >
                <span>ផ្នែកសេវាកម្ម</span>
              </button>
            </div>
          </div>

          {/* Hero Feature Visual Card */}
          <div className="lg:col-span-5 relative hidden lg:block">
            <div className="relative mx-auto border border-stone-300 shadow-md group bg-stone-200">
              <img
                src={HERO_IMAGE}
                alt="Barber Shop Chair"
                className="w-full h-[400px] object-cover filter grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="p-6 bg-stone-900 text-stone-50 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-stone-400 text-xs font-black uppercase tracking-[0.2em]">
                    Precision Grooming
                  </span>
                  <span className="bg-stone-800 text-stone-200 text-[10px] font-bold px-2.5 py-0.5 border border-stone-700 uppercase tracking-widest">
                    Open Daily
                  </span>
                </div>
                <h3 className="text-lg font-bold uppercase tracking-tight text-stone-50">Modern Craftsmanship</h3>
                <p className="text-xs text-stone-400">
                  Step in for a complimentary beverage, relaxing atmosphere, and a tailored haircut.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
