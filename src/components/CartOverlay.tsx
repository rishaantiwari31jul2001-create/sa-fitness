import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, MapPin, ClipboardCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import { Product } from '../types';
import { STORE_INFO } from '../data/storeData';

interface CartOverlayProps {
  cartItems: { product: Product; quantity: number }[];
  onClose: () => void;
  onRemoveFromCart: (productId: string) => void;
  onClearCart: () => void;
}

export default function CartOverlay({ cartItems, onClose, onRemoveFromCart, onClearCart }: CartOverlayProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [reservationConfirmed, setReservationConfirmed] = useState(false);
  const [bookingId, setBookingId] = useState('');

  const subtotal = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!customerName.trim() || !customerPhone.trim()) {
      alert('Please fill out custom name and contact phone number.');
      return;
    }

    // Generate standard order sequence
    const randNum = Math.floor(1000 + Math.random() * 9000);
    const orderId = `PM-RE-ST-${randNum}`;
    setBookingId(orderId);
    setReservationConfirmed(true);
  };

  const formatter = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  });

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 flex justify-end">
      {/* Sliding Drawer Container */}
      <div className="bg-white max-w-md w-full h-full flex flex-col justify-between shadow-2xl animate-slideLeft">
        
        {/* Drawer Header */}
        <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-neutral-950 text-white">
          <div className="flex items-center space-x-2">
            <ShoppingBag className="w-5 h-5 text-red-500" />
            <h3 className="font-extrabold text-sm uppercase tracking-wider">Reserved Items for Pickup</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-neutral-800 transition text-gray-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Content Body */}
        {reservationConfirmed ? (
          <div className="p-6 flex-1 flex flex-col justify-center text-center space-y-6 animate-fadeIn">
            <div className="inline-flex bg-emerald-100 text-emerald-800 p-4 rounded-full mx-auto">
              <CheckCircle2 className="w-10 h-10 text-emerald-600" />
            </div>
            
            <div className="space-y-2">
              <h4 className="text-xl font-black text-neutral-900">Store Reservation Registered!</h4>
              <p className="text-xs text-gray-500 leading-normal max-w-xs mx-auto">
                Devices successfully placed on hold under reservation ID:
              </p>
              <span className="inline-block bg-neutral-900 border border-neutral-800 text-amber-400 font-mono text-sm px-4 py-2 rounded-xl font-bold">
                {bookingId}
              </span>
            </div>

            <div className="bg-neutral-50 p-4 rounded-xl text-left text-xs text-gray-600 space-y-2 max-w-sm mx-auto border border-gray-150">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-red-600 shrink-0" />
                <span>
                  <strong>Pickup Counter:</strong> Prajapati Mobile Store, {STORE_INFO.address}
                </span>
              </div>
              <div className="flex items-start space-x-2">
                <ClipboardCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  <strong>Hold Duration:</strong> We hold these items safely at Lucknow showroom for 48 hours. No advance deposits needed. Pay only after actual checking!
                </span>
              </div>
            </div>

            <button
              onClick={() => {
                onClearCart();
                onClose();
              }}
              className="w-full bg-red-600 text-white font-bold text-xs py-3 rounded-xl hover:bg-red-700 transition"
            >
              Back to Store Catalog
            </button>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cartItems.length > 0 ? (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-semibold text-gray-400">ITEM DETAIL</span>
                  <button
                    onClick={onClearCart}
                    className="text-[10px] text-red-600 font-bold uppercase tracking-wider hover:underline"
                  >
                    Clear All
                  </button>
                </div>

                <div className="divide-y divide-gray-100">
                  {cartItems.map((item, idx) => (
                    <div key={idx} className="py-3.5 flex items-start space-x-3 text-xs">
                      <img
                        src={item.product.imageUrl}
                        alt={item.product.name}
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 object-cover rounded-lg border border-gray-100 shrink-0"
                      />
                      <div className="flex-1 space-y-1">
                        <h4 className="font-bold text-neutral-900">{item.product.name}</h4>
                        <p className="text-gray-400 text-[10px]">Brand: {item.product.brand} • Qty: {item.quantity}</p>
                        <strong className="text-neutral-900 block font-mono">{formatter.format(item.product.price)}</strong>
                      </div>
                      <button
                        onClick={() => onRemoveFromCart(item.product.id)}
                        className="p-1 hover:bg-red-50 text-gray-400 hover:text-red-600 rounded transition"
                      >
                        <Trash2 className="w-4.5 h-4.5" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Reservation checkout detail form */}
                <form onSubmit={handleCheckoutSubmit} className="pt-4 border-t border-gray-150 space-y-4">
                  <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">
                    REGISTER PICKUP COOPERATIVE
                  </span>
                  
                  <div className="space-y-1">
                    <label className="text-[10px] font-semibold text-neutral-700 block uppercase">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Ram Pal"
                      className="w-full bg-neutral-50 border border-gray-200 rounded-xl px-3 py-2.5 text-xs text-neutral-800 focus:outline-none focus:border-red-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-semibold text-neutral-700 block uppercase">
                      Contact Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="e.g. 093358 62780"
                      className="w-full bg-neutral-50 border border-gray-200 rounded-xl px-3 py-2.5 text-xs text-neutral-800 focus:outline-none focus:border-red-500"
                    />
                  </div>

                  <div className="bg-red-50/50 p-3.5 rounded-xl text-[11px] text-red-800 leading-normal flex items-start space-x-2">
                    <Sparkles className="w-4.5 h-4.5 text-amber-500 shrink-0 mt-0.5" />
                    <p>
                      Products reserved are held for up to <strong className="font-extrabold">48 hours</strong>. Payment is done physically at counter via cash, UPI, or cards on verification!
                    </p>
                  </div>

                  {/* Subtotal Calculations */}
                  <div className="bg-neutral-50 p-4 rounded-xl border border-gray-150 space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-gray-500">Hold Item Count:</span>
                      <strong className="text-neutral-900">{cartItems.length} units</strong>
                    </div>
                    <div className="flex justify-between items-center border-t border-gray-150 pt-2 text-sm">
                      <span className="font-bold text-neutral-900">Reserve Total:</span>
                      <strong className="text-red-600 font-extrabold font-mono text-base">{formatter.format(subtotal)}</strong>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-neutral-900 text-white font-bold text-xs py-3 rounded-xl hover:bg-neutral-800 transition"
                  >
                    Confirm Dynamic Hold Reservation (Free)
                  </button>
                </form>
              </div>
            ) : (
              <div className="text-center py-20 space-y-4">
                <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto" />
                <h4 className="font-bold text-sm text-neutral-800">No Reserved Items</h4>
                <p className="text-xs text-gray-400 max-w-xs mx-auto">
                  Your cart is empty. Click &ldquo;Reserve&rdquo; on any smartphone or original charger to place them on offline hold.
                </p>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
