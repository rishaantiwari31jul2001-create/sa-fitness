import React, { useState } from 'react';
import { MapPin, Phone, Clock, Compass, Star, ExternalLink, Info, Map, ChevronRight, Check } from 'lucide-react';
import { STORE_INFO, POPULAR_TIMES_WEDNESDAY } from '../data/storeData';

export default function AboutSection() {
  const [selectedTransit, setSelectedTransit] = useState<'junction' | 'airport'>('junction');

  const transitDetails = {
    junction: {
      route: "From Charbagh Railway Station (~7.5 km)",
      steps: [
        "Head south-west on Kanpur Road (NH25) past Alambagh crossing.",
        "Continue straight past LDA Colony turning.",
        "U-turn near the Jwala Devi Mandir flyover connector.",
        "Take the Service road. Store is on the left next to Jwala Devi Mandir complex."
      ],
      duration: "15-20 mins driving"
    },
    airport: {
      route: "From Chaudhary Charan Singh (Amausi) Airport (~3.2 km)",
      steps: [
        "Exit airport and take Lucknow airport road heading North-East on Kanpur Rd.",
        "Cross Amausi Metro Station and lda residential sectors.",
        "Cross under the main Jwala Devi Mandir connector flyover.",
        "Align with the service lane; the store is just on your left in Barigawa area."
      ],
      duration: "8-10 mins driving"
    }
  };

  return (
    <div className="bg-neutral-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Section Title */}
        <div className="border-b border-gray-200 pb-5">
          <h2 id="about-store-title" className="text-3xl font-black text-neutral-900 tracking-tight">
            About Prajapati Mobile Store
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Learn more about Lucknow&apos;s verified premier client-friendly smartphone and accessory center.
          </p>
        </div>

        {/* Info Grid Boxes */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Card left: Store specs & contact */}
          <div className="lg:col-span-4 bg-white border border-gray-150 rounded-3xl p-6.5 flex flex-col justify-between space-y-6">
            
            <div className="space-y-4">
              <h3 className="font-bold text-lg text-neutral-950 flex items-center gap-1.5 border-b border-gray-100 pb-3">
                <Info className="w-5.5 h-5.5 text-red-600" />
                <span>Contact Details</span>
              </h3>

              <div className="space-y-4 text-xs">
                {/* Physical Address */}
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-gray-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-neutral-850 uppercase text-[10px] tracking-wider block">ADDRESS LOCATION</span>
                    <p className="text-neutral-700 leading-normal font-medium">{STORE_INFO.address}</p>
                    <span className="text-[10px] font-semibold text-gray-400 mt-1 block">Google Maps: {STORE_INFO.mapCoordinate}</span>
                  </div>
                </div>

                {/* Telephone */}
                <div className="flex items-start space-x-3">
                  <Phone className="w-5 h-5 text-gray-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-neutral-850 uppercase text-[10px] tracking-wider block">TELEPHONE SUPPORT</span>
                    <a href={`tel:${STORE_INFO.phone.replace(/\s+/g, '')}`} className="text-red-600 hover:underline text-sm font-extrabold block mt-0.5">
                      {STORE_INFO.phone}
                    </a>
                    <span className="text-[10px] text-gray-400 font-semibold block">Click to Dial immediately from phone</span>
                  </div>
                </div>

                {/* Open Hours */}
                <div className="flex items-start space-x-3">
                  <Clock className="w-5 h-5 text-gray-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-neutral-850 uppercase text-[10px] tracking-wider block">STORE HOLIDAY TIMINGS</span>
                    <strong className="text-neutral-800 text-xs block mt-0.5">{STORE_INFO.hours.weekday}</strong>
                    <span className="text-[10px] text-green-600 font-semibold uppercase">{STORE_INFO.hours.status}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA action buttons */}
            <div className="pt-4 border-t border-gray-100 grid grid-cols-2 gap-2 text-center">
              <a
                href="https://digitalintouch.co.in"
                target="_blank"
                rel="noreferrer"
                className="bg-neutral-900 text-white font-bold text-xs py-2.5 rounded-xl hover:bg-neutral-800 transition flex items-center justify-center space-x-1"
              >
                <span>Visit DigitalInTouch</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href={`tel:${STORE_INFO.phone.replace(/\s+/g, '')}`}
                className="bg-red-600 text-white font-bold text-xs py-2.5 rounded-xl hover:bg-red-700 transition"
              >
                Call Support
              </a>
            </div>

          </div>

          {/* Card Middle: Dynamic Popular Times (Wednesday) */}
          <div className="lg:col-span-5 bg-white border border-gray-150 rounded-3xl p-6.2 flex flex-col justify-between space-y-6">
            
            <div className="space-y-3.5">
              <h3 className="font-black text-lg text-neutral-950 flex items-center gap-1.5 pb-2 border-b border-gray-100">
                <Compass className="w-5.2 h-5.2 text-red-600" />
                <span>Popular Store Times (Wednesdays)</span>
              </h3>
              <p className="text-xs text-gray-500 leading-normal">
                Based on Google Maps crowdsourcing stats representation, traffic in the store spikes between late afternoons to late evenings (6 PM - 9 PM) as people drop off screens after work.
              </p>

              {/* Graphical Wednesday popular times chart */}
              <div className="pt-4 space-y-4">
                <div className="flex items-end justify-between h-32 pt-2 border-b border-gray-100 px-2 lg:px-4">
                  {POPULAR_TIMES_WEDNESDAY.map((item, idx) => (
                    <div key={idx} className="flex flex-col items-center group w-full space-y-1">
                      <div className="relative w-full flex justify-center">
                        {/* Hover values tooltip */}
                        <span className="absolute -top-7 scale-0 group-hover:scale-100 transition-all bg-neutral-950 text-white text-[9px] px-1.5 py-0.5 rounded-md font-bold text-center z-10">
                          {item.value}% Busy
                        </span>
                        
                        {/* Vertical representation bar */}
                        <div 
                          className={`w-3.5 sm:w-5.5 rounded-t-sm transition-all duration-300 ${
                            item.value >= 80 
                              ? 'bg-red-600 group-hover:bg-red-700' 
                              : item.value >= 50 
                              ? 'bg-red-400 group-hover:bg-red-500' 
                              : 'bg-gray-200 group-hover:bg-gray-300'
                          }`}
                          style={{ height: `${item.value}%`, minHeight: '6px' }}
                        />
                      </div>
                      
                      <span className="text-[9px] text-gray-500 font-mono tracking-tighter">
                        {item.hour.split(' ')[0]}
                      </span>
                    </div>
                  ))}
                </div>
                
                <div className="flex justify-between items-center text-[10px] text-gray-400 px-1 font-semibold uppercase">
                  <span>Open 10:00 AM</span>
                  <span className="flex items-center space-x-1">
                    <span className="w-2.5 h-2.5 bg-red-600 rounded-sm inline-block" />
                    <span>Peak Crowdmix Hours</span>
                  </span>
                  <span>Close 10:30 PM</span>
                </div>
              </div>
            </div>

          </div>

          {/* Card Right: Driving directions & Maps coordinates visualizer */}
          <div className="lg:col-span-3 bg-white border border-gray-150 rounded-3xl p-6 flex flex-col justify-between space-y-5">
            
            <div className="space-y-4">
              <h3 className="font-black text-lg text-neutral-950 flex items-center gap-1.5 pb-2 border-b border-gray-100">
                <Map className="w-5 h-5 text-red-600" />
                <span>Directions Guide</span>
              </h3>

              {/* Selector buttons */}
              <div className="grid grid-cols-2 gap-1.5 bg-neutral-100 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setSelectedTransit('junction')}
                  className={`py-1.5 rounded-lg text-[11px] font-bold tracking-tight text-center ${
                    selectedTransit === 'junction'
                      ? 'bg-white text-neutral-950 shadow-xs'
                      : 'text-gray-500 hover:text-neutral-950'
                  }`}
                >
                  Charbagh Train
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedTransit('airport')}
                  className={`py-1.5 rounded-lg text-[11px] font-bold tracking-tight text-center ${
                    selectedTransit === 'airport'
                      ? 'bg-white text-neutral-950 shadow-xs'
                      : 'text-gray-500 hover:text-neutral-950'
                  }`}
                >
                  Amausi Airport
                </button>
              </div>

              {/* Direction travel listed steps */}
              <div className="space-y-3">
                <span className="text-[10px] text-red-600 font-extrabold uppercase tracking-widest block">
                  {transitDetails[selectedTransit].route}
                </span>
                
                <div className="space-y-2 text-xs">
                  {transitDetails[selectedTransit].steps.map((step, idx) => (
                    <div key={idx} className="flex space-x-2">
                      <span className="text-gray-400 select-none shrink-0 font-medium">{idx + 1}.</span>
                      <p className="text-gray-600 leading-normal">{step}</p>
                    </div>
                  ))}
                </div>

                <div className="text-[10px] bg-red-50 text-red-700 font-bold p-2.5 rounded-xl text-center">
                  ⏱ Expected Duration: {transitDetails[selectedTransit].duration}
                </div>
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-150 p-3.5 rounded-xl text-center">
              <span className="text-[10px] font-semibold text-gray-500 block">Jwala Devi Mandir landmark</span>
              <p className="text-xs text-neutral-800 font-bold">50 Meters walk distance</p>
            </div>

          </div>

        </div>

        {/* Elegant Map Visual Card */}
        <div className="bg-neutral-900 rounded-3xl p-6 text-white border border-neutral-950 relative overflow-hidden flex flex-col md:flex-row justify-between items-center gap-6 shadow-xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-red-600 rounded-full blur-3xl opacity-10 pointer-events-none" />
          
          <div className="space-y-3 relative z-10 max-w-lg text-center md:text-left">
            <span className="text-[10px] font-mono tracking-widest text-red-500 font-bold uppercase block">NEIGHBORHOOD GPS LOCATION</span>
            <h3 className="text-2xl font-black">Find Us Instantly on Google Maps</h3>
            <p className="text-xs text-neutral-300 leading-relaxed">
              Located directly on the bustling Kanpur Rd in Barigawa lda Lucknow. Look for the colorful flags of the iconic Jwala Devi Mandir! Store has distinct &ldquo;Prajapati Mobile Store&rdquo; lit-signboards.
            </p>
            
            <div className="flex justify-center md:justify-start items-center space-x-4 text-xs font-mono text-amber-300">
              <span>Latitude: 26.7801° N</span>
              <span>•</span>
              <span>Longitude: 80.8924° E</span>
            </div>
          </div>

          <div className="shrink-0 relative z-10 bg-neutral-950 border border-neutral-850 p-4.5 rounded-2xl flex flex-col space-y-2 text-center max-w-sm">
            <span className="text-xs text-neutral-400 block font-medium">Verify direct in Kanpur Rd, Lucknow</span>
            <strong className="text-amber-400 font-mono text-base tracking-wide">QVWX+7R Barigawa, Lucknow</strong>
            
            <a
              href={`https://maps.google.com/?q=Prajapati+Mobile+Store+Kanpur+Road+Lucknow`}
              target="_blank"
              rel="noreferrer"
              className="mt-2 text-center bg-red-600 hover:bg-red-700 text-white text-xs font-bold py-2.5 px-4 rounded-xl transition flex items-center justify-center space-x-1.5"
            >
              <span>Launch Navigation Directions</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
