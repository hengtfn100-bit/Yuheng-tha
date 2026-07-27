import { MapPin, Clock, Phone, Mail, Navigation, Car, CheckCircle } from 'lucide-react';
import { SHOP_INFO, SHOP_HOURS } from '../data/mockData';

export function LocationHoursSection() {
  // Compute live open/closed status based on current time
  const getShopLiveStatus = () => {
    const now = new Date();
    const currentDayIndex = now.getDay(); // 0 = Sunday, 1 = Monday, ...
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    const currentTotalMinutes = currentHour * 60 + currentMinute;

    const todayHours = SHOP_HOURS.find(h => h.dayIndex === currentDayIndex);

    if (!todayHours || todayHours.isClosed) {
      return { isOpen: false, text: 'ថ្ងៃនេះបិទទ្វារ' };
    }

    const [openH, openM] = todayHours.open.split(':').map(Number);
    const [closeH, closeM] = todayHours.close.split(':').map(Number);

    const openTotal = openH * 60 + openM;
    const closeTotal = closeH * 60 + closeM;

    if (currentTotalMinutes >= openTotal && currentTotalMinutes < closeTotal) {
      return { isOpen: true, text: `កំពុងបើកទ្វារ • បិទម៉ោង ${todayHours.formatted.split('-')[1].trim()}` };
    } else {
      return { isOpen: false, text: `បិទទ្វារ • បើកម៉ោង ${todayHours.formatted.split('-')[0].trim()}` };
    }
  };

  const status = getShopLiveStatus();

  return (
    <section id="location" className="py-20 bg-stone-50 text-stone-900 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center space-x-2 text-stone-500 text-xs font-bold tracking-wider uppercase">
            <MapPin className="w-3.5 h-3.5" />
            <span>ទីតាំងហាងនៅខេត្តព្រះសីហនុ</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900">
            ទីតាំង/ម៉ោង បើក-បិទ
          </h2>
          <p className="text-stone-600 text-sm font-medium">
            ទីតាំងងាយស្រួលស្វែងរក ស្ថិតនៅកណ្តាលក្រុងព្រះសីហនុ ជាមួយកន្លែងចតយានយន្តធំទូលាយ។
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Opening Hours Table Column */}
          <div className="lg:col-span-5 bg-white p-6 border border-stone-200 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-stone-200 pb-4">
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-stone-900" />
                <h3 className="font-bold text-stone-900 text-lg tracking-tight">ម៉ោងធ្វើការ</h3>
              </div>

              {/* Live Status Badge */}
              <div className={`px-3 py-1 text-xs font-bold flex items-center space-x-1.5 border uppercase tracking-wider ${
                status.isOpen
                  ? 'bg-stone-900 text-stone-50 border-stone-900'
                  : 'bg-stone-200 text-stone-700 border-stone-300'
              }`}>
                <span className={`w-2 h-2 rounded-full ${status.isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-stone-500'}`} />
                <span>{status.isOpen ? 'កំពុងបើកទ្វារ' : 'បិទទ្វារ'}</span>
              </div>
            </div>

            <div className="space-y-3">
              {SHOP_HOURS.map((item, idx) => {
                const isToday = new Date().getDay() === item.dayIndex;
                return (
                  <div
                    key={idx}
                    className={`flex items-center justify-between text-xs py-2 px-3 border ${
                      isToday ? 'bg-stone-900 text-stone-50 border-stone-900 font-bold' : 'bg-stone-50 border-stone-200 text-stone-800'
                    }`}
                  >
                    <span className="flex items-center space-x-2">
                      <span className="tracking-wider">{item.day}</span>
                      {isToday && <span className="text-[9px] bg-stone-200 text-stone-900 font-bold px-1.5 py-0.5 uppercase tracking-wider">ថ្ងៃនេះ</span>}
                    </span>
                    <span className="font-bold">{item.formatted}</span>
                  </div>
                );
              })}
            </div>

            <div className="pt-4 border-t border-stone-200 space-y-2 text-xs text-stone-600">
              <div className="flex items-center space-x-2">
                <Car className="w-4 h-4 text-stone-900 shrink-0" />
                <span>មានកន្លែងចតយានយន្តដោយឥតគិតថ្លៃ និងមានសុវត្ថិភាព។</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-stone-900 shrink-0" />
                <span>ទទួលស្វាគមន៍ការអញ្ជើញមកផ្ទាល់ជារៀងរាល់ថ្ងៃ។</span>
              </div>
            </div>
          </div>

          {/* Location Details & Interactive Map Placeholder Column */}
          <div className="lg:col-span-7 space-y-6">
            {/* Map Frame Visual */}
            <div className="bg-white border border-stone-200 overflow-hidden shadow-sm relative">
              <div className="h-[280px] sm:h-[320px] bg-stone-100 relative flex items-center justify-center p-6 text-center">
                {/* Visual Styled Map Overlay */}
                <div className="absolute inset-0 bg-[radial-gradient(#d6d3d1_1px,transparent_1px)] [background-size:16px_16px] opacity-70" />

                <div className="relative z-10 space-y-3 max-w-sm bg-white/90 backdrop-blur-sm p-6 border border-stone-200 shadow-sm">
                  <div className="w-10 h-10 bg-stone-900 text-stone-50 flex items-center justify-center mx-auto font-bold">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900 text-base tracking-tight">{SHOP_INFO.name}</h4>
                    <p className="text-xs text-stone-700">{SHOP_INFO.address}</p>
                    <p className="text-xs text-stone-500">{SHOP_INFO.city}</p>
                  </div>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(SHOP_INFO.address + ' ' + SHOP_INFO.city)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 bg-stone-900 hover:bg-stone-800 text-stone-50 font-bold text-xs px-4 py-2.5 tracking-wider transition-all"
                  >
                    <Navigation className="w-4 h-4" />
                    <span>មើលផ្លូវនៅលើ Google Maps</span>
                  </a>
                </div>
              </div>

              {/* Direct Info Strip */}
              <div className="p-6 bg-stone-900 text-stone-50 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-stone-800">
                <div className="flex items-start space-x-3">
                  <Phone className="w-5 h-5 text-stone-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs font-bold text-stone-400 uppercase tracking-wider">ទំនាក់ទំនងទូរស័ព្ទ</span>
                    <a href={`tel:${SHOP_INFO.phone}`} className="text-xs text-stone-100 hover:underline font-bold">
                      {SHOP_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Mail className="w-5 h-5 text-stone-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs font-bold text-stone-400 uppercase tracking-wider">អ៊ីមែល</span>
                    <a href={`mailto:${SHOP_INFO.email}`} className="text-xs text-stone-100 hover:underline">
                      {SHOP_INFO.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
