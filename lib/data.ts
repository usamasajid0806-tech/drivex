export type VehicleCategory = 'economy' | 'suv' | 'luxury' | 'van' | 'sports';
export type VehicleStatus = 'available' | 'rented' | 'maintenance';
export type BookingStatus = 'confirmed' | 'active' | 'completed' | 'cancelled';
export type FuelType = 'petrol' | 'diesel' | 'electric' | 'hybrid';
export type Transmission = 'automatic' | 'manual';

export interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  category: VehicleCategory;
  status: VehicleStatus;
  dailyRate: number;
  depositAmount: number;
  seats: number;
  transmission: Transmission;
  fuelType: FuelType;
  image: string;
  description: string;
  features: string[];
  rating: number;
  reviewCount: number;
  location: string;
}

export interface Booking {
  id: string;
  refCode: string;
  vehicleId: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  startDate: string;
  endDate: string;
  status: BookingStatus;
  totalPrice: number;
  deposit: number;
  addons: string[];
  promoCode?: string;
  createdAt: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  joinedAt: string;
  totalBookings: number;
  totalSpent: number;
}

// --- MOCK VEHICLES ---
export const VEHICLES: Vehicle[] = [
  {
    id: 'v1',
    make: 'Toyota',
    model: 'Camry',
    year: 2023,
    category: 'economy',
    status: 'available',
    dailyRate: 45,
    depositAmount: 200,
    seats: 5,
    transmission: 'automatic',
    fuelType: 'petrol',
    image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&q=80',
    description: 'A reliable and fuel-efficient sedan perfect for city and highway driving.',
    features: ['Bluetooth', 'Backup Camera', 'USB Charging', 'Air Conditioning'],
    rating: 4.6,
    reviewCount: 124,
    location: 'Downtown',
  },
  {
    id: 'v2',
    make: 'Ford',
    model: 'Explorer',
    year: 2023,
    category: 'suv',
    status: 'available',
    dailyRate: 89,
    depositAmount: 350,
    seats: 7,
    transmission: 'automatic',
    fuelType: 'petrol',
    image: 'https://images.unsplash.com/photo-1551830820-330a71b99659?w=800&q=80',
    description: 'Spacious 7-seater SUV ideal for family trips and adventure travel.',
    features: ['4WD', 'Panoramic Roof', 'Apple CarPlay', 'Heated Seats', '3rd Row Seating'],
    rating: 4.8,
    reviewCount: 89,
    location: 'Airport',
  },
  {
    id: 'v3',
    make: 'BMW',
    model: '5 Series',
    year: 2024,
    category: 'luxury',
    status: 'available',
    dailyRate: 149,
    depositAmount: 600,
    seats: 5,
    transmission: 'automatic',
    fuelType: 'hybrid',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80',
    description: 'Experience premium driving comfort with cutting-edge technology.',
    features: ['Leather Interior', 'Harman Kardon Audio', 'Adaptive Cruise', 'Wireless Charging', 'Head-Up Display'],
    rating: 4.9,
    reviewCount: 56,
    location: 'Downtown',
  },
  {
    id: 'v4',
    make: 'Mercedes',
    model: 'Sprinter Van',
    year: 2022,
    category: 'van',
    status: 'available',
    dailyRate: 120,
    depositAmount: 400,
    seats: 12,
    transmission: 'manual',
    fuelType: 'diesel',
    image: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800&q=80',
    description: 'Perfect for group travel, events, or moving cargo across the city.',
    features: ['High Roof', 'Rear AC', 'Large Cargo Space', 'Tow Hitch'],
    rating: 4.4,
    reviewCount: 41,
    location: 'Westside',
  },
  {
    id: 'v5',
    make: 'Porsche',
    model: '911 Carrera',
    year: 2024,
    category: 'sports',
    status: 'available',
    dailyRate: 249,
    depositAmount: 1000,
    seats: 2,
    transmission: 'automatic',
    fuelType: 'petrol',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80',
    description: 'Iconic sports car delivering an unforgettable driving experience.',
    features: ['Sport Chrono Package', 'BOSE Audio', 'Launch Control', 'Carbon Trim', 'Sport Exhaust'],
    rating: 5.0,
    reviewCount: 28,
    location: 'Airport',
  },
  {
    id: 'v6',
    make: 'Tesla',
    model: 'Model 3',
    year: 2024,
    category: 'economy',
    status: 'available',
    dailyRate: 79,
    depositAmount: 300,
    seats: 5,
    transmission: 'automatic',
    fuelType: 'electric',
    image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&q=80',
    description: 'Zero-emission electric sedan with autopilot and supercharging network access.',
    features: ['Autopilot', '358mi Range', 'Full Glass Roof', 'Over-the-Air Updates', 'Supercharger Access'],
    rating: 4.7,
    reviewCount: 203,
    location: 'Downtown',
  },
  {
    id: 'v7',
    make: 'Honda',
    model: 'CR-V',
    year: 2023,
    category: 'suv',
    status: 'rented',
    dailyRate: 72,
    depositAmount: 280,
    seats: 5,
    transmission: 'automatic',
    fuelType: 'hybrid',
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&q=80',
    description: 'Practical hybrid SUV with excellent fuel economy and cargo flexibility.',
    features: ['Honda Sensing', 'Hands-Free Trunk', 'Wireless CarPlay', 'Heated Steering'],
    rating: 4.5,
    reviewCount: 91,
    location: 'Westside',
  },
  {
    id: 'v8',
    make: 'Rolls-Royce',
    model: 'Ghost',
    year: 2024,
    category: 'luxury',
    status: 'available',
    dailyRate: 499,
    depositAmount: 2000,
    seats: 5,
    transmission: 'automatic',
    fuelType: 'petrol',
    image: 'https://images.unsplash.com/photo-1631295868223-63265b40d9e4?w=800&q=80',
    description: 'The pinnacle of automotive luxury. Arrive in absolute silence and splendour.',
    features: ['Starlight Headliner', 'Champagne Fridge', 'Bespoke Audio', 'Lambswool Mats', 'Chauffeur Mode'],
    rating: 5.0,
    reviewCount: 12,
    location: 'Downtown',
  },
];

