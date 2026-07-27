import { useState } from 'react';
import { Clock, CheckCircle2, Sparkles, Scissors, ArrowRight } from 'lucide-react';
import { SERVICES, SHOP_INFO } from '../data/mockData';
import { Service } from '../types';

interface ServicesSectionProps {
  onSelectServiceToBook: (service: Service) => void;
}

export function ServicesSection({ onSelectServiceToBook }: ServicesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredServices = SERVICES.filter(service => {
    if (selectedCategory === 'all') return true;
    return service.category === selectedCategory;
  });

  return (
    <section id="services" className="py-20 bg-stone-50 text-stone-900 border-b border-stone-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center space-x-2 text-stone-500 text-xs font-black tracking-[0.2em] uppercase">
            <Scissors className="w-3.5 h-3.5" />
            <span>ផ្នែកសេវាកម្ម</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900">
            ផ្នែកសេវាកម្ម
          </h2>
          <p className="text-stone-600 text-xs sm:text-sm font-medium">
            (កាត់សក់ និងកោពុកមាត់) • (អ៊ុតសក់ និងស្ពារ) • (កក់សក់ និងផ្លុំ) • (បរិយាកាស ហាង)
          </p>

          {/* Category Filter Pills */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-2">
            {[
              { id: 'all', label: 'ផ្នែកសេវាកម្មទាំងអស់' },
              { id: 'hair_beard', label: 'កាត់សក់ និងកោពុកមាត់' },
              { id: 'perm_spa', label: 'អ៊ុតសក់ និងស្ពារ' },
              { id: 'shampoo_dry', label: 'កក់សក់ និងផ្លុំ' },
              { id: 'atmosphere', label: 'បរិយាកាស ហាង' },
            ].map(tab => (
              <button
                key={tab.id}
                id={`filter-service-${tab.id}`}
                onClick={() => setSelectedCategory(tab.id)}
                className={`px-4 py-2 text-xs font-bold tracking-wider transition-colors ${
                  selectedCategory === tab.id
                    ? 'bg-stone-900 text-stone-50 shadow-sm'
                    : 'bg-stone-200 text-stone-700 hover:text-stone-900 hover:bg-stone-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map(service => (
            <div
              key={service.id}
              className={`relative bg-white p-6 border transition-all duration-300 flex flex-col justify-between group hover:shadow-md ${
                service.popular
                  ? 'border-stone-900 shadow-sm'
                  : 'border-stone-200 hover:border-stone-400'
              }`}
            >
              {service.popular && (
                <div className="absolute -top-3 right-6 bg-stone-900 text-stone-50 text-[10px] font-bold uppercase tracking-widest px-3 py-1 flex items-center space-x-1 border border-stone-800">
                  <Sparkles className="w-3 h-3 text-stone-300" />
                  <span>MOST POPULAR</span>
                </div>
              )}

              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-bold uppercase tracking-tight text-stone-900">
                      {service.name}
                    </h3>
                    <div className="flex items-center space-x-1.5 text-stone-500 text-xs mt-1">
                      <Clock className="w-3.5 h-3.5 text-stone-600" />
                      <span>
                        {service.durationMinutes >= 60
                          ? `${service.durationMinutes} នាទី (${Math.floor(service.durationMinutes / 60)}ម ${service.durationMinutes % 60 > 0 ? (service.durationMinutes % 60) + 'ន' : ''})`
                          : `${service.durationMinutes} នាទី`}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xl font-black text-stone-900">
                      ${service.price.toFixed(2)}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-stone-600 leading-relaxed min-h-[48px]">
                  {service.description}
                </p>

                <div className="pt-2 border-t border-stone-200 flex items-center space-x-2 text-[11px] text-stone-500">
                  <CheckCircle2 className="w-3.5 h-3.5 text-stone-900 shrink-0" />
                  <span>Hot Towel & Premium Styling included</span>
                </div>
              </div>

              <div className="pt-6">
                <button
                  id={`book-service-btn-${service.id}`}
                  onClick={() => onSelectServiceToBook(service)}
                  className="w-full bg-stone-900 hover:bg-stone-800 text-stone-50 font-bold py-3 px-4 text-xs tracking-widest transition-colors flex items-center justify-center space-x-2 group/btn"
                >
                  <span>កក់សេវាកម្ម</span>
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Menu Quick Note */}
        <div className="mt-12 bg-stone-200 p-6 border border-stone-300 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div>
            <h4 className="text-sm font-bold tracking-tight text-stone-900">តើពូកយើងអាចជួយអ្វីអ្នកបានដែរ?</h4>
            <p className="text-xs text-stone-600 mt-0.5">ពួកយើង កាត់ម៉ូតសក់ទៅតាមម៉ូតទាន់សម័យ និងការកោទម្រង់ពុកមាត់ប្លែកៗ</p>
          </div>
          <a
            href={`tel:${SHOP_INFO.phone}`}
            className="text-xs font-bold text-stone-900 hover:text-stone-700 underline underline-offset-4 shrink-0 tracking-wider"
          >
            ទំនាក់ទំនង : {SHOP_INFO.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
