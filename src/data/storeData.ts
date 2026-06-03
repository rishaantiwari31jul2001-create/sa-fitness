import { Product, StoreReview } from '../types';

export interface RepairService {
  id: string;
  name: string;
  category: string;
  basePrice: number;
  duration: string;
  description: string;
}

export const STORE_INFO = {
  name: "Prajapati Mobile Store",
  hindiName: "प्रजापति मोबाइल स्टोर",
  rating: 5.0,
  reviewsCount: 644,
  phone: "093358 62780",
  address: "569/435, Kanpur Rd, near Jwala Devi Mandir, Barigawa, lda, Lucknow, Uttar Pradesh 226012",
  mapCoordinate: "QVWX+7R Lucknow, Uttar Pradesh",
  hours: {
    weekday: "10:00 AM - 10:30 PM",
    sunday: "10:00 AM - 10:30 PM",
    status: "Open · Closes 10:30 pm"
  },
  tagline: "Best rate in Lucknow for premium smartphones and expert repairs! 😜",
  facebookUrl: "#",
  websiteUrl: "https://digitalintouch.co.in"
};

export const REPAIR_SERVICES: RepairService[] = [
  {
    id: "screen",
    name: "Screen Replacement",
    category: "Display",
    basePrice: 999,
    duration: "45-60 mins",
    description: "Cracked glass, bleeding display, touch non-responsive, or blank screen. Premium OEM parts with warranty."
  },
  {
    id: "battery",
    name: "Battery Replacement",
    category: "Power",
    basePrice: 699,
    duration: "30 mins",
    description: "Fast battery draining, phone swelling, unexpected shutdowns, or slow charging issues."
  },
  {
    id: "port",
    name: "Charging Port Repair",
    category: "Chargin",
    basePrice: 499,
    duration: "30-40 mins",
    description: "Loose charging pin, erratic connection, fast charging issues, or liquid damage in charging jack."
  },
  {
    id: "camera",
    name: "Camera Repair / Replacement",
    category: "Camera",
    basePrice: 799,
    duration: "60 mins",
    description: "Blurry rear/front photos, non-functional flash, cracked outer lens glass, or camera focus failure."
  },
  {
    id: "water",
    name: "Liquid Damage Treatment",
    category: "Diagnostics",
    basePrice: 899,
    duration: "2-4 hours",
    description: "Ultrasonic chemical wash and diagnostic check if phone fell in water or mock liquid exposure."
  },
  {
    id: "software",
    name: "Software & OS Flashing",
    category: "Software",
    basePrice: 399,
    duration: "30-50 mins",
    description: "Stuck on logo (bootloop), secure data backup, password bypass, customized ROM, or operating system upgrade."
  },
  {
    id: "speaker",
    name: "Speaker & Microphone Repair",
    category: "Audio",
    basePrice: 350,
    duration: "30 mins",
    description: "Low voice during calls, speaker buzz, crackling sound, or completely silent audio."
  }
];

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "iPhone 15 Pro",
    brand: "Apple",
    category: "smartphone",
    price: 119900,
    originalPrice: 129900,
    rating: 4.9,
    reviewsCount: 142,
    specs: ["128GB Storage", "A17 Pro Chip", "6.1\" Super Retina XDR", "48MP Main Camera", "Titanium Design"],
    imageUrl: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&auto=format&fit=crop&q=60",
    description: "Forged in titanium and featuring the groundbreaking A17 Pro chip, a customizable Action button, and the most powerful iPhone camera system ever.",
    stock: 8,
    isPopular: true
  },
  {
    id: "p2",
    name: "Samsung Galaxy S24 Ultra",
    brand: "Samsung",
    category: "smartphone",
    price: 112990,
    originalPrice: 119990,
    rating: 4.8,
    reviewsCount: 98,
    specs: ["256GB Storage", "12GB RAM", "Snapdragon 8 Gen 3", "200MP Quad Camera", "S-Pen Included"],
    imageUrl: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500&auto=format&fit=crop&q=60",
    description: "Meet Galaxy S24 Ultra, the ultimate form of Galaxy Ultra with a new titanium exterior and a 6.8-inch flat screen display. Unleash whole new levels of creativity with Galaxy AI.",
    stock: 5,
    isPopular: true
  },
  {
    id: "p3",
    name: "OnePlus 12 5G",
    brand: "OnePlus",
    category: "smartphone",
    price: 64999,
    originalPrice: 69999,
    rating: 4.7,
    reviewsCount: 165,
    specs: ["256GB Storage", "12GB RAM", "Snapdragon 8 Gen 3", "100W SUPERVOOC Charge", "Sony LYT-808 Camera"],
    imageUrl: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&auto=format&fit=crop&q=60",
    description: "Redefined flagship experience featuring elite parameters, 4th Gen Hasselblad Camera for Mobile, and high-density, incredibly quick-charging battery system.",
    stock: 12,
    isPopular: true
  },
  {
    id: "p4",
    name: "Redmi Note 13 Pro+ 5G",
    brand: "Xiaomi",
    category: "smartphone",
    price: 29999,
    originalPrice: 33999,
    rating: 4.8,
    reviewsCount: 224,
    specs: ["256GB Storage", "8GB RAM", "MediaTek Dimensity 7200-Ultra", "200MP OIS Camera", "120W HyperCharge"],
    imageUrl: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&auto=format&fit=crop&q=60",
    description: "Super-resolution 200MP camera with OIS inside a beautiful curved screen, featuring structural IP68 water resistance and blazing-fast charging.",
    stock: 15,
    isPopular: false
  },
  {
    id: "p5",
    name: "Realme 12 Pro+ 5G",
    brand: "Realme",
    category: "smartphone",
    price: 27999,
    originalPrice: 31999,
    rating: 4.7,
    reviewsCount: 88,
    specs: ["128GB Storage", "8GB RAM", "Snapdragon 7s Gen 2", "64MP Periscope Camera", "Vegan Leather back"],
    imageUrl: "https://images.unsplash.com/photo-1565849906461-0e44030c3b6f?w=500&auto=format&fit=crop&q=60",
    description: "Standout photography with a real Periscope Portrait camera, dynamic 120Hz curved display, and premium luxury watch-inspired vegan leather styling.",
    stock: 9,
    isPopular: false
  },
  {
    id: "p6",
    name: "OnePlus Nord CE 4 Lite 5G",
    brand: "OnePlus",
    category: "smartphone",
    price: 19999,
    originalPrice: 21999,
    rating: 4.6,
    reviewsCount: 74,
    specs: ["128GB Storage", "8GB RAM", "Snapdragon 695 5G", "80W SUPERVOOC", "Super Bright AMOLED Screen"],
    imageUrl: "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=500&auto=format&fit=crop&q=60",
    description: "Budget powerhouse from OnePlus bringing flagship features, incredible battery lifespan, vibrant fluid screen, and elegant form-factor.",
    stock: 20
  },
  {
    id: "a1",
    name: "OnePlus Nord Buds 2r",
    brand: "OnePlus",
    category: "accessory",
    price: 1899,
    originalPrice: 2299,
    rating: 4.7,
    reviewsCount: 112,
    specs: ["IP55 Rated Active Protection", "12.4mm Dynamic Bass Drivers", "Up to 38 hours playback", "Dual Mics with AI Clear Calls"],
    imageUrl: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&auto=format&fit=crop&q=60",
    description: "Premium sound without the heavy price tag. Experience booming sound, rich bass, long battery life, and crystal clear call quality.",
    stock: 35,
    isPopular: true
  },
  {
    id: "a2",
    name: "Mi 33W SonicCharge Fast Charger combo",
    brand: "Xiaomi",
    category: "accessory",
    price: 899,
    originalPrice: 1199,
    rating: 4.8,
    reviewsCount: 198,
    specs: ["Dual Port QC 3.0", "33W Max Speed", "Includes USB Type-C Cable", "Safety Protections built-in"],
    imageUrl: "https://images.unsplash.com/photo-1609592424109-dd9892f1b17c?w=500&auto=format&fit=crop&q=60",
    description: "Ultra-fast charging adapter that powers your smart devices in split-seconds. Manufactured with highest fireproof-grade materials.",
    stock: 50,
    isPopular: true
  },
  {
    id: "a3",
    name: "Anker PowerCore 20,000mAh Powerbank",
    brand: "Anker",
    category: "accessory",
    price: 2499,
    originalPrice: 3299,
    rating: 4.9,
    reviewsCount: 89,
    specs: ["20000mAh capacity", "PowerIQ 2.0 dual charge", "Matte Anti-Scratch Grid", "USB-C Input & Output"],
    imageUrl: "https://images.unsplash.com/photo-1609592812206-0a34856d8a7a?w=500&auto=format&fit=crop&q=60",
    description: "High-capacity external battery, capable of multiple charges for any modern smartphone, featuring high speed charge and Anker's multi-protection standard.",
    stock: 25,
    isPopular: false
  },
  {
    id: "a4",
    name: "Spigen Liquid Air Rugged Armor Case",
    brand: "Spigen",
    category: "accessory",
    price: 999,
    originalPrice: 1499,
    rating: 4.8,
    reviewsCount: 76,
    specs: ["Mil-Grade Air Cushion cornering", "Flexible TPU construction", "Geometric Matte finish", "Raised lips for lens protection"],
    imageUrl: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&auto=format&fit=crop&q=60",
    description: "Premium matte-finished textured cover giving absolute military-level shock protection without making the design bulky. Perfect for premium devices.",
    stock: 45
  }
];

