import { Star, Award, ShieldCheck, Heart } from 'lucide-react';
import { BARBERS, ABOUT_IMAGE } from '../data/mockData';

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-stone-50 text-stone-900 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main About Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-6 relative">
            <div className="relative border border-stone-300 shadow-md bg-stone-200">
              <img
                src={ABOUT_IMAGE}
                alt="Ekareach Barbers at work"
                className="w-full h-[400px] object-cover object-center filter grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              
              <div className="p-4 bg-stone-900 text-stone-50 border-t border-stone-800 flex items-center justify-between">
                <div>
                  <span className="text-stone-400 font-bold text-xs uppercase tracking-[0.2em] block">
                    ជំនាញ និងចំណង់ចំណូលចិត្ត
                  </span>
                  <span className="text-xs text-stone-300">ផ្តល់ជូនការកាត់សក់យ៉ាងស្អាតឥតខ្ចោះលើសពី ២៥,០០០ ដង</span>
                </div>
                <div className="flex items-center space-x-1 text-stone-900 text-xs font-bold bg-stone-200 px-2.5 py-1 uppercase tracking-wider">
                  <Star className="w-3.5 h-3.5 fill-stone-900 text-stone-900" />
                  <span>4.0 ផ្កាយ ⭐</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center space-x-2 text-stone-500 text-xs font-bold tracking-wider uppercase">
              <Award className="w-3.5 h-3.5" />
              <span>អំពី ហាងកាត់សក់ ឯករាជ</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900 leading-snug">
              ជំនាញកាត់សក់កម្រិតខ្ពស់ និងម៉ូតសក់ឥតខ្ចោះ
            </h2>

            <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
              បង្កើតឡើងក្នុងឆ្នាំ ២០១៨ ហាងកាត់សក់ ឯករាជ ត្រូវ​បានបង្កើត​ឡើងដោយការប្តេជ្ញាចិត្តយ៉ាងមុតមាំ៖ លើកកម្ពស់សិល្បៈនៃការកាត់សក់ និងកោពុកមាត់ឱ្យកាន់តែមានភាពច្នៃប្រឌិត។ យើងរួមបញ្ចូលបច្ចេកទេសកោរបុរាណ ជាមួយម៉ូតសក់ទាន់សម័យ បង្កើតបានជាបរិយាកាសប្រកបដោយផាសុកភាព ដែលអតិថិជនគ្រប់រូបទទួលបានការមើលថែទាំយ៉ាងយកចិត្តទុកដាក់ និងចាកចេញទៅវិញដោយស្នាមញញឹម។
            </p>

            <p className="text-stone-600 text-sm leading-relaxed">
              ក្រុមជាងកាត់សក់ជំនាញរបស់យើងមានបទពិសោធន៍ច្រើនឆ្នាំ បច្ចេកទេសច្បាស់លាស់ និងការប្រឹក្សាយោបល់ផ្ទាល់ខ្លួន ដើម្បីធានាថាការកាត់សក់ និងកោពុកមាត់របស់អ្នកសមស្របទៅតាមទម្រង់មុខ និងស្ទីលរស់នៅរបស់អ្នក។
            </p>

            <div className="pt-2 grid grid-cols-3 gap-4 border-t border-stone-200 text-center">
              <div className="p-3 bg-stone-100 border border-stone-200">
                <span className="block text-2xl font-black text-stone-900">12+</span>
                <span className="text-[11px] text-stone-600 font-bold uppercase tracking-wider">ឆ្នាំបទពិសោធន៍</span>
              </div>
              <div className="p-3 bg-stone-100 border border-stone-200">
                <span className="block text-2xl font-black text-stone-900">100%</span>
                <span className="text-[11px] text-stone-600 font-bold uppercase tracking-wider">ភាពពេញចិត្ត</span>
              </div>
              <div className="p-3 bg-stone-100 border border-stone-200">
                <span className="block text-2xl font-black text-stone-900">4.0★</span>
                <span className="text-[11px] text-stone-600 font-bold uppercase tracking-wider">300+ មតិវាយតម្លៃ</span>
              </div>
            </div>
          </div>
        </div>

        {/* Meet the Barbers Grid */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h3 className="text-2xl font-extrabold tracking-tight text-stone-900">
              ជួបជាមួយក្រុមជាងជំនាញរបស់យើង
            </h3>
            <p className="text-stone-600 text-xs sm:text-sm font-medium">
              ក្រុមជាងដែលជ្រើសរើសយ៉ាងសម្រិតសម្រាំង ដើម្បីផ្តល់ជូនម៉ូតសក់ដ៏ទាន់សម័យជូនអ្នក។
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BARBERS.map(barber => (
              <div
                key={barber.id}
                className="bg-white p-6 border border-stone-200 hover:border-stone-400 transition-all space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <img
                      src={barber.avatar}
                      alt={barber.name}
                      className="w-16 h-16 object-cover border border-stone-300 shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="font-bold text-stone-900 text-base tracking-tight">{barber.name}</h4>
                      <p className="text-xs text-stone-500 font-bold tracking-wider">{barber.role}</p>
                      <div className="flex items-center space-x-1 text-xs text-stone-600 mt-1">
                        <Star className="w-3.5 h-3.5 fill-stone-900 text-stone-900" />
                        <span className="font-bold text-stone-900">{barber.rating}</span>
                        <span>({barber.reviewCount} មតិ)</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-stone-600 leading-relaxed">
                    "{barber.bio}"
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-200 text-[11px] text-stone-500 flex items-center justify-between">
                  <span>ជំនាញ៖ <strong className="text-stone-900">{barber.specialty}</strong></span>
                  <span className="text-stone-900 font-bold">បទពិសោធន៍ {barber.experienceYears} ឆ្នាំ</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
