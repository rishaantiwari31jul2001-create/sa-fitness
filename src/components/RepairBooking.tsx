import React, { useState } from 'react';
import { Calendar, Wrench, Shield, CheckCircle2, ListFilter, User, Smartphone, Sparkles, Clock, HelpCircle } from 'lucide-react';
import { REPAIR_SERVICES, STORE_INFO } from '../data/storeData';
import { RepairBooking as BookingType, RepairStatus } from '../types';

interface RepairBookingProps {
  onBookingSubmitted: (booking: BookingType) => void;
  activeBookingId: string;
}

export default function RepairBooking({ onBookingSubmitted, activeBookingId }: RepairBookingProps) {
  // Booking Form State
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deviceBrand, setDeviceBrand] = useState('Apple');
  const [deviceModel, setDeviceModel] = useState('');
  const [repairServiceId, setRepairServiceId] = useState(REPAIR_SERVICES[0].id);
  const [description, setDescription] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTimeSlot, setPreferredTimeSlot] = useState('11:30 AM - 01:00 PM');
  
  // Confirmed State
  const [recentBooking, setRecentBooking] = useState<BookingType | null>(null);

  const selectedService = REPAIR_SERVICES.find(s => s.id === repairServiceId) || REPAIR_SERVICES[0];

  // Helper date boundary
  const todayString = new Date().toISOString().split('T')[0];
  const maxDate = new Date();
  maxDate.setDate(maxDate.getDate() + 14);
  const maxDateString = maxDate.toISOString().split('T')[0];

  const timeSlots = [
    '10:00 AM - 11:30 AM',
    '11:30 AM - 01:00 PM',
    '01:00 PM - 02:30 PM',
    '02:30 PM - 04:00 PM',
    '04:00 PM - 05:30 PM',
    '05:30 PM - 07:00 PM',
    '07:00 PM - 08:30 PM',
    '08:30 PM - 10:00 PM'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!customerName.trim() || !customerPhone.trim() || !deviceModel.trim() || !preferredDate) {
      alert('Please fill out all required fields.');
      return;
    }

    // Generate Unique Code ID
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const bookingId = `PM-RE-${randomNum}`;

    const estimateValueStr = `₹${selectedService.basePrice} - ₹${selectedService.basePrice + 999}`;

    const newBooking: BookingType = {
      bookingId,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      deviceBrand,
      deviceModel: deviceModel.trim(),
      repairType: selectedService.name,
      description: description.trim() || "No custom description given.",
      preferredDate,
      preferredTimeSlot,
      status: 'booked',
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
      }),
      estimatedCost: estimateValueStr
    };

    // Save in Local Storage
    const existingBookings = JSON.parse(localStorage.getItem('prajapati_repair_bookings') || '[]');
    existingBookings.push(newBooking);
    localStorage.setItem('prajapati_repair_bookings', JSON.stringify(existingBookings));

    setRecentBooking(newBooking);
    onBookingSubmitted(newBooking);

    // Reset fields
    setCustomerName('');
    setCustomerPhone('');
    setDeviceModel('');
    setDescription('');
    setPreferredDate('');
  };

  const formatter = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  });

  return (
    <div className="bg-[#0A0A0A] py-12 px-4 sm:px-6 lg:px-8 animate-fadeIn">
      <div className="max-w-7xl mx-auto">
        
        {/* Banner Headers */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center space-x-1 bg-white/5 border border-white/10 text-[#FF6321] px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
            <Wrench className="w-3.5 h-3.5" />
            <span>On-the-spot mobile repair service</span>
          </div>
          <h2 className="text-4xl font-black text-white tracking-tighter uppercase italic">
            Schedule a Repair Booking
          </h2>
          <p className="text-white/60 text-xs uppercase tracking-wider leading-relaxed font-semibold">
            Skip the queue. Book an offline diagnosis or replacement at our Kanpur Road showroom. Get accurate price estimates and fast turnaround times.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Column A: Information / Catalog list */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-[#111] text-white rounded-2xl p-6 border border-white/10 shadow-xl space-y-6">
              <h3 className="font-black text-sm border-b border-white/5 pb-3 uppercase tracking-widest text-[#FF6321] italic">
                Expert Repairs Catalog
              </h3>
              
              <div className="space-y-4">
                {REPAIR_SERVICES.map(service => (
                  <div key={service.id} className="flex justify-between items-start space-x-2 text-xs">
                    <div>
                      <h4 className="font-extrabold text-white uppercase tracking-wide">{service.name}</h4>
                      <p className="text-white/50 mt-0.5 text-[10px] leading-tight font-medium uppercase tracking-wider">{service.description}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-[#FF6321] font-black font-mono">From {formatter.format(service.basePrice)}</span>
                      <p className="text-white/40 text-[9px] mt-0.5 uppercase font-semibold tracking-wider">{service.duration}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-black border border-white/5 p-4 rounded-xl flex items-start space-x-3 text-xs text-white/50 font-semibold leading-relaxed uppercase tracking-wider">
                <Shield className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <p>
                  We offer a <strong className="text-white font-black">90-Day Guarantee</strong> on all replaced screens & premium spare batteries.
                </p>
              </div>
            </div>

            {/* Preparation diagnostics guidance card */}
            <div className="bg-[#111] border border-white/10 rounded-2xl p-6 space-y-4">
              <h4 className="font-black text-xs text-white uppercase tracking-wider flex items-center space-x-1.5">
                <HelpCircle className="w-4.5 h-4.5 text-white/50" />
                <span>How to prepare your device?</span>
              </h4>
              <ul className="text-[10px] text-white/70 space-y-2.5 uppercase tracking-wide font-semibold">
                <li className="flex items-start space-x-2">
                  <span className="bg-[#FF6321] text-black font-black px-1.5 py-0.5 rounded text-[9px] mt-0.5 shrink-0">1</span>
                  <span><strong>Secure Backup:</strong> Please backup data if possible to ensure absolute software protection.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="bg-[#FF6321] text-black font-black px-1.5 py-0.5 rounded text-[9px] mt-0.5 shrink-0">2</span>
                  <span><strong>Remove locks/IDs:</strong> Disable &ldquo;Find My&rdquo; or bring your screen unlock code pattern so we can diagnose post-repair.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="bg-[#FF6321] text-black font-black px-1.5 py-0.5 rounded text-[9px] mt-0.5 shrink-0">3</span>
                  <span><strong>Power level:</strong> Charge the battery to at least 20% to help complete on-the-spot power tests immediately.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Column B: Booking Form / Success Ticket */}
          <div className="lg:col-span-8">
            {recentBooking ? (
              <div className="bg-[#111] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6 text-white animate-fadeIn">
                <div className="text-center space-y-2 max-w-md mx-auto">
                  <div className="inline-flex bg-[#FF6321] p-3 rounded-full text-black">
                    <CheckCircle2 className="w-8 h-8 stroke-[2.5]" />
                  </div>
                  <h3 className="text-2xl font-black text-white uppercase tracking-tighter italic">Booking Submitted Successfully!</h3>
                  <p className="text-xs text-white/60 font-semibold uppercase tracking-wider">
                    Your appointment has been registered at Prajapati Mobile Store Lucknow. Keep this ticket details saved.
                  </p>
                </div>

                {/* Booking receipt details printable mockup */}
                <div className="bg-[#0A0A0A] border border-white/10 rounded-xl overflow-hidden shadow-xs divide-y divide-white/5 max-w-xl mx-auto">
                  
                  {/* Receipt header brand */}
                  <div className="bg-[#FF6321] text-black p-4.5 flex justify-between items-center flex-wrap gap-2 text-xs font-black">
                    <div>
                      <span className="font-black tracking-widest text-[9px] block uppercase opacity-75">REPAIR TICKET</span>
                      <h4 className="font-black text-base">{recentBooking.bookingId}</h4>
                    </div>
                    <div className="text-right">
                      <span className="block text-[9px] uppercase tracking-wider opacity-75">SUBMITTED ON</span>
                      <span className="font-extrabold">{recentBooking.createdAt}</span>
                    </div>
                  </div>

                  {/* Receipt body grids */}
                  <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
                    <div>
                      <span className="text-white/40 uppercase tracking-widest text-[9px] block">CUSTOMER NAME</span>
                      <strong className="text-white uppercase font-black text-sm">{recentBooking.customerName}</strong>
                    </div>
                    <div>
                      <span className="text-white/40 uppercase tracking-widest text-[9px] block">PHONE NUMBER</span>
                      <strong className="text-white uppercase font-black text-sm">{recentBooking.customerPhone}</strong>
                    </div>
                    <div>
                      <span className="text-white/40 uppercase tracking-widest text-[9px] block">DEVICE DETAILS</span>
                      <strong className="text-white uppercase font-black text-sm">{recentBooking.deviceBrand} {recentBooking.deviceModel}</strong>
                    </div>
                    <div>
                      <span className="text-white/40 uppercase tracking-widest text-[9px] block">REPAIR REQUESTED</span>
                      <strong className="text-[#FF6321] uppercase font-black text-sm">{recentBooking.repairType}</strong>
                    </div>
                    <div>
                      <span className="text-white/40 uppercase tracking-widest text-[9px] block">APPOINTMENT SLOT</span>
                      <strong className="text-white uppercase font-black text-sm">{recentBooking.preferredDate} ({recentBooking.preferredTimeSlot})</strong>
                    </div>
                    <div>
                      <span className="text-white/40 uppercase tracking-widest text-[9px] block">ESTIMATED PRICE RANGE</span>
                      <strong className="text-emerald-400 uppercase font-black text-sm">{recentBooking.estimatedCost} (Best price😜)</strong>
                    </div>
                  </div>

                  {/* Note block */}
                  <div className="p-4 bg-black text-[10px] text-white/55 uppercase font-medium tracking-wider leading-relaxed">
                    📍 Please bring your device directly to <strong className="text-white font-extrabold">Kanpur Rd, near Jwala Devi Mandir</strong>. Real-time diagnosis will begin on arrival. Show this digital ticket for verification.
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 justify-center">
                  <button
                    onClick={() => setRecentBooking(null)}
                    className="border border-white/10 bg-white hover:bg-[#FF6321] text-black font-black uppercase text-xs px-5 py-3 rounded-xl transition"
                  >
                    Submit Another Booking
                  </button>
                  <a
                    href={`tel:${STORE_INFO.phone.replace(/\s+/g, '')}`}
                    className="bg-black border border-white/10 text-[#FF6321] font-black uppercase text-xs px-5 py-3 rounded-xl hover:bg-white hover:text-black transition flex items-center space-x-1.5"
                  >
                    <span>Call Store Support</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-[#111] border border-white/10 p-6 sm:p-8 rounded-2xl space-y-6">
                
                {/* Visual badge info */}
                <div className="flex items-center space-x-2 text-xs font-black uppercase tracking-wider text-white/80 bg-black border border-white/5 px-4 py-3 rounded-xl">
                  <Sparkles className="w-4.5 h-4.5 text-amber-400 animate-spin" />
                  <span>No upfront payment required! Pay after verification in person at Kanpur Road store!</span>
                </div>

                {/* Grid Inputs row 1 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-white/60 block uppercase tracking-widest">
                      Customer Full Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-white/40 w-4 h-4" />
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g. Gaurav Yadav"
                        className="w-full bg-black border border-white/10 rounded-xl pl-11 pr-4 py-3.5 text-xs text-white uppercase font-bold tracking-wider focus:outline-none focus:border-[#FF6321] transition"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-white/60 block uppercase tracking-widest">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Clock className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-white/40 w-4 h-4" />
                      <input
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="e.g. 093358 62780"
                        className="w-full bg-black border border-white/10 rounded-xl pl-11 pr-4 py-3.5 text-xs text-white uppercase font-bold tracking-wider focus:outline-none focus:border-[#FF6321] transition"
                      />
                    </div>
                  </div>
                </div>

                {/* Grid Inputs row 2 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-white/60 block uppercase tracking-widest">
                      Device Brand *
                    </label>
                    <div className="relative w-full">
                      <select
                        value={deviceBrand}
                        onChange={(e) => setDeviceBrand(e.target.value)}
                        className="w-full bg-black border border-white/10 rounded-xl px-4 py-3.5 text-xs text-white uppercase font-bold tracking-wider focus:outline-none focus:border-[#FF6321] transition cursor-pointer"
                      >
                        <option value="Apple" className="bg-[#111] text-white">Apple iPhone</option>
                        <option value="Samsung" className="bg-[#111] text-white">Samsung</option>
                        <option value="OnePlus" className="bg-[#111] text-white">OnePlus</option>
                        <option value="Xiaomi" className="bg-[#111] text-white">Xiaomi / Redmi</option>
                        <option value="Realme" className="bg-[#111] text-white">Realme</option>
                        <option value="Vivo" className="bg-[#111] text-white">Vivo</option>
                        <option value="Oppo" className="bg-[#111] text-white">Oppo</option>
                        <option value="Motorola" className="bg-[#111] text-white">Motorola</option>
                        <option value="Poco" className="bg-[#111] text-white">Poco</option>
                        <option value="Other" className="bg-[#111] text-white">Other Brand</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-white/60 block uppercase tracking-widest">
                      Exact Model Name/Number *
                    </label>
                    <div className="relative">
                      <Smartphone className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-white/40 w-4.5 h-4.5" />
                      <input
                        type="text"
                        required
                        value={deviceModel}
                        onChange={(e) => setDeviceModel(e.target.value)}
                        placeholder="e.g. Note 13 Pro+, iPhone 14 Pro Max"
                        className="w-full bg-black border border-white/10 rounded-xl pl-11 pr-4 py-3.5 text-xs text-white uppercase font-bold tracking-wider focus:outline-none focus:border-[#FF6321] transition"
                      />
                    </div>
                  </div>
                </div>

                {/* Grid Inputs row 3 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-white/60 block uppercase tracking-widest">
                      Repair Type Required *
                    </label>
                    <select
                      value={repairServiceId}
                      onChange={(e) => setRepairServiceId(e.target.value)}
                      className="w-full bg-black border border-white/10 rounded-xl px-4 py-3.5 text-xs text-white uppercase font-bold tracking-widest focus:outline-none focus:border-[#FF6321] transition cursor-pointer"
                    >
                      {REPAIR_SERVICES.map(s => (
                        <option key={s.id} value={s.id} className="bg-[#111] text-white">{s.name.toUpperCase()} (Est: from ₹{s.basePrice})</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-white/60 block uppercase tracking-widest">
                      Preferred Booking Date *
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        required
                        min={todayString}
                        max={maxDateString}
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full bg-black border border-white/10 rounded-xl px-4 py-3.5 text-xs text-white uppercase font-bold tracking-wider focus:outline-none focus:border-[#FF6321] transition cursor-pointer"
                      />
                    </div>
                  </div>
                </div>

                {/* Time slot picker */}
                <div className="space-y-2.5">
                  <label className="text-[10px] font-black text-white/60 block uppercase tracking-widest">
                    Preferred Time Slot *
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setPreferredTimeSlot(slot)}
                        className={`px-3 py-2.5 text-[9px] font-black rounded-xl text-center transition border uppercase tracking-widest ${
                          preferredTimeSlot === slot
                            ? 'bg-[#FF6321] text-black border-none scale-[1.01]'
                            : 'bg-black hover:bg-white/5 text-white/70 border-white/10'
                        }`}
                      >
                        {slot.split(' - ')[0]}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Description details */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-[#FF6321] block uppercase tracking-widest">
                    Additional Problem Details / History (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="e.g., Cracked front screen glass, touch sensitivity holds some dead points in the layout corner. No physical bend."
                    className="w-full bg-black border border-white/10 rounded-xl px-4 py-3.5 text-xs text-white uppercase font-bold tracking-wider focus:outline-none focus:border-[#FF6321] leading-relaxed transition"
                  />
                </div>

                {/* Estimated Box summary live calculations */}
                <div className="bg-black border border-white/5 rounded-2xl p-5 flex justify-between items-center flex-wrap gap-4">
                  <div className="space-y-0.5">
                    <span className="text-[9px] tracking-widest uppercase font-black text-[#FF6321] block">Est Base cost calculation</span>
                    <strong className="text-2xl text-white font-black italic font-mono">{formatter.format(selectedService.basePrice)}</strong>
                    <span className="text-[9px] text-white/45 uppercase font-semibold tracking-wider block">Includes general diagnostic, original spares and {selectedService.duration} fix</span>
                  </div>

                  <button
                    type="submit"
                    id="booking-form-submit-btn"
                    className="bg-[#FF6321] text-black font-black text-xs uppercase tracking-widest px-6 py-4 rounded-xl hover:bg-white transition transform active:scale-95 duration-100"
                  >
                    Confirm Free Booking
                  </button>
                </div>

              </form>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
