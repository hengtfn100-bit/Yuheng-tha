import { X, Calendar, Clock, MapPin, Trash2, CheckCircle } from 'lucide-react';
import { BookingDetails } from '../types';
import { SHOP_INFO } from '../data/mockData';

interface MyBookingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookings: BookingDetails[];
  onCancelBooking: (id: string) => void;
}

export function MyBookingsModal({ isOpen, onClose, bookings, onCancelBooking }: MyBookingsModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-stone-900/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-stone-50 border border-stone-300 w-full max-w-xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="p-5 border-b border-stone-800 flex items-center justify-between bg-stone-900 text-stone-50">
          <div className="flex items-center space-x-2">
            <Calendar className="w-5 h-5 text-stone-300" />
            <h3 className="text-lg font-bold text-stone-50 tracking-tight">ការកក់សេវាកម្មរបស់ខ្ញុំ</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-stone-50 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          {bookings.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <Calendar className="w-12 h-12 text-stone-400 mx-auto" />
              <p className="text-sm font-bold text-stone-700 tracking-wider">មិនទាន់មានទិន្នន័យកក់សេវាកម្មនៅឡើយទេ។</p>
              <p className="text-xs text-stone-500 max-w-xs mx-auto">
                សូមជ្រើសរើសសេវាកម្មខាងលើ ដើម្បីកក់ពេលវេលាកាត់សក់ជាមួយជាងជំនាញរបស់យើង។
              </p>
            </div>
          ) : (
            bookings.map(item => (
              <div
                key={item.id}
                className="bg-white p-4 border border-stone-200 shadow-sm space-y-3 relative group"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] text-stone-400 tracking-widest font-black">
                      {item.id}
                    </span>
                    <h4 className="text-base font-bold text-stone-900 tracking-tight">{item.serviceName}</h4>
                  </div>
                  <span className={`text-[10px] font-bold tracking-wider px-2 py-0.5 border ${
                    item.status === 'confirmed' ? 'bg-stone-900 text-stone-50 border-stone-900' : 'bg-red-50 text-red-700 border-red-200'
                  }`}>
                    {item.status === 'confirmed' ? 'បានបញ្ជាក់' : 'បានលុបចោល'}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs text-stone-700 bg-stone-100 p-3 border border-stone-200">
                  <div className="flex items-center space-x-1.5">
                    <Clock className="w-3.5 h-3.5 text-stone-900 shrink-0" />
                    <span className="font-bold">{item.date} @ {item.time}</span>
                  </div>
                  <div>
                    <span className="text-stone-500">ជាងកាត់សក់៖ </span>
                    <span className="text-stone-900 font-bold">{item.barberName}</span>
                  </div>
                  <div className="flex items-center space-x-1.5 col-span-2 text-stone-600 pt-1 border-t border-stone-200">
                    <MapPin className="w-3.5 h-3.5 text-stone-900 shrink-0" />
                    <span>{SHOP_INFO.address}, {SHOP_INFO.city}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-1 text-xs">
                  <span className="text-stone-600">
                    តម្លៃ៖ <strong className="text-stone-900">${item.servicePrice}</strong> ({item.paymentMethod === 'card_stripe' ? 'ទូទាត់តាមកាត' : 'ទូទាត់នៅហាង'})
                  </span>

                  {item.status === 'confirmed' && (
                    <button
                      onClick={() => onCancelBooking(item.id)}
                      className="text-red-600 hover:text-red-800 text-xs font-bold tracking-wider flex items-center space-x-1 px-2 py-1 border border-transparent hover:border-red-200 hover:bg-red-50 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>លុបចោល</span>
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-stone-200 bg-stone-100 text-right">
          <button
            onClick={onClose}
            className="bg-stone-900 hover:bg-stone-800 text-stone-50 font-bold text-xs px-5 py-2.5 tracking-wider transition-colors"
          >
            បិទ
          </button>
        </div>
      </div>
    </div>
  );
}
