export type ProductCategory = 'smartphone' | 'accessory';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  price: number;
  originalPrice: number;
  rating: number;
  reviewsCount: number;
  specs: string[];
  imageUrl: string;
  description: string;
  stock: number;
  isPopular?: boolean;
}

export type RepairStatus = 'booked' | 'diagnosing' | 'repairing' | 'testing' | 'ready';

export interface RepairBooking {
  bookingId: string;
  customerName: string;
  customerPhone: string;
  deviceBrand: string;
  deviceModel: string;
  repairType: string;
  description: string;
  preferredDate: string;
  preferredTimeSlot: string;
  status: RepairStatus;
  createdAt: string;
  estimatedCost: string;
}

export interface StoreReview {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
  categoryTag?: string;
  ownerResponse?: string;
}
