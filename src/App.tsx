import React, { useState, useEffect } from 'react';
import { Star, ShieldAlert, Sparkles, MapPin, Phone, MessageSquare, Wrench, ChevronRight, ShoppingBag, Clock } from 'lucide-react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductList from './components/ProductList';
import RepairBooking from './components/RepairBooking';
import BookingTracker from './components/BookingTracker';
import ReviewsSection from './components/ReviewsSection';
import AboutSection from './components/AboutSection';
import CartOverlay from './components/CartOverlay';

import { STORE_INFO, PRODUCTS, GENERAL_REVIEWS } from './data/storeData';
import { Product, RepairBooking as BookingType } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [cart, setCart] = useState<{ product: Product; quantity: number }[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [activeTrackingId, setActiveTrackingId] = useState<string>('');

  // Handle active cart ids to show dynamic checks
  const savedProductsIds = cart.map(item => item.product.id);

  const handleAddToCart = (product: Product) => {
    setCart(prevCart => {
      const existing = prevCart.find(item => item.product.id === product.id);
      if (existing) {
        // Only increase quantity if stock permits
        if (existing.quantity >= product.stock) {
          alert(`Could not reserve more; only ${product.stock} units available in stock!`);
          return prevCart;
        }
        return prevCart.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { product, quantity: 1 }];
    });
    // Open cart sidebar automatically when reserving
    setIsCartOpen(true);
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart(prevCart => prevCart.filter(item => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleBookingSubmitted = (booking: BookingType) => {
    setActiveTrackingId(booking.bookingId);
    // After 2.5 seconds, automatically steer users to the live Tracker page to demonstrate the tracking flow!
    setTimeout(() => {
      setActiveTab('track');
    }, 2000);
  };

  const formatter = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  });

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white flex flex-col justify-between selection:bg-[#FF6321]/30 selection:text-white">
      
      {/* Universal navigation across components */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)}
        openCart={() => setIsCartOpen(true)}
      />

      {/* Cart sidebar drawers */}
      {isCartOpen && (
        <CartOverlay
          cartItems={cart}
          onClose={() => setIsCartOpen(false)}
          onRemoveFromCart={handleRemoveFromCart}
          onClearCart={handleClearCart}
        />
      )}

      {/* Primary views routing */}
      <main className="flex-grow">
        
        {/* VIEW 1: Overview Dashboard */}
        {activeTab === 'overview' && (
          <div className="space-y-12 pb-16 animate-fadeIn">
            
            {/* Hero welcome slider */}
            <Hero
              onNavToRepair={() => setActiveTab('repair')}
              onNavToProducts={() => setActiveTab('products')}
            />

            {/* Quick overview grids */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              
              {/* Promotional Grid / Featured Sections */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Promo Card 1: Sales */}
                <div className="bg-[#111] border border-white/10 p-8 rounded-3xl space-y-4 hover:border-white/25 transition duration-200">
                  <div className="w-10 h-10 bg-amber-500/10 text-amber-400 rounded-xl flex items-center justify-center p-2.5">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-lg text-white uppercase tracking-tight">Best Rate Guaranteed 😜</h3>
                    <p className="text-xs text-white/60 mt-1 leading-normal">
                      We offer smartphone models with genuine invoice bill discounts. Compare prices with any shop in Lucknow!
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveTab('products')}
                    className="text-xs font-bold text-[#FF6321] flex items-center hover:underline uppercase tracking-wider"
                  >
                    <span>Browse Phones</span>
                    <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                  </button>
                </div>

                {/* Promo Card 2: Repairs */}
                <div className="bg-[#111] border border-white/10 p-8 rounded-3xl space-y-4 hover:border-white/25 transition duration-200">
                  <div className="w-10 h-10 bg-[#FF6321]/10 text-[#FF6321] rounded-xl flex items-center justify-center p-2.5">
                    <Wrench className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-lg text-white uppercase tracking-tight">Fast Screen Repair</h3>
                    <p className="text-xs text-white/60 mt-1 leading-normal">
                      Broken Display? We replace screens on iPhone, Realme, OnePlus & Redmi in under 45 minutes using professional tools.
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveTab('repair')}
                    className="text-xs font-bold text-[#FF6321] flex items-center hover:underline uppercase tracking-wider"
                  >
                    <span>Schedule Free Slot</span>
                    <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                  </button>
                </div>

                {/* Promo Card 3: Quality */}
                <div className="bg-[#111] border border-white/10 p-8 rounded-3xl space-y-4 hover:border-white/25 transition duration-200">
                  <div className="w-10 h-10 bg-emerald-500/10 text-emerald-400 rounded-xl flex items-center justify-center p-2.5">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-lg text-white uppercase tracking-tight">Polite & Quick</h3>
                    <p className="text-xs text-white/60 mt-1 leading-normal">
                      &ldquo;Best thing is owner behavior is elegant.&rdquo; Enjoy helpful explanations and custom accessory discounts.
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveTab('reviews')}
                    className="text-xs font-bold text-[#FF6321] flex items-center hover:underline uppercase tracking-wider"
                  >
                    <span>Read Verified Reviews</span>
                    <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                  </button>
                </div>

              </div>

              {/* Quick Best Sellers Carousel Snippet */}
              <div className="space-y-6">
                <div className="flex justify-between items-end">
                  <div>
                    <span className="text-[11px] text-[#FF6321] uppercase font-black tracking-[0.2em] block">STOCK HIGHLIGHTS</span>
                    <h3 className="text-3xl font-black text-white uppercase tracking-tighter italic">Trending in Lucknow</h3>
                  </div>
                  <button
                    onClick={() => setActiveTab('products')}
                    className="text-xs font-bold text-white/80 hover:text-[#FF6321] flex items-center py-1.5 uppercase tracking-wider"
                  >
                    <span>View Full Catalog</span>
                    <ChevronRight className="w-4 h-4 ml-0.5 text-[#FF6321]" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {PRODUCTS.filter(p => p.isPopular).slice(0, 4).map((product) => (
                    <div key={product.id} className="bg-[#111] border border-white/10 rounded-2xl p-5 space-y-4 flex flex-col justify-between hover:border-white/25 transition">
                      <div className="relative aspect-square rounded-xl overflow-hidden bg-[#1A1A1A] border border-white/5">
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          referrerPolicy="no-referrer"
                          className="object-cover w-full h-full"
                        />
                        <span className="absolute top-2 left-2 bg-[#FF6321] text-black font-black text-[9px] px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                          {product.brand}
                        </span>
                      </div>
                      
                      <div className="space-y-1">
                        <h4 className="font-extrabold text-base text-white italic truncate">{product.name}</h4>
                        <div className="flex items-center space-x-1.5">
                          <span className="text-lg font-black text-[#FF6321] font-mono">
                            {formatter.format(product.price)}
                          </span>
                          <span className="text-xs text-white/40 line-through">
                            {formatter.format(product.originalPrice)}
                          </span>
                        </div>
                        <p className="text-[10px] text-emerald-400 font-bold block">Lucknow Best Price 😜</p>
                      </div>

                      <button
                        onClick={() => handleAddToCart(product)}
                        className="w-full bg-white text-black hover:bg-[#FF6321] hover:text-black font-black text-xs py-3 rounded-xl uppercase tracking-widest transition"
                      >
                        Reserve for Pickup
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Citizen Testimonials snippets from owner's prompt */}
              <div className="bg-[#FF6321] text-black rounded-3xl p-8 sm:p-10 space-y-6">
                <div className="max-w-xl space-y-2">
                  <div className="flex text-black">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-5.5 h-5.5 fill-current" />
                    ))}
                  </div>
                  <h3 className="text-3xl font-black uppercase tracking-tighter leading-none italic">Lucknow citizens love our elegant behavior & rates.</h3>
                  <p className="text-sm text-black/85 font-medium leading-relaxed">
                    Why are we a 5.0 rated shop? Because we offer high quality screen replacements, genuine accessories, and extremely friendly interactions.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                  {GENERAL_REVIEWS.slice(0, 3).map((review) => (
                    <div key={review.id} className="bg-black/10 border border-black/10 p-5 rounded-2xl flex flex-col justify-between space-y-4">
                      <p className="text-xs text-black font-semibold leading-relaxed">
                        &ldquo;{review.text}&rdquo;
                      </p>
                      <div>
                        <strong className="text-xs text-black font-black block">{review.author}</strong>
                        <span className="text-[10px] text-black/60 font-black uppercase tracking-widest">{review.categoryTag}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* VIEW 2: Smartphones & Accessories listings */}
        {activeTab === 'products' && (
          <ProductList
            onAddToCart={handleAddToCart}
            savedProductsIds={savedProductsIds}
          />
        )}

        {/* VIEW 3: Booking Request Form */}
        {activeTab === 'repair' && (
          <RepairBooking
            onBookingSubmitted={handleBookingSubmitted}
            activeBookingId={activeTrackingId}
          />
        )}

        {/* VIEW 4: Repair Progress Tracker */}
        {activeTab === 'track' && (
          <BookingTracker
            initialBookingId={activeTrackingId}
            onClearActiveId={() => setActiveTrackingId('')}
          />
        )}

        {/* VIEW 5: Google Reviews Panel */}
        {activeTab === 'reviews' && (
          <ReviewsSection />
        )}

        {/* VIEW 6: About store / Hours / Maps Directions */}
        {activeTab === 'about' && (
          <AboutSection />
        )}

      </main>

      {/* Footer Area with address coordinates, copyright & phone */}
      <footer className="bg-[#0A0A0A] text-white py-12 px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-[#FF6321] text-black p-2.5 rounded-xl">
                <Wrench className="w-5 h-5 stroke-[2.5]" />
              </div>
              <span className="font-extrabold text-lg tracking-tighter text-white uppercase italic">Prajapati Mobile</span>
            </div>
            <p className="text-xs text-white/60 leading-normal max-w-xs uppercase tracking-wide">
              प्रजापति मोबाइल स्टोर लखनऊ (U.P). Providing top-grade screen resolutions, authentic phone parts, and unbeatable device sale parameters.
            </p>
            <div className="flex items-center space-x-1.5 text-amber-400">
              <Star className="w-4 h-4 fill-current text-amber-400" />
              <strong className="text-xs text-white uppercase">5.0 Star Rated (644 Google Reviews)</strong>
            </div>
          </div>

          <div className="space-y-3.5">
            <h4 className="font-black text-xs text-[#FF6321] uppercase tracking-widest">Store Hours</h4>
            <ul className="text-xs text-white/70 space-y-2 uppercase tracking-wider font-semibold">
              <li>Mon - Sat: <strong className="text-white font-black">{STORE_INFO.hours.weekday}</strong></li>
              <li>Sunday: <strong className="text-white font-black">{STORE_INFO.hours.sunday}</strong></li>
              <li className="text-[10px] text-green-400 uppercase font-black tracking-widest">✓ No Weekly Holidays</li>
            </ul>
          </div>

          <div className="space-y-3.5">
            <h4 className="font-black text-xs text-[#FF6321] uppercase tracking-widest">Address GPS</h4>
            <p className="text-xs text-white/70 leading-relaxed uppercase tracking-wider font-semibold">
              {STORE_INFO.address}
              <br />
              <span className="text-[10px] text-amber-300 font-black tracking-widest block mt-2">📍 NEAR JWALA DEVI MANDIR, BARIGAWA</span>
            </p>
          </div>

          <div className="space-y-3.5">
            <h4 className="font-black text-xs text-[#FF6321] uppercase tracking-widest">Contact & Social</h4>
            <div className="space-y-2">
              <a href={`tel:${STORE_INFO.phone.replace(/\s+/g, '')}`} className="text-[#FF6321] font-black text-lg block hover:underline tracking-tight">
                📞 {STORE_INFO.phone}
              </a>
              <span className="text-[10px] text-white/50 block font-bold leading-tight uppercase tracking-wider">
                Any device inquiry or repair advice? Give us a call or book online!
              </span>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center text-xs text-white/40 gap-4 uppercase tracking-widest font-semibold">
          <p className="text-center sm:text-left leading-normal">© 2026 Prajapati Mobile Store लखनऊ. Best rates guaranteed comparing any showroom in UP. 😜</p>
          <div className="flex space-x-4">
            <button onClick={() => setActiveTab('overview')} className="hover:text-[#FF6321] transition">Overview</button>
            <button onClick={() => setActiveTab('products')} className="hover:text-[#FF6321] transition">Products</button>
            <button onClick={() => setActiveTab('repair')} className="hover:text-[#FF6321] transition">Repair Booking</button>
            <button onClick={() => setActiveTab('about')} className="hover:text-[#FF6321] transition">Maps/Directions</button>
          </div>
        </div>
      </footer>

    </div>
  );
}
