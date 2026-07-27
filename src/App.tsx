import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { BookingWidget } from './components/BookingWidget';
import { MyBookingsModal } from './components/MyBookingsModal';
import { AboutSection } from './components/AboutSection';
import { GallerySection } from './components/GallerySection';
import { LocationHoursSection } from './components/LocationHoursSection';
import { Footer } from './components/Footer';
import { Service, BookingDetails } from './types';

export default function App() {
  // Active Bookings saved in local storage
  const [userBookings, setUserBookings] = useState<BookingDetails[]>(() => {
    try {
      const saved = localStorage.getItem('apex_barbershop_bookings');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [preselectedService, setPreselectedService] = useState<Service | null>(null);
  const [isMyBookingsOpen, setIsMyBookingsOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('apex_barbershop_bookings', JSON.stringify(userBookings));
    } catch (e) {
      console.error('Failed to save bookings to localStorage', e);
    }
  }, [userBookings]);

  const handleBookNowGeneral = () => {
    setPreselectedService(null);
    const element = document.getElementById('booking-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectServiceToBook = (service: Service) => {
    setPreselectedService(service);
    const element = document.getElementById('booking-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookingConfirmed = (newBooking: BookingDetails) => {
    setUserBookings(prev => [newBooking, ...prev]);
  };

  const handleCancelBooking = (bookingId: string) => {
    setUserBookings(prev =>
      prev.map(b => (b.id === bookingId ? { ...b, status: 'cancelled' as const } : b))
    );
  };

  const activeCount = userBookings.filter(b => b.status === 'confirmed').length;

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans selection:bg-stone-900 selection:text-stone-50">
      {/* Navigation Header */}
      <Header
        onBookNowClick={handleBookNowGeneral}
        onMyBookingsClick={() => setIsMyBookingsOpen(true)}
        activeBookingsCount={activeCount}
      />

      {/* Hero Banner */}
      <Hero
        onBookClick={handleBookNowGeneral}
        onExploreServicesClick={() => {
          const el = document.getElementById('services');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Services & Prices */}
      <ServicesSection onSelectServiceToBook={handleSelectServiceToBook} />

      {/* Embedded Online Booking Widget */}
      <BookingWidget
        preselectedService={preselectedService}
        onBookingConfirmed={handleBookingConfirmed}
      />

      {/* About Section */}
      <AboutSection />

      {/* Haircut Gallery */}
      <GallerySection />

      {/* Location & Opening Hours */}
      <LocationHoursSection />

      {/* Footer */}
      <Footer />

      {/* My Bookings Modal */}
      <MyBookingsModal
        isOpen={isMyBookingsOpen}
        onClose={() => setIsMyBookingsOpen(false)}
        bookings={userBookings}
        onCancelBooking={handleCancelBooking}
      />
    </div>
  );
}
