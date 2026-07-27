import { useState, useEffect } from 'react';
import { Scissors, Calendar, Menu, X, Phone, MapPin, Clock } from 'lucide-react';
import { SHOP_INFO } from '../data/mockData';

interface HeaderProps {
  onBookNowClick: () => void;
  onMyBookingsClick: () => void;
  activeBookingsCount: number;
}

export function Header({ onBookNowClick, onMyBookingsClick, activeBookingsCount }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Utility Bar */}
      <div className="bg-stone-900 text-stone-400 text-xs py-2 px-4 border-b border-stone-800 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <span className="flex items-center space-x-1.5 hover:text-stone-100 transition-colors">
              <MapPin className="w-3.5 h-3.5 text-stone-400" />
              <span>{SHOP_INFO.address}, {SHOP_INFO.city}</span>
            </span>
            <span className="flex items-center space-x-1.5 hover:text-stone-100 transition-colors">
              <Clock className="w-3.5 h-3.5 text-stone-400" />
              <span>ចន្ទ-សៅរ៍ 9:00ព្រឹក - 7:00យប់ | អាទិត្យ 10:00ព្រឹក - 4:00រសៀល</span>
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <a href={`tel:${SHOP_INFO.phone}`} className="flex items-center space-x-1 text-stone-300 hover:text-white font-medium transition-colors">
              <Phone className="w-3.5 h-3.5 text-stone-400" />
              <span>{SHOP_INFO.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        id="main-header"
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-stone-50/95 backdrop-blur-md shadow-sm py-3 border-b border-stone-200'
            : 'bg-stone-50 py-4 border-b border-stone-200'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollToSection('hero')}
            id="header-logo-btn"
            className="flex items-center space-x-3 group text-left focus:outline-none"
          >
            <div className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center text-stone-50 shadow-sm group-hover:bg-stone-800 transition-colors">
              <Scissors className="w-5 h-5 stroke-[2]" />
            </div>
            <div>
              <span className="font-bold tracking-tight text-lg sm:text-xl text-stone-900 block font-sans">
                ហាងកាត់សក់ ឯករាជ
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8 text-xs font-semibold uppercase tracking-widest text-stone-500">
            <button
              id="nav-home-btn"
              onClick={() => scrollToSection('hero')}
              className="text-stone-900 hover:text-stone-900 transition-colors py-1"
            >
              ទំព័រដើម
            </button>
            <button
              id="nav-services-btn"
              onClick={() => scrollToSection('services')}
              className="hover:text-stone-900 transition-colors py-1"
            >
              ផ្នែកសេវាកម្ម
            </button>
            <button
              id="nav-about-btn"
              onClick={() => scrollToSection('about')}
              className="hover:text-stone-900 transition-colors py-1"
            >
              អំពីយើង
            </button>
            <button
              id="nav-gallery-btn"
              onClick={() => scrollToSection('gallery')}
              className="hover:text-stone-900 transition-colors py-1"
            >
              រូបភាព
            </button>
            <button
              id="nav-location-btn"
              onClick={() => scrollToSection('location')}
              className="hover:text-stone-900 transition-colors py-1"
            >
              ទីតាំង/ម៉ោង បើក-បិទ
            </button>
          </nav>

          {/* CTA Header Actions */}
          <div className="flex items-center space-x-3">
            {activeBookingsCount > 0 && (
              <button
                id="my-bookings-btn"
                onClick={onMyBookingsClick}
                className="relative bg-stone-200 hover:bg-stone-300 text-stone-900 px-3 py-2 text-xs font-bold tracking-wider border border-stone-300 transition-all flex items-center space-x-1.5"
                title="View your booked appointments"
              >
                <Calendar className="w-4 h-4 text-stone-900" />
                <span className="hidden sm:inline">ការកក់របស់ខ្ញុំ</span>
                <span className="bg-stone-900 text-stone-50 text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {activeBookingsCount}
                </span>
              </button>
            )}

            {/* Sticky ALWAYS VISIBLE Book Now Button */}
            <button
              id="sticky-book-now-header-btn"
              onClick={onBookNowClick}
              className="bg-stone-900 hover:bg-stone-800 text-stone-50 font-bold px-5 py-2.5 text-xs sm:text-sm tracking-widest transition-colors flex items-center space-x-2 active:scale-95"
            >
              <Scissors className="w-4 h-4 hidden xs:inline" />
              <span>កក់អីឡូវនេះ</span>
            </button>

            {/* Mobile Hamburger Menu */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-md bg-stone-200 text-stone-900 hover:bg-stone-300 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-stone-100 border-b border-stone-200 px-4 pt-4 pb-6 space-y-2 mt-3 animate-in fade-in slide-in-from-top duration-200">
            <button
              id="mobile-nav-home"
              onClick={() => scrollToSection('hero')}
              className="block w-full text-left text-stone-900 font-bold text-xs tracking-widest py-2.5 px-3 hover:bg-stone-200"
            >
              ទំព័រដើម
            </button>
            <button
              id="mobile-nav-services"
              onClick={() => scrollToSection('services')}
              className="block w-full text-left text-stone-700 font-bold text-xs tracking-widest py-2.5 px-3 hover:bg-stone-200"
            >
              ផ្នែកសេវាកម្ម
            </button>
            <button
              id="mobile-nav-about"
              onClick={() => scrollToSection('about')}
              className="block w-full text-left text-stone-700 font-bold text-xs tracking-widest py-2.5 px-3 hover:bg-stone-200"
            >
              អំពីយើង
            </button>
            <button
              id="mobile-nav-gallery"
              onClick={() => scrollToSection('gallery')}
              className="block w-full text-left text-stone-700 font-bold text-xs tracking-widest py-2.5 px-3 hover:bg-stone-200"
            >
              រូបភាព
            </button>
            <button
              id="mobile-nav-location"
              onClick={() => scrollToSection('location')}
              className="block w-full text-left text-stone-700 font-bold text-xs tracking-widest py-2.5 px-3 hover:bg-stone-200"
            >
              ទីតាំង/ម៉ោង បើក-បិទ
            </button>

            <div className="pt-2 border-t border-stone-200 flex items-center justify-between text-xs text-stone-500 px-3">
              <span>{SHOP_INFO.phone}</span>
              <span className="text-stone-900 font-bold">ទទួលស្វាគមន៍ការមកផ្ទាល់</span>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
