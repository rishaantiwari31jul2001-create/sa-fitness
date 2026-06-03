import React from 'react';
import { Star, ShieldAlert, Sparkles, Wrench, Smartphone, Award, Clock } from 'lucide-react';
import { STORE_INFO } from '../data/storeData';

interface HeroProps {
  onNavToRepair: () => void;
  onNavToProducts: () => void;
}

export default function Hero({ onNavToRepair, onNavToProducts }: HeroProps) {
  return (
    <div className="relative overflow-hidden bg-[#0A0A0A] border-b border-white/10 text-white py-16 px-4 sm:px-6 lg:px-8">
      {/* Abstract Background Design Ornaments */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#FF6321] rounded-full blur-3xl opacity-10 -mr-20 -mt-20 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-orange-600 rounded-full blur-3xl opacity-5 -ml-20 -mb-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-neutral-900 border border-white/15 px-3 py-1.5 rounded-full text-xs font-black uppercase tracking-widest text-amber-400">
              <Sparkles className="w-3.5 h-3.5 animate-spin text-amber-400" />
              <span>Lucknow&apos;s #1 Google Rated Mobile Hub</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-none italic">
              PREMIUM PHONES. <br />
              <span className="text-[#FF6321]">
                GUARANTEED REPAIRS.
              </span>
            </h1>

            <p className="text-sm sm:text-base text-white/70 max-w-xl font-medium leading-relaxed uppercase tracking-wider">
              At <strong className="text-white font-extrabold">Prajapati Mobile Store</strong>, we offer the best smartphone and accessory prices in Lucknow compared to any store, coupled with expert on-the-spot mobile diagnostics and repairs.
            </p>

            {/* Owner Note Accent Card */}
            <div className="bg-[#111] border border-white/10 p-5 rounded-2xl flex items-start space-x-4 max-w-lg transition hover:border-[#FF6321]/40">
              <span className="text-2xl mt-1 select-none">😜</span>
              <div>
                <span className="text-[10px] font-black tracking-widest text-[#FF6321] block uppercase">
                  From the Owner
                </span>
                <p className="text-sm font-bold text-amber-300 uppercase tracking-wide">
                  ⚡ &ldquo;Best rate & quality for smartphone sales & repairs! Come visit us near Jwala Devi Mandir, Kanpur Road.&rdquo;
                </p>
              </div>
            </div>

            {/* CTA Controls */}
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={onNavToRepair}
                id="hero-book-repair-cta"
                className="bg-[#FF6321] text-black font-black text-xs uppercase tracking-widest px-6 py-4 rounded-xl hover:bg-white hover:text-black transition transform active:scale-95 duration-100 flex items-center space-x-2 shrink-0"
              >
                <Wrench className="w-4.5 h-4.5 stroke-[2.5]" />
                <span>Book Mobile Repair</span>
              </button>
              
              <button
                onClick={onNavToProducts}
                id="hero-view-products-cta"
                className="bg-white text-black font-black text-xs uppercase tracking-widest px-6 py-4 rounded-xl hover:bg-[#FF6321] transition duration-150 flex items-center space-x-2 shrink-0"
              >
                <Smartphone className="w-4.5 h-4.5 stroke-[2.5]" />
                <span>Browse Phone Catalog</span>
              </button>
            </div>

            {/* Trust Badging Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-white/10">
              <div>
                <span className="text-3xl font-black text-[#FF6321] block italic">5.0 ★</span>
                <span className="text-[10px] text-white/50 font-black uppercase tracking-wider">644+ Happy Reviews</span>
              </div>
              <div>
                <span className="text-3xl font-black text-[#FF6321] block italic">45 MIN</span>
                <span className="text-[10px] text-white/50 font-black uppercase tracking-wider">Avg. Screen Fix Time</span>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="text-3xl font-black text-[#FF6321] block italic">GENUINE</span>
                <span className="text-[10px] text-white/50 font-black uppercase tracking-wider">100% Original Parts</span>
              </div>
            </div>
          </div>

          {/* Interactive Feature Visual Columns */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="w-full max-w-sm bg-[#111] border border-white/10 p-6 rounded-3xl shadow-2xl space-y-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-black text-xs tracking-wider text-white/60 uppercase">Live Store Card</span>
                <span className="bg-[#FF6321] text-black text-[9px] uppercase font-black tracking-widest px-3 py-1 rounded-full">
                  Verified
                </span>
              </div>

              <div className="space-y-4">
                <div className="flex items-start space-x-3.5">
                  <div className="p-2.5 bg-black rounded-xl text-amber-400 shrink-0 border border-white/5">
                    <Star className="w-5 h-5 fill-current" />
                  </div>
                  <div>
                    <h3 className="font-black text-sm text-white uppercase tracking-wider">5.0 Google Rating</h3>
                    <p className="text-xs text-white/60 leading-normal">Consistently rated Lucknow&apos;s best mobile repair store.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="p-2.5 bg-black rounded-xl text-[#FF6321] shrink-0 border border-white/5">
                    <ShieldAlert className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-black text-sm text-white uppercase tracking-wider">Best rates in Lucknow</h3>
                    <p className="text-xs text-white/60 leading-normal">Guaranteed original parts comparison rate. Honest pricing with no hidden charges.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="p-2.5 bg-black rounded-xl text-emerald-400 shrink-0 border border-white/5">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-black text-sm text-white uppercase tracking-wider">Open late till 10:30 PM</h3>
                    <p className="text-xs text-white/60 leading-normal">Most mobile stores close early. We are here to fix emergency late-night damage.</p>
                  </div>
                </div>
              </div>

              {/* Wednesday Special Alert Banner */}
              <div className="bg-[#FF6321]/10 border border-[#FF6321]/30 p-4.5 rounded-2xl">
                <div className="flex items-center space-x-2 text-[#FF6321] mb-1">
                  <Award className="w-4 h-4 animate-bounce" />
                  <span className="text-xs font-black uppercase tracking-widest">Store Promotion offer</span>
                </div>
                <p className="text-xs text-white/80 uppercase font-semibold tracking-wider leading-relaxed">
                  Show this online page at checkout to get a <strong className="text-amber-300 font-extrabold">FREE tempered glass</strong> with any screen replacement booking!
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
