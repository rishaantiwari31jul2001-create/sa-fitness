import React, { useState, useEffect } from 'react';
import { Search, MapPin, Sparkles, Check, Clock, Calendar, CheckCircle2, ChevronRight, Play, Wrench, ShieldCheck, RefreshCw } from 'lucide-react';
import { RepairBooking, RepairStatus } from '../types';

interface BookingTrackerProps {
  initialBookingId?: string;
  onClearActiveId?: () => void;
}

export default function BookingTracker({ initialBookingId = '', onClearActiveId }: BookingTrackerProps) {
  const [searchId, setSearchId] = useState(initialBookingId);
  const [foundBooking, setFoundBooking] = useState<RepairBooking | null>(null);
  const [localBookings, setLocalBookings] = useState<RepairBooking[]>([]);
  const [showNotification, setShowNotification] = useState(false);

  // Load bookings for quick lists suggestion
  useEffect(() => {
    const list = JSON.parse(localStorage.getItem('prajapati_repair_bookings') || '[]');
    setLocalBookings(list);
  }, [initialBookingId]);

  // Sync initial booking ID prop if set
  useEffect(() => {
    if (initialBookingId) {
      setSearchId(initialBookingId);
      handleTrack(initialBookingId);
    }
  }, [initialBookingId]);

  const handleTrack = (idToSearch: string) => {
    const bookings = JSON.parse(localStorage.getItem('prajapati_repair_bookings') || '[]');
    const match = bookings.find((b: RepairBooking) => b.bookingId.toLowerCase() === idToSearch.trim().toLowerCase());
    
    if (match) {
      setFoundBooking(match);
    } else {
      setFoundBooking(null);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchId) return;
    handleTrack(searchId);
  };

  // Simulation: advances status of the currently tracked booking
  const handleSimulateAdvance = () => {
    if (!foundBooking) return;

    const stages: RepairStatus[] = ['booked', 'diagnosing', 'repairing', 'testing', 'ready'];
    const currentIdx = stages.indexOf(foundBooking.status);
    const nextIdx = (currentIdx + 1) % stages.length;
    const nextStatus = stages[nextIdx];

    // Update state & localStorage
    const updatedBooking = { ...foundBooking, status: nextStatus };
    setFoundBooking(updatedBooking);

    const bookings = JSON.parse(localStorage.getItem('prajapati_repair_bookings') || '[]');
    const updatedList = bookings.map((b: RepairBooking) => 
      b.bookingId === foundBooking.bookingId ? updatedBooking : b
    );
    localStorage.setItem('prajapati_repair_bookings', JSON.stringify(updatedList));
    setLocalBookings(updatedList);

    // Show temporary glow notification
    setShowNotification(true);
    setTimeout(() => {
      setShowNotification(false);
    }, 2500);
  };

  // Define details for state stages
  const statusStages: { status: RepairStatus; label: string; desc: string; dateLabel: string }[] = [
    {
      status: 'booked',
      label: 'Ticket Created',
      desc: 'Appointment registered successfully online. Original store slot reserved.',
      dateLabel: 'Created'
    },
    {
      status: 'diagnosing',
      label: 'Diagnostics Testing',
      desc: 'Device handed over. Engineers checking logic boards, battery loops, and test parameters.',
      dateLabel: 'Diagnosed'
    },
    {
      status: 'repairing',
      label: 'Repair in Progress',
      desc: 'Fault identified. Dismantling device and replacing faulty parts with OEM spares.',
      dateLabel: 'Repaired'
    },
    {
      status: 'testing',
      label: 'Quality Check & QA',
      desc: 'Sensors, charging tolerances, touch sensitivity, and battery drainage undergoing diagnostic runs.',
      dateLabel: 'Approved'
    },
    {
      status: 'ready',
      label: 'Ready for Pickup',
      desc: 'Completed successfully! Show this confirmation ticket at checkout to reclaim your phone.',
      dateLabel: 'Ready'
    }
  ];

  const getStatusIndex = (currentStatus: RepairStatus) => {
    const list: RepairStatus[] = ['booked', 'diagnosing', 'repairing', 'testing', 'ready'];
    return list.indexOf(currentStatus);
  };

  const currentIdx = foundBooking ? getStatusIndex(foundBooking.status) : 0;

  return (
    <div className="bg-[#0A0A0A] py-12 px-4 sm:px-6 lg:px-8 min-h-[70vh]">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Tracker Page Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 animate-fadeIn">
          <div className="inline-flex items-center space-x-1.5 bg-white/5 border border-white/10 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full">
            <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#FF6321]" />
            <span>Real-time Ticket Tracking</span>
          </div>
          <h2 className="text-4xl font-black text-white tracking-tighter uppercase italic">
            Track Your Device Repair
          </h2>
          <p className="text-white/60 text-xs uppercase tracking-wider leading-relaxed font-semibold max-w-lg mx-auto">
            Specify your custom PM-RE code obtained during booking to check your smartphone repair diagnostics stage live.
          </p>
        </div>

        {/* Dynamic Search Tracker Form */}
        <div className="bg-[#111] border border-white/10 p-6 rounded-2xl shadow-xl space-y-5">
          <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-white/40 w-5 h-5 pointer-events-none" />
              <input
                type="text"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                placeholder="Enter Repair Ticket Code (e.g., PM-RE-1234)"
                className="w-full bg-black border border-white/10 rounded-xl pl-11 pr-4 py-3 placeholder-white/30 text-xs text-white uppercase font-bold tracking-wider font-mono focus:outline-none focus:border-[#FF6321] transition"
              />
            </div>
            <button
              type="submit"
              id="tracker-submit-btn"
              className="bg-[#FF6321] text-black font-black text-xs uppercase tracking-widest px-6 py-3.5 rounded-xl hover:bg-white transition"
            >
              Search Ticket
            </button>
          </form>

          {/* Quick List Suggestion */}
          {localBookings.length > 0 && (
            <div className="space-y-2">
              <span className="text-[10px] text-white/40 font-black uppercase tracking-widest block">
                Select your recently registered booking to track:
              </span>
              <div className="flex flex-wrap gap-2">
                {localBookings.map((b) => (
                  <button
                    key={b.bookingId}
                    type="button"
                    onClick={() => {
                      setSearchId(b.bookingId);
                      handleTrack(b.bookingId);
                    }}
                    className={`px-3 py-1.5 text-[10px] font-mono font-bold rounded-lg transition-colors border uppercase tracking-wider ${
                      searchId === b.bookingId
                        ? 'bg-[#FF6321] border-none text-black font-black'
                        : 'bg-black hover:bg-white/5 text-white/70 border-white/10'
                    }`}
                  >
                    🚀 {b.bookingId} ({b.deviceModel})
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Track results area */}
        {foundBooking ? (
          <div className="space-y-6 animate-scaleUp">
            
            {/* Status info bar */}
            <div className="bg-[#111] border border-white/10 p-6 rounded-2xl shadow-md space-y-4">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-white/5 pb-4 gap-3">
                <div>
                  <span className="text-[9px] font-mono font-black text-[#FF6321] tracking-widest block uppercase">
                    CURRENT REPAIR STATUS
                  </span>
                  <h3 className="text-xl font-black text-white uppercase tracking-tighter italic flex items-center space-x-1.5">
                    <span>{foundBooking.deviceBrand} {foundBooking.deviceModel}</span>
                    <ChevronRight className="w-4 h-4 text-white/45" />
                    <span className="text-[#FF6321] font-black">{foundBooking.repairType}</span>
                  </h3>
                </div>

                <div className="bg-black text-white font-mono text-xs px-4 py-2 rounded-xl border border-white/10">
                  Code: <strong className="text-[#FF6321]">{foundBooking.bookingId}</strong>
                </div>
              </div>

              {/* Progress Flow Visualization */}
              <div className="relative pt-6 pb-6">
                
                {/* Horizontal flow line for desktops */}
                <div className="hidden md:block absolute left-4 right-4 top-11.5 h-0.5 bg-white/10 -z-0" />
                
                {/* Progress fill bar */}
                <div 
                  className="hidden md:block absolute left-4 top-11.5 h-0.5 bg-[#FF6321] transition-all duration-300 -z-0"
                  style={{ width: `${(currentIdx / (statusStages.length - 1)) * 96}%` }}
                />

                <div className="grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-2 relative z-10">
                  {statusStages.map((stage, idx) => {
                    const isDone = idx <= currentIdx;
                    const isActive = idx === currentIdx;

                    return (
                      <div key={idx} className="flex md:flex-col items-start md:items-center text-left md:text-center space-x-4 md:space-x-0 group">
                        
                        {/* Circular indicators */}
                        <div 
                          className={`w-11 h-11 rounded-full border-2 flex items-center justify-center shrink-0 transition-transform ${
                            isActive 
                              ? 'bg-[#FF6321] text-black border-none ring-4 ring-[#FF6321]/20 scale-105' 
                              : isDone 
                              ? 'bg-black text-emerald-400 border-emerald-500' 
                              : 'bg-black text-white/40 border-white/10'
                          }`}
                        >
                          {isDone ? (
                            <Check className="w-5 h-5 stroke-[3px]" />
                          ) : (
                            <span className="font-bold text-xs font-mono">{idx + 1}</span>
                          )}
                        </div>

                        {/* Text descriptions */}
                        <div className="pt-2 md:pt-3 space-y-1">
                          <h4 className={`text-xs font-black uppercase tracking-wide leading-tight ${isActive ? 'text-[#FF6321]' : isDone ? 'text-white' : 'text-white/40'}`}>
                            {stage.label}
                          </h4>
                          <p className="text-[10px] text-white/50 leading-normal uppercase tracking-wider font-semibold max-w-[150px] md:mx-auto">
                            {stage.desc}
                          </p>
                        </div>

                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-black border border-white/5 p-4 rounded-xl flex flex-wrap justify-between items-center text-[10px] uppercase font-bold text-white/60 gap-3">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-white/40" />
                  <span>Scheduled date: <strong className="text-white font-black">{foundBooking.preferredDate}</strong></span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-white/40" />
                  <span>Proposed slot: <strong className="text-white font-black">{foundBooking.preferredTimeSlot}</strong></span>
                </div>
                <div className="flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Est Price: <strong className="text-[#FF6321] font-black">{foundBooking.estimatedCost}</strong></span>
                </div>
              </div>

            </div>

            {/* Simulated actions panel overlay */}
            <div className="bg-[#111] border border-[#FF6321]/20 p-5 rounded-2xl space-y-3.5 relative">
              {showNotification && (
                <div className="absolute top-2 right-2 bg-emerald-600 text-white text-[9px] uppercase font-mono font-bold px-3 py-1 rounded-full animate-bounce">
                  ✓ Simulated Stage Advanced!
                </div>
              )}
              <div className="flex items-center space-x-2 text-white">
                <Wrench className="w-5 h-5 text-[#FF6321] animate-spin" />
                <h4 className="font-black text-xs uppercase tracking-wider">Interactive Repair Simulator Control</h4>
              </div>
              <p className="text-[10px] text-white/60 uppercase font-semibold leading-relaxed">
                Want to see the progress tracker animate in real-time? Since this is a digital showcase, you can act as the technician and advance this repair through the pipeline stages manually! Click the button below to cycle through.
              </p>
              <div>
                <button
                  onClick={handleSimulateAdvance}
                  className="bg-[#FF6321] text-black hover:bg-white text-xs font-black uppercase tracking-widest px-4 py-2.5 rounded-xl flex items-center space-x-1.5 transition transform active:scale-95"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Advance Repair Stage (Diagnostics ➔ Repairing ➔ Testing...)</span>
                </button>
              </div>
            </div>

          </div>
        ) : (
          searchId && (
            <div className="bg-[#111] border border-white/10 p-6 rounded-2xl text-center max-w-sm mx-auto space-y-2 text-white animate-fadeIn">
              <h3 className="font-extrabold text-xs text-[#FF6321] uppercase tracking-widest">No Booking Ticket Found</h3>
              <p className="text-[10px] text-white/60 uppercase leading-relaxed font-semibold">
                We couldn&apos;t match &ldquo;{searchId}&rdquo; in our systems. Please check the spelling, make sure it looks like <strong>PM-RE-XXXX</strong>, or book a free repair session first.
              </p>
            </div>
          )
        )}

      </div>
    </div>
  );
}
