import React, { useState } from 'react';
import { Menu, X, Phone, Star, Wrench, ShoppingBag } from 'lucide-react';
import { STORE_INFO } from '../data/storeData';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartCount: number;
  openCart: () => void;
}

export default function Navbar({ activeTab, setActiveTab, cartCount, openCart }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'overview', label: 'Overview' },
    { id: 'products', label: 'Smartphones & Accessories' },
    { id: 'repair', label: 'Book Repair' },
    { id: 'track', label: 'Track My Repair' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'about', label: 'About & Contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-[#111]/90 backdrop-blur-md border-b border-white/10">
      {/* Top Notification Bar */}
      <div className="bg-[#0A0A0A] text-white text-[11px] font-semibold py-2 px-4 flex justify-between items-center uppercase tracking-widest border-b border-white/5">
        <div className="flex items-center space-x-2">
          <span className="inline-block w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse" />
          <span>{STORE_INFO.hours.status} Today</span>
        </div>
        <div className="hidden sm:flex items-center space-x-4 text-white/60">
          <span>📍 Lucknow, near Jwala Devi Mandir</span>
          <span className="text-amber-400 flex items-center">
            <Star className="w-3.5 h-3.5 fill-current mr-1" />
            5.0 Store ({STORE_INFO.reviewsCount} Reviews)
          </span>
        </div>
        <div>
          <a href={`tel:${STORE_INFO.phone.replace(/\s+/g, '')}`} className="flex items-center text-[#FF6321] hover:text-white transition font-black">
            <Phone className="w-3.5 h-3.5 mr-1" />
            {STORE_INFO.phone}
          </a>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-18 items-center">
          {/* Logo Brand */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('overview')}>
            <div className="bg-[#FF6321] text-black p-2.5 rounded-xl transform hover:scale-105 transition duration-200">
              <Wrench className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <h1 className="font-black text-xl leading-none tracking-tighter text-white uppercase italic">
                PRAJAPATI <span className="text-[#FF6321]">MOBILE</span>
              </h1>
              <p className="text-[10px] text-white/50 font-black tracking-[0.2em] uppercase">
                प्रजापति मोबाइल स्टोर
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-1 items-center">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-tab-${item.id}`}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsOpen(false);
                }}
                className={`px-3 py-2 text-xs font-black uppercase tracking-wider rounded-lg transition duration-150 ${
                  activeTab === item.id
                    ? 'bg-[#FF6321] text-black'
                    : 'text-white/70 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Interactive Utility elements (Cart / Booking CTA) */}
          <div className="hidden lg:flex items-center space-x-4">
            <button
              onClick={openCart}
              id="btn-cart-toggle"
              className="relative p-2.5 hover:bg-white/10 rounded-full text-white transition"
              title="Cart / Saved Items"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-[10px] font-black leading-none text-black bg-[#FF6321] rounded-full transform translate-x-1/3 -translate-y-1/3 animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('repair')}
              id="btn-nav-book-repair"
              className="bg-[#FF6321] text-black font-black text-xs uppercase tracking-widest px-4.5 py-3 rounded-xl hover:bg-white hover:text-black transition transform active:scale-95 duration-100"
            >
              Book Repair
            </button>
          </div>

          {/* Mobile hamburger menu indicator */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={openCart}
              className="relative p-2 hover:bg-white/5 rounded-full text-white transition"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-[9px] font-black leading-none text-black bg-[#FF6321] rounded-full transform translate-x-1/3 -translate-y-1/3">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 hover:bg-white/5 rounded-lg text-white/80 focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="md:hidden border-t border-white/5 bg-[#111] shadow-lg animate-fadeIn">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsOpen(false);
                }}
                className={`block w-full text-left px-4 py-3 text-sm font-black uppercase tracking-wider rounded-lg transition-colors duration-150 ${
                  activeTab === item.id
                    ? 'bg-[#FF6321] text-black'
                    : 'text-white/80 hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-4 border-t border-white/5 px-4 space-y-3">
              <button
                onClick={() => {
                  setActiveTab('repair');
                  setIsOpen(false);
                }}
                className="w-full bg-[#FF6321] text-black font-black text-center py-3 text-xs uppercase tracking-widest rounded-xl hover:bg-white transition"
              >
                Book Repair Online
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
