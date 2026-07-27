export interface Service {
  id: string;
  name: string;
  price: number;
  durationMinutes: number;
  description: string;
  category: 'hair_beard' | 'perm_spa' | 'shampoo_dry' | 'atmosphere' | string;
  popular?: boolean;
}

export interface Barber {
  id: string;
  name: string;
  role: string;
  bio: string;
  experienceYears: number;
  specialty: string;
  avatar: string;
  rating: number;
  reviewCount: number;
}

export interface TimeSlot {
  time: string; // e.g. "09:30 AM"
  available: boolean;
}

export interface BookingDetails {
  id: string;
  serviceId: string;
  serviceName: string;
  servicePrice: number;
  barberId: string;
  barberName: string;
  date: string; // YYYY-MM-DD
  time: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  notes?: string;
  paymentMethod: 'shop' | 'card_stripe' | 'square_pay';
  status: 'confirmed' | 'cancelled';
  createdAt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'fades' | 'beards' | 'classics' | 'shop';
  image: string;
  barberName: string;
}

export interface DayHours {
  day: string;
  dayIndex: number; // 0 = Sunday, 1 = Monday, etc.
  open: string; // e.g. "09:00"
  close: string; // e.g. "19:00"
  formatted: string; // e.g. "9:00 AM - 7:00 PM"
  isClosed: boolean;
}
