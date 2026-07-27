import { Service, Barber, GalleryItem, DayHours } from '../types';

// Hero image generated asset path
export const HERO_IMAGE = '/src/assets/images/hero_barber_1785070975128.jpg';
export const ABOUT_IMAGE = '/src/assets/images/barber_team_1785070989713.jpg';

export const SERVICES: Service[] = [
  {
    id: 's1',
    name: 'កាត់សក់ និងកោពុកមាត់',
    price: 2.50,
    durationMinutes: 25,
    description: 'សេវាកម្មកាត់សក់ម៉ូដទាន់សម័យ និងកោពុកមាត់រៀបចំទម្រង់មុខយ៉ាងស្អាតបាតដោយជាងជំនាញ។',
    category: 'hair_beard',
    popular: true
  },
  {
    id: 's2',
    name: 'អ៊ុតសក់ និងស្ពារ',
    price: 20.00,
    durationMinutes: 90,
    description: 'សេវាកម្មអ៊ុតសក់ត្រង់ អ៊ុតពន្លកម៉ូដ និងស្ពារថែរក្សាឫសសក់ឱ្យទន់រលោងមានទម្ងន់។',
    category: 'perm_spa',
    popular: true
  },
  {
    id: 's3',
    name: 'កក់សក់ និងផ្លុំ',
    price: 1.99,
    durationMinutes: 5,
    description: 'សេវាកម្មកក់សក់ជម្រះកខ្វក់ ម៉ាស៊ាសស្បែកក្បាលសម្រួលអារម្មណ៍ និងផ្លុំសក់បង្កើតម៉ូដយ៉ាងរហ័ស។',
    category: 'shampoo_dry'
  },
  {
    id: 's4',
    name: 'កោពុកមាត់ និងស្ពារមុខ',
    price: 3.00,
    durationMinutes: 30,
    description: 'កោពុកមាត់បែបបុរាណ ស្ពៃកន្សែងក្ដៅ ព្រមទាំងម៉ាស៊ាសមុខជួយឱ្យស្បែកស្រស់ថ្លា។',
    category: 'hair_beard'
  },
  {
    id: 's5',
    name: 'កាត់សក់កុមារ (Junior Cut)',
    price: 2.00,
    durationMinutes: 20,
    description: 'កាត់សក់កុមារតូចៗ ដោយភាពអត់ធ្មត់ និងបច្ចេកទេសទន់ភ្លន់។',
    category: 'hair_beard'
  },
  {
    id: 's6',
    name: 'កញ្ចប់សេវាកម្ម VIP បរិយាកាសហាង',
    price: 25.00,
    durationMinutes: 120,
    description: 'កញ្ចប់សេវាកម្ម VIP ពេញលេញ រួមមានកាត់សក់ កោពុកមាត់ កក់សក់ ផ្លុំ ស្ពារ និងភេសជ្ជៈកពិសារក្នុងហាង។',
    category: 'atmosphere'
  }
];