export const GENERAL_REVIEWS: StoreReview[] = [
  {
    id: "r1",
    author: "Gaurav Yadav",
    rating: 5.0,
    text: "New mobile phones of any company are available here and mobile repairing is also done here. I like this shop very much.💯😍",
    date: "3 months ago",
    categoryTag: "mobile repair",
    ownerResponse: "Thanku brother"
  },
  {
    id: "r2",
    author: "Rishabh Gupta",
    rating: 5.0,
    text: "Good shop. Mobile accessories available here. The service is fast and extremely professional.",
    date: "6 months ago",
    categoryTag: "mobile accessories",
    ownerResponse: "Thanku"
  },
  {
    id: "r3",
    author: "Ram Pal",
    rating: 5.0,
    text: "Best store for smartphone and accessories in lucknow best rate in lucknow compare to any other store.. Highly recommend",
    date: "a year ago",
    categoryTag: "mobile sales",
    ownerResponse: "Thanku"
  },
  {
    id: "r4",
    author: "Udit Narayan",
    rating: 5.0,
    text: "Good experience services are good best thing is owner behaviour is elegant. Answered all my query calmly.",
    date: "2 months ago",
    categoryTag: "accessories",
    ownerResponse: "Thank you so much, we appreciate your patronage!"
  },
  {
    id: "r5",
    author: "Aman Prajapati",
    rating: 5.0,
    text: "Good discounted offers and very polite staff. I got my damaged Realme display solved in under an hour.",
    date: "14 days ago",
    categoryTag: "mobile repair",
    ownerResponse: "Thanku brother! Highly happy to help"
  }
];

export const POPULAR_TIMES_WEDNESDAY = [
  { hour: "9 AM", value: 12 },
  { hour: "11 AM", value: 35 },
  { hour: "1 PM", value: 65 },
  { hour: "3 PM", value: 48 },
  { hour: "5 PM", value: 85 },
  { hour: "7 PM", value: 100 },
  { hour: "9 PM", value: 78 },
  { hour: "10 PM", value: 30 }
];