// --- MOCK BOOKINGS ---
export const BOOKINGS: Booking[] = [
  {
    id: 'b1',
    refCode: 'VRS-A7F2B',
    vehicleId: 'v7',
    customerId: 'c1',
    customerName: 'James Wilson',
    customerEmail: 'james@example.com',
    startDate: '2026-06-25',
    endDate: '2026-06-30',
    status: 'active',
    totalPrice: 360,
    deposit: 280,
    addons: ['GPS', 'Insurance'],
    createdAt: '2026-06-24T10:30:00Z',
  },
  {
    id: 'b2',
    refCode: 'VRS-C9D4E',
    vehicleId: 'v3',
    customerId: 'c2',
    customerName: 'Sarah Chen',
    customerEmail: 'sarah@example.com',
    startDate: '2026-07-01',
    endDate: '2026-07-04',
    status: 'confirmed',
    totalPrice: 447,
    deposit: 600,
    addons: ['Child Seat'],
    createdAt: '2026-06-28T14:15:00Z',
  },
  {
    id: 'b3',
    refCode: 'VRS-E1F6G',
    vehicleId: 'v1',
    customerId: 'c3',
    customerName: 'Mike Torres',
    customerEmail: 'mike@example.com',
    startDate: '2026-06-10',
    endDate: '2026-06-14',
    status: 'completed',
    totalPrice: 180,
    deposit: 200,
    addons: [],
    createdAt: '2026-06-09T09:00:00Z',
  },
  {
    id: 'b4',
    refCode: 'VRS-H3K8L',
    vehicleId: 'v5',
    customerId: 'c4',
    customerName: 'Emma Davis',
    customerEmail: 'emma@example.com',
    startDate: '2026-07-10',
    endDate: '2026-07-13',
    status: 'confirmed',
    totalPrice: 747,
    deposit: 1000,
    addons: ['GPS', 'Insurance'],
    createdAt: '2026-06-29T08:00:00Z',
  },
];

export const CUSTOMERS: Customer[] = [
  { id: 'c1', name: 'James Wilson', email: 'james@example.com', phone: '+1 555-0101', joinedAt: '2025-03-12', totalBookings: 5, totalSpent: 1240 },
  { id: 'c2', name: 'Sarah Chen', email: 'sarah@example.com', phone: '+1 555-0102', joinedAt: '2025-07-22', totalBookings: 3, totalSpent: 890 },
  { id: 'c3', name: 'Mike Torres', email: 'mike@example.com', phone: '+1 555-0103', joinedAt: '2026-01-05', totalBookings: 2, totalSpent: 430 },
  { id: 'c4', name: 'Emma Davis', email: 'emma@example.com', phone: '+1 555-0104', joinedAt: '2025-11-18', totalBookings: 7, totalSpent: 3200 },
];

export const ADDONS = [
  { id: 'gps', label: 'GPS Navigation', pricePerDay: 8, icon: '🗺️' },
  { id: 'insurance', label: 'Full Coverage Insurance', pricePerDay: 15, icon: '🛡️' },
  { id: 'child_seat', label: 'Child Safety Seat', pricePerDay: 10, icon: '👶' },
  { id: 'driver', label: 'Additional Driver', pricePerDay: 12, icon: '👤' },
];

export const PROMO_CODES: Record<string, number> = {
  SAVE10: 10,
  WELCOME20: 20,
  VIP15: 15,
};

// Helper: calculate days between two date strings
export function calcDays(start: string, end: string): number {
  return Math.max(1, Math.ceil((new Date(end).getTime() - new Date(start).getTime()) / 86400000));
}

// Helper: get vehicle by id
export function getVehicle(id: string): Vehicle | undefined {
  return VEHICLES.find((v) => v.id === id);
}

// Helper: format currency
export function fmt(amount: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount);
}

// Helper: category label
export function categoryLabel(cat: VehicleCategory): string {
  const map: Record<VehicleCategory, string> = {
    economy: 'Economy',
    suv: 'SUV',
    luxury: 'Luxury',
    van: 'Van',
    sports: 'Sports',
  };
  return map[cat];
}