export const BARBERS: Barber[] = [
  {
    id: 'b1',
    name: "Marcus 'Ace' Vance",
    role: 'ស្ថាបនិក និងជាងកាត់សក់ជាន់ខ្ពស់',
    bio: 'មានបទពិសោធន៍ជាង ១២ ឆ្នាំក្នុងការកាត់សក់ម៉ូដទាន់សម័យ ជំនាញខាងកាត់សក់ Skin Fade និងកាត់ដោយកន្ត្រៃយ៉ាងស្អាតបាត។',
    experienceYears: 12,
    specialty: 'កាត់ Skin Fade & ម៉ូដទាន់សម័យ',
    avatar: ABOUT_IMAGE,
    rating: 4.9,
    reviewCount: 320
  },
  {
    id: 'b2',
    name: 'Elena Rostova',
    role: 'ជាងម៉ូដសក់ និងជំនាញកោពុកមាត់',
    bio: 'មានបទពិសោធន៍ ៨ ឆ្នាំលើការរៀបចំទម្រង់ពុកមាត់ និងកោពុកមាត់ដោយកន្សែងក្ដៅ ធ្វើឱ្យអតិថិជនមានអារម្មណ៍ធូរស្រាល និងស្រស់ស្រាយ។',
    experienceYears: 8,
    specialty: 'កោពុកមាត់បែបបុរាណ & ស្ពារមុខ',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80',
    rating: 5.0,
    reviewCount: 215
  },
  {
    id: 'b3',
    name: 'David Chen',
    role: 'ជាងកាត់សក់ម៉ូដបុរាណ និងទាន់សម័យ',
    bio: 'មានបេះដូងស្រឡាញ់សិល្បៈកាត់សក់បុរាណ និងទាន់សម័យ។ ដាវីត ធានាថាអតិថិជនគ្រប់រូបទទួលបានម៉ូដសក់ដ៏ស័ក្តិសមបំផុត។',
    experienceYears: 6,
    specialty: 'កាត់សក់ម៉ូដបុរាណ & ម៉ូដទាន់សម័យ',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    rating: 4.8,
    reviewCount: 184
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'ម៉ូដសក់ Mid Skin Fade & Textured Crop',
    category: 'fades',
    image: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=800&q=80',
    barberName: "Marcus 'Ace' Vance"
  },
  {
    id: 'g2',
    title: 'សេវាកម្មរៀបចំទម្រង់ពុកមាត់ & កោរពុកមាត់',
    category: 'beards',
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=800&q=80',
    barberName: 'Elena Rostova'
  },
  {
    id: 'g3',
    title: 'ម៉ូដសក់ Classic Pompadour Taper',
    category: 'classics',
    image: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=800&q=80',
    barberName: 'David Chen'
  },
  {
    id: 'g4',
    title: 'ម៉ូដសក់ Low Drop Fade',
    category: 'fades',
    image: 'https://images.unsplash.com/photo-1517832606589-715006d01306?auto=format&fit=crop&w=800&q=80',
    barberName: "Marcus 'Ace' Vance"
  },
  {
    id: 'g5',
    title: 'បរិយាកាសក្នុងហាងកាត់សក់ ឯករាជ',
    category: 'shop',
    image: HERO_IMAGE,
    barberName: 'ហាងកាត់សក់ ឯករាជ'
  },
  {
    id: 'g6',
    title: 'សេវាកម្មកាត់សក់ពេញលេញ & កន្សែងក្ដៅ',
    category: 'beards',
    image: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=800&q=80',
    barberName: 'Elena Rostova'
  }
];

export const SHOP_HOURS: DayHours[] = [
  { day: 'ចន្ទ', dayIndex: 1, open: '09:00', close: '19:00', formatted: '9:00 ព្រឹក - 7:00 យប់', isClosed: false },
  { day: 'អង្គារ', dayIndex: 2, open: '09:00', close: '19:00', formatted: '9:00 ព្រឹក - 7:00 យប់', isClosed: false },
  { day: 'ពុធ', dayIndex: 3, open: '09:00', close: '19:00', formatted: '9:00 ព្រឹក - 7:00 យប់', isClosed: false },
  { day: 'ប្រហស្បតិ៍', dayIndex: 4, open: '09:00', close: '20:00', formatted: '9:00 ព្រឹក - 8:00 យប់', isClosed: false },
  { day: 'សុក្រ', dayIndex: 5, open: '08:30', close: '20:00', formatted: '8:30 ព្រឹក - 8:00 យប់', isClosed: false },
  { day: 'សៅរ៍', dayIndex: 6, open: '08:00', close: '18:00', formatted: '8:00 ព្រឹក - 6:00 យប់', isClosed: false },
  { day: 'អាទិត្យ', dayIndex: 0, open: '10:00', close: '16:00', formatted: '10:00 ព្រឹក - 4:00 រសៀល', isClosed: false }
];

export const SHOP_INFO = {
  name: 'ហាងកាត់សក់ ឯករាជ',
  tagline: 'ម៉ូតសក់ទាន់សម័យ និងពេញនិយម',
  address: 'សង្កាត់ ១, ក្រុងព្រះសីហនុ',
  city: 'ខេត្តព្រះសីហនុ',
  phone: '096 122 1223',
  email: 'booking@ekareach-barbershop.com',
  socials: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    tiktok: 'https://tiktok.com'
  }
};
