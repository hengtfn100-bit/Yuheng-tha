import React, { useState, useEffect } from 'react';
import { Calendar, Clock, User, Scissors, Check, CreditCard, ShieldCheck, Sparkles, Download, ExternalLink, RefreshCw, ChevronRight } from 'lucide-react';
import { SERVICES, BARBERS } from '../data/mockData';
import { Service, Barber, BookingDetails } from '../types';

interface BookingWidgetProps {
  preselectedService?: Service | null;
  onBookingConfirmed: (booking: BookingDetails) => void;
}

export function BookingWidget({ preselectedService, onBookingConfirmed }: BookingWidgetProps) {
  // Step State
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);

  // Form selections
  const [selectedService, setSelectedService] = useState<Service>(preselectedService || SERVICES[0]);
  const [selectedBarber, setSelectedBarber] = useState<Barber | 'any'>('any');
  const [selectedDate, setSelectedDate] = useState<string>(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [selectedTime, setSelectedTime] = useState<string>('10:00 AM');
  const [customerName, setCustomerName] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  const [customerEmail, setCustomerEmail] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'shop' | 'card_stripe'>('card_stripe');

  // Simulated Payment Card Details
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvc, setCardCvc] = useState('888');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  // Completed state
  const [confirmedBooking, setConfirmedBooking] = useState<BookingDetails | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setSelectedService(preselectedService);
      setStep(2); // Jump straight to barber/date selection if service pre-selected
    }
  }, [preselectedService]);

  // Generate date options for the next 14 days
  const getAvailableDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 14; i++) {
      const d = new Date();
      d.setDate(today.getDate() + i);
      const iso = d.toISOString().split('T')[0];
      const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });
      const monthName = d.toLocaleDateString('en-US', { month: 'short' });
      const dayNum = d.getDate();
      dates.push({ iso, dayName, monthName, dayNum, isToday: i === 0 });
    }
    return dates;
  };

  // Generate dynamic time slots based on selected date
  const generateTimeSlots = () => {
    const times = [
      '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
      '01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM', '03:30 PM', '04:00 PM',
      '04:30 PM', '05:00 PM', '05:30 PM', '06:00 PM'
    ];
    // Deterministic pseudo-availability
    return times.map(t => ({
      time: t,
      available: !t.includes('11:00 AM') && !t.includes('02:30 PM') // Simulate some booked slots
    }));
  };

  const handleCompleteBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone || !customerEmail) return;

    setIsProcessingPayment(true);

    setTimeout(() => {
      setIsProcessingPayment(false);

      const barberName = selectedBarber === 'any'
        ? "First Available Master Barber"
        : selectedBarber.name;

      const newBooking: BookingDetails = {
        id: 'APX-' + Math.floor(100000 + Math.random() * 900000),
        serviceId: selectedService.id,
        serviceName: selectedService.name,
        servicePrice: selectedService.price,
        barberId: selectedBarber === 'any' ? 'any' : selectedBarber.id,
        barberName,
        date: selectedDate,
        time: selectedTime,
        customerName,
        customerPhone,
        customerEmail,
        notes,
        paymentMethod,
        status: 'confirmed',
        createdAt: new Date().toISOString()
      };

      setConfirmedBooking(newBooking);
      onBookingConfirmed(newBooking);
      setStep(5);
    }, 1200);
  };

  const handleResetForm = () => {
    setConfirmedBooking(null);
    setStep(1);
    setCustomerName('');
    setCustomerPhone('');
    setCustomerEmail('');
    setNotes('');
  };

  const availableDates = getAvailableDates();
  const timeSlots = generateTimeSlots();

  return (
    <section id="booking-section" className="py-20 bg-stone-100 text-stone-900 border-b border-stone-200 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Widget Header */}
        <div className="text-center mb-10 space-y-2">
          <div className="inline-flex items-center space-x-2 text-stone-500 text-xs font-black tracking-[0.2em] uppercase">
            <Calendar className="w-3.5 h-3.5" />
            <span>ONLINE APPOINTMENT ENGINE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900">
            កក់ សេវាកម្មរបស់អ្នក
          </h2>
          <p className="text-stone-600 text-sm font-medium">
            ជ្រើសរើស ម៉ូតកាត់ ,ជាង , ថ្ងៃទី និងពេលវេលា
          </p>
        </div>

        {/* Progress Tracker Bar */}
        {step < 5 && (
          <div className="bg-white p-4 mb-8 border border-stone-200 shadow-sm">
            <div className="flex items-center justify-between text-xs font-semibold text-stone-500 tracking-wider">
              <span className={step >= 1 ? 'text-stone-900 font-bold' : ''}>1. សេវាកម្ម</span>
              <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
              <span className={step >= 2 ? 'text-stone-900 font-bold' : ''}>2. ជាង</span>
              <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
              <span className={step >= 3 ? 'text-stone-900 font-bold' : ''}>3. ថ្ងៃទី និងពេលវេលា</span>
              <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
              <span className={step >= 4 ? 'text-stone-900 font-bold' : ''}>4. ទូទាត់ប្រាក់</span>
            </div>
            <div className="w-full bg-stone-200 h-1.5 mt-3 overflow-hidden">
              <div
                className="bg-stone-900 h-full transition-all duration-300"
                style={{ width: `${(step / 4) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* Main Step Container */}
        <div className="bg-white border border-stone-300 p-6 sm:p-8 shadow-md">
          {/* STEP 1: SELECT SERVICE */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-stone-200 pb-4">
                <h3 className="text-lg font-bold text-stone-900 tracking-tight flex items-center space-x-2">
                  <Scissors className="w-5 h-5 text-stone-900" />
                  <span>ជម្រើស: ជ្រើសរើស សេវាកម្ម</span>
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SERVICES.map(service => (
                  <button
                    key={service.id}
                    id={`booking-select-service-${service.id}`}
                    onClick={() => {
                      setSelectedService(service);
                      setStep(2);
                    }}
                    className={`p-4 text-left border transition-all flex flex-col justify-between group ${
                      selectedService.id === service.id
                        ? 'border-stone-900 bg-stone-100 shadow-sm'
                        : 'border-stone-200 bg-white hover:border-stone-400'
                    }`}
                  >
                    <div>
                      <div className="flex justify-between items-start mb-1">
                        <span className="font-bold text-stone-900 text-sm uppercase tracking-tight group-hover:text-stone-900">
                          {service.name}
                        </span>
                        <span className="font-bold text-stone-900 text-sm">
                          ${service.price.toFixed(2)}
                        </span>
                      </div>
                      <p className="text-xs text-stone-600 line-clamp-2 mb-3">
                        {service.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-xs text-stone-500 pt-2 border-t border-stone-200">
                      <span className="flex items-center space-x-1">
                        <Clock className="w-3.5 h-3.5 text-stone-700" />
                        <span>{service.durationMinutes} min</span>
                      </span>
                      <span className="text-stone-900 font-bold uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                        Select →
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2: SELECT BARBER */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-stone-200 pb-4">
                <button
                  onClick={() => setStep(1)}
                  className="text-xs text-stone-500 hover:text-stone-900 underline uppercase tracking-wider font-bold"
                >
                  ← Back to Services
                </button>
                <span className="text-xs text-stone-500">2 of 4</span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-stone-900 uppercase tracking-tight flex items-center space-x-2">
                  <User className="w-5 h-5 text-stone-900" />
                  <span>Step 2: Choose Your Barber</span>
                </h3>
                <p className="text-xs text-stone-600 mt-1">
                  Selected Service: <strong className="text-stone-900">{selectedService.name} (${selectedService.price})</strong>
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Any Available Barber Option */}
                <button
                  id="booking-barber-any"
                  onClick={() => {
                    setSelectedBarber('any');
                    setStep(3);
                  }}
                  className={`p-4 border text-left transition-all flex items-center space-x-4 ${
                    selectedBarber === 'any'
                      ? 'border-stone-900 bg-stone-100'
                      : 'border-stone-200 bg-white hover:border-stone-400'
                  }`}
                >
                  <div className="w-12 h-12 bg-stone-900 text-stone-50 flex items-center justify-center font-bold text-lg shrink-0">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900 text-sm uppercase tracking-tight">First Available Barber</h4>
                    <p className="text-xs text-stone-500">Maximizes available time slot choices</p>
                  </div>
                </button>

                {BARBERS.map(barber => (
                  <button
                    key={barber.id}
                    id={`booking-barber-${barber.id}`}
                    onClick={() => {
                      setSelectedBarber(barber);
                      setStep(3);
                    }}
                    className={`p-4 border text-left transition-all flex items-center space-x-4 ${
                      selectedBarber !== 'any' && selectedBarber.id === barber.id
                        ? 'border-stone-900 bg-stone-100'
                        : 'border-stone-200 bg-white hover:border-stone-400'
                    }`}
                  >
                    <img
                      src={barber.avatar}
                      alt={barber.name}
                      className="w-12 h-12 object-cover border border-stone-300 shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <div className="flex items-center space-x-2">
                        <h4 className="font-bold text-stone-900 text-sm uppercase tracking-tight">{barber.name}</h4>
                        <span className="text-[10px] bg-stone-200 text-stone-900 px-1.5 py-0.5 font-bold">
                          ★ {barber.rating}
                        </span>
                      </div>
                      <p className="text-xs text-stone-500">{barber.role}</p>
                      <p className="text-[11px] text-stone-700 font-medium mt-0.5">{barber.specialty}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3: DATE & TIME SLOT */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-stone-200 pb-4">
                <button
                  onClick={() => setStep(2)}
                  className="text-xs text-stone-500 hover:text-stone-900 underline uppercase tracking-wider font-bold"
                >
                  ← Back to Barber
                </button>
                <span className="text-xs text-stone-500">3 of 4</span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-stone-900 uppercase tracking-tight flex items-center space-x-2">
                  <Calendar className="w-5 h-5 text-stone-900" />
                  <span>Step 3: Pick Date & Time Slot</span>
                </h3>
              </div>

              {/* Date Scroll Selector */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-stone-500 mb-2">
                  Select Date
                </label>
                <div className="flex space-x-3 overflow-x-auto pb-3 scrollbar-thin">
                  {availableDates.map(d => (
                    <button
                      key={d.iso}
                      id={`date-slot-${d.iso}`}
                      onClick={() => setSelectedDate(d.iso)}
                      className={`flex-shrink-0 w-20 py-3 border text-center transition-all ${
                        selectedDate === d.iso
                          ? 'border-stone-900 bg-stone-900 text-stone-50 font-bold shadow-sm'
                          : 'border-stone-200 bg-white hover:border-stone-400 text-stone-700'
                      }`}
                    >
                      <span className="block text-[11px] uppercase tracking-wider opacity-80">
                        {d.isToday ? 'TODAY' : d.dayName}
                      </span>
                      <span className="block text-xl font-extrabold my-0.5">
                        {d.dayNum}
                      </span>
                      <span className="block text-[10px] uppercase opacity-70">
                        {d.monthName}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Time Slots Grid */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-stone-500 mb-2">
                  Available Slots for {new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
                </label>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {timeSlots.map((slot, idx) => (
                    <button
                      key={idx}
                      id={`time-slot-${idx}`}
                      disabled={!slot.available}
                      onClick={() => setSelectedTime(slot.time)}
                      className={`py-2.5 px-3 border text-xs font-bold transition-all text-center uppercase tracking-wider ${
                        !slot.available
                          ? 'border-stone-200 bg-stone-100 text-stone-400 cursor-not-allowed line-through'
                          : selectedTime === slot.time
                          ? 'border-stone-900 bg-stone-900 text-stone-50 font-bold'
                          : 'border-stone-200 bg-white text-stone-800 hover:border-stone-400'
                      }`}
                    >
                      {slot.time}
                      {!slot.available && <span className="block text-[9px] text-stone-400 font-sans">Booked</span>}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-stone-200 flex justify-end">
                <button
                  id="confirm-datetime-next-btn"
                  onClick={() => setStep(4)}
                  className="bg-stone-900 hover:bg-stone-800 text-stone-50 font-bold px-6 py-3 text-xs uppercase tracking-widest transition-colors flex items-center space-x-2"
                >
                  <span>Continue to Details →</span>
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: CUSTOMER DETAILS & SIMULATED PAY */}
          {step === 4 && (
            <form onSubmit={handleCompleteBooking} className="space-y-6">
              <div className="flex items-center justify-between border-b border-stone-200 pb-4">
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="text-xs text-stone-500 hover:text-stone-900 underline uppercase tracking-wider font-bold"
                >
                  ← Back to Date & Time
                </button>
                <span className="text-xs text-stone-500">4 of 4</span>
              </div>

              {/* Order Summary Box */}
              <div className="bg-stone-100 p-4 border border-stone-200 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-stone-500">Selected Service:</span>
                  <span className="font-bold text-stone-900">{selectedService.name} (${selectedService.price.toFixed(2)})</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-stone-500">Barber:</span>
                  <span className="font-bold text-stone-900">
                    {selectedBarber === 'any' ? 'First Available Master Barber' : selectedBarber.name}
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-stone-500">Schedule:</span>
                  <span className="font-bold text-stone-900">
                    {selectedDate} @ {selectedTime}
                  </span>
                </div>
              </div>

              {/* Contact Information Fields */}
              <div className="space-y-4">
                <h4 className="text-xs font-black uppercase tracking-[0.2em] text-stone-500">
                  Your Information
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1 uppercase tracking-wider">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alexander Pierce"
                      value={customerName}
                      onChange={e => setCustomerName(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 focus:outline-none focus:border-stone-900 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1 uppercase tracking-wider">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="(212) 555-0199"
                      value={customerPhone}
                      onChange={e => setCustomerPhone(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 focus:outline-none focus:border-stone-900 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1 uppercase tracking-wider">Email Address (for confirmation) *</label>
                  <input
                    type="email"
                    required
                    placeholder="alexander@example.com"
                    value={customerEmail}
                    onChange={e => setCustomerEmail(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 focus:outline-none focus:border-stone-900 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1 uppercase tracking-wider">Special Cut Requests / Notes (Optional)</label>
                  <textarea
                    rows={2}
                    placeholder="e.g., Skin fade low drop, textured top with matte pomade finish."
                    value={notes}
                    onChange={e => setNotes(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-300 px-3.5 py-2.5 text-xs text-stone-900 focus:outline-none focus:border-stone-900 transition-colors"
                  />
                </div>
              </div>

              {/* Payment Method Selector */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-black uppercase tracking-[0.2em] text-stone-500">
                  Payment Method
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card_stripe')}
                    className={`p-3.5 border text-left transition-all flex items-center space-x-3 ${
                      paymentMethod === 'card_stripe'
                        ? 'border-stone-900 bg-stone-100 text-stone-900'
                        : 'border-stone-200 bg-white text-stone-600'
                    }`}
                  >
                    <CreditCard className="w-5 h-5 text-stone-900 shrink-0" />
                    <div>
                      <span className="block text-xs font-bold text-stone-900 uppercase tracking-tight">Pay Online Now</span>
                      <span className="block text-[10px] text-stone-500">Card / Apple Pay / Square</span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('shop')}
                    className={`p-3.5 border text-left transition-all flex items-center space-x-3 ${
                      paymentMethod === 'shop'
                        ? 'border-stone-900 bg-stone-100 text-stone-900'
                        : 'border-stone-200 bg-white text-stone-600'
                    }`}
                  >
                    <Scissors className="w-5 h-5 text-stone-900 shrink-0" />
                    <div>
                      <span className="block text-xs font-bold text-stone-900 uppercase tracking-tight">Pay at Shop</span>
                      <span className="block text-[10px] text-stone-500">Cash, Card or Contactless</span>
                    </div>
                  </button>
                </div>

                {/* Simulated Payment Card Inputs when Pay Online Selected */}
                {paymentMethod === 'card_stripe' && (
                  <div className="p-4 bg-stone-100 border border-stone-300 space-y-3">
                    <div className="flex items-center justify-between text-xs text-stone-700">
                      <span className="flex items-center space-x-1 font-bold">
                        <ShieldCheck className="w-4 h-4 text-stone-900" />
                        <span>Secure 256-bit Encrypted Checkout</span>
                      </span>
                      <span className="text-[10px] bg-stone-200 px-2 py-0.5 font-bold uppercase tracking-widest">TEST SANDBOX</span>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-stone-600 mb-1 uppercase tracking-wider">Card Number</label>
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={e => setCardNumber(e.target.value)}
                        className="w-full bg-white border border-stone-300 px-3 py-2 text-xs font-mono text-stone-900"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-stone-600 mb-1 uppercase tracking-wider">Expires</label>
                        <input
                          type="text"
                          value={cardExpiry}
                          onChange={e => setCardExpiry(e.target.value)}
                          className="w-full bg-white border border-stone-300 px-3 py-2 text-xs font-mono text-stone-900"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-stone-600 mb-1 uppercase tracking-wider">CVC / CWW</label>
                        <input
                          type="text"
                          value={cardCvc}
                          onChange={e => setCardCvc(e.target.value)}
                          className="w-full bg-white border border-stone-300 px-3 py-2 text-xs font-mono text-stone-900"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <div className="pt-4 border-t border-stone-200">
                <button
                  type="submit"
                  disabled={isProcessingPayment}
                  id="complete-booking-submit-btn"
                  className="w-full bg-stone-900 hover:bg-stone-800 text-stone-50 font-bold py-4 text-xs uppercase tracking-[0.2em] transition-colors flex items-center justify-center space-x-2"
                >
                  {isProcessingPayment ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" />
                      <span>Processing Appointment...</span>
                    </>
                  ) : (
                    <>
                      <Check className="w-5 h-5" />
                      <span>Confirm Appointment (${selectedService.price.toFixed(2)})</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          {/* STEP 5: SUCCESS CONFIRMATION RECEIPT */}
          {step === 5 && confirmedBooking && (
            <div className="text-center space-y-6 py-4">
              <div className="w-16 h-16 bg-stone-900 text-stone-50 flex items-center justify-center mx-auto border border-stone-800">
                <Check className="w-8 h-8 stroke-[3]" />
              </div>

              <div className="space-y-1">
                <span className="text-xs font-black text-stone-500 uppercase tracking-[0.2em]">
                  CONFIRMATION CODE: {confirmedBooking.id}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-stone-900">
                  YOU'RE BOOKED!
                </h3>
                <p className="text-stone-600 text-xs sm:text-sm max-w-md mx-auto">
                  We have saved your seat and sent a confirmation summary to <strong className="text-stone-900">{confirmedBooking.customerEmail}</strong>.
                </p>
              </div>

              {/* Detailed Digital Receipt Card */}
              <div className="bg-stone-50 p-6 border border-stone-300 text-left space-y-3 max-w-lg mx-auto">
                <div className="flex justify-between items-center border-b border-stone-200 pb-3">
                  <span className="text-xs text-stone-500">Service</span>
                  <span className="text-sm font-bold text-stone-900">{confirmedBooking.serviceName}</span>
                </div>
                <div className="flex justify-between items-center border-b border-stone-200 pb-3">
                  <span className="text-xs text-stone-500">Barber</span>
                  <span className="text-sm font-bold text-stone-900">{confirmedBooking.barberName}</span>
                </div>
                <div className="flex justify-between items-center border-b border-stone-200 pb-3">
                  <span className="text-xs text-stone-500">Date & Time</span>
                  <span className="text-sm font-bold text-stone-900">
                    {confirmedBooking.date} at {confirmedBooking.time}
                  </span>
                </div>
                <div className="flex justify-between items-center border-b border-stone-200 pb-3">
                  <span className="text-xs text-stone-500">Payment Status</span>
                  <span className="text-xs font-bold text-stone-900 bg-stone-200 px-2 py-0.5">
                    {confirmedBooking.paymentMethod === 'card_stripe' ? 'PAID ONLINE ($' + confirmedBooking.servicePrice + ')' : 'DUE AT SHOP ($' + confirmedBooking.servicePrice + ')'}
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs text-stone-500 pt-1">
                  <span>Location</span>
                  <span>428 Commerce Street, Suite 100</span>
                </div>
              </div>

              {/* Calendar Sync & Actions */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  onClick={() => alert(`Simulated Google Calendar sync event created for ${confirmedBooking.date} at ${confirmedBooking.time}!`)}
                  className="w-full sm:w-auto bg-stone-200 hover:bg-stone-300 text-stone-900 text-xs font-bold uppercase tracking-wider px-4 py-2.5 border border-stone-300 flex items-center justify-center space-x-2"
                >
                  <ExternalLink className="w-4 h-4 text-stone-900" />
                  <span>Add to Google Calendar</span>
                </button>

                <button
                  onClick={handleResetForm}
                  className="w-full sm:w-auto bg-stone-900 hover:bg-stone-800 text-stone-50 font-bold text-xs uppercase tracking-widest px-6 py-2.5 transition-colors"
                >
                  Book Another Appointment
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
