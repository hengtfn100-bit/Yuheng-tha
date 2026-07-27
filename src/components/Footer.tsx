import { Scissors, Phone, Mail, MapPin, Instagram, Facebook, ArrowUp } from 'lucide-react';
import { SHOP_INFO } from '../data/mockData';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-stone-900 text-stone-400 text-xs border-t border-stone-800 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-stone-800">
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-stone-50 text-stone-900 flex items-center justify-center font-bold">
                <Scissors className="w-4 h-4" />
              </div>
              <span className="font-extrabold tracking-wider text-lg text-stone-50">
                ហាងកាត់សក់ ឯករាជ
              </span>
            </div>

            <p className="text-stone-400 text-xs leading-relaxed max-w-sm">
              ទីតាំងកាត់សក់ ស្ពារ និងថែរក្សាសក់ដ៏ទំនើបក្នុងខេត្តព្រះសីហនុ ផ្តល់ជូនម៉ូតសក់ទាន់សម័យ និងការបម្រើសេវាកម្មប្រកបដោយទំនុកចិត្ត។
            </p>

            <div className="flex items-center space-x-3 pt-2">
              <a
                href={SHOP_INFO.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 bg-stone-800 border border-stone-700 flex items-center justify-center text-stone-300 hover:text-stone-50 hover:bg-stone-700 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={SHOP_INFO.socials.facebook}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 bg-stone-800 border border-stone-700 flex items-center justify-center text-stone-300 hover:text-stone-50 hover:bg-stone-700 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-bold text-stone-50 text-xs tracking-widest">
              មាតិការហ័ស
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#hero" className="hover:text-stone-50 transition-colors">ទំព័រដើម</a>
              </li>
              <li>
                <a href="#services" className="hover:text-stone-50 transition-colors">ផ្នែកសេវាកម្ម</a>
              </li>
              <li>
                <a href="#booking-section" className="hover:text-stone-50 transition-colors">កក់សេវាកម្មតាមអនឡាញ</a>
              </li>
              <li>
                <a href="#about" className="hover:text-stone-50 transition-colors">អំពីជាងកាត់សក់</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-stone-50 transition-colors">រូបភាព</a>
              </li>
              <li>
                <a href="#location" className="hover:text-stone-50 transition-colors">ទីតាំង/ម៉ោង បើក-បិទ</a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-bold text-stone-50 text-xs tracking-widest">
              ព័ត៌មានទំនាក់ទំនង
            </h4>
            <div className="space-y-2.5">
              <div className="flex items-center space-x-2.5">
                <MapPin className="w-4 h-4 text-stone-400 shrink-0" />
                <span>{SHOP_INFO.address}, {SHOP_INFO.city}</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-stone-400 shrink-0" />
                <a href={`tel:${SHOP_INFO.phone}`} className="hover:text-stone-50 font-bold">
                  {SHOP_INFO.phone}
                </a>
              </div>
              <div className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-stone-400 shrink-0" />
                <a href={`mailto:${SHOP_INFO.email}`} className="hover:text-stone-50">
                  {SHOP_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-stone-500 text-[11px] tracking-wider">
          <p>© {new Date().getFullYear()} ហាងកាត់សក់ ឯករាជ (Ekareach Barbershop). រក្សាសិទ្ធិគ្រប់យ៉ាង។</p>

          <button
            onClick={scrollToTop}
            className="flex items-center space-x-1 hover:text-stone-50 transition-colors"
          >
            <span>ត្រឡប់ទៅខាងលើ</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
