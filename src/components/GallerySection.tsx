import { useState } from 'react';
import { Camera, X, Maximize2, Scissors } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/mockData';
import { GalleryItem } from '../types';

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'fades' | 'beards' | 'classics' | 'shop'>('all');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filteredItems = GALLERY_ITEMS.filter(item => {
    if (selectedCategory === 'all') return true;
    return item.category === selectedCategory;
  });

  return (
    <section id="gallery" className="py-20 bg-stone-100 text-stone-900 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center space-x-2 text-stone-500 text-xs font-black tracking-[0.2em] uppercase">
            <Camera className="w-3.5 h-3.5" />
            <span>រូបភាព</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900">
            រូបភាព
          </h2>
          <p className="text-stone-600 text-sm">
            រូបភាពស្នាដៃកាត់សក់ និងបរិយាកាសនៅក្នុងហាង ឯករាជ កាត់សក់
          </p>

          {/* Filter Pills */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
            {[
              { id: 'all', label: 'រូបភាពទាំងអស់' },
              { id: 'fades', label: 'កាត់សក់ និងកោពុកមាត់' },
              { id: 'beards', label: 'អ៊ុតសក់ និងស្ពារ' },
              { id: 'classics', label: 'កក់សក់ និងផ្លុំ' },
              { id: 'shop', label: 'បរិយាកាស ហាង' },
            ].map(tab => (
              <button
                key={tab.id}
                id={`gallery-filter-${tab.id}`}
                onClick={() => setSelectedCategory(tab.id as any)}
                className={`px-3.5 py-1.5 text-xs font-bold tracking-wider transition-colors ${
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

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map(item => (
            <div
              key={item.id}
              onClick={() => setLightboxItem(item)}
              className="group relative bg-white border border-stone-300 cursor-pointer aspect-4/3 shadow-sm hover:border-stone-900 transition-all duration-300 flex flex-col justify-end overflow-hidden"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover object-center filter grayscale group-hover:grayscale-0 transition-all duration-500"
                referrerPolicy="no-referrer"
              />

              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-stone-900 p-2 text-stone-50">
                <Maximize2 className="w-4 h-4" />
              </div>

              <div className="p-4 bg-stone-900/90 text-stone-50 space-y-1">
                <span className="text-[10px] text-stone-400 uppercase tracking-[0.2em] font-black block">
                  {item.category}
                </span>
                <h4 className="text-sm font-bold uppercase tracking-tight text-stone-50">
                  {item.title}
                </h4>
                <p className="text-xs text-stone-300 flex items-center space-x-1">
                  <Scissors className="w-3 h-3 text-stone-300" />
                  <span>កាត់ដោយ {item.barberName}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div className="fixed inset-0 z-50 bg-stone-900/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative max-w-3xl w-full bg-white border border-stone-300 overflow-hidden shadow-2xl">
            <button
              onClick={() => setLightboxItem(null)}
              className="absolute top-4 right-4 z-10 bg-stone-900 p-2 text-stone-50 hover:bg-stone-800 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <img
              src={lightboxItem.image}
              alt={lightboxItem.title}
              className="w-full max-h-[65vh] object-cover"
              referrerPolicy="no-referrer"
            />

            <div className="p-6 space-y-2 bg-stone-900 text-stone-50">
              <span className="text-xs font-black text-stone-400 uppercase tracking-[0.2em]">
                {lightboxItem.category}
              </span>
              <h3 className="text-xl font-bold uppercase tracking-tight text-stone-50">{lightboxItem.title}</h3>
              <p className="text-xs text-stone-300 flex items-center space-x-1.5">
                <Scissors className="w-4 h-4 text-stone-300" />
                <span>Styled by {lightboxItem.barberName} at ឯករាជ កាត់សក់</span>
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
