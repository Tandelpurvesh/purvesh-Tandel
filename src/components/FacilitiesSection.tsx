import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { FACILITIES, GYM_INFO } from '../data/gymData';

interface FacilitiesSectionProps {
  onBookTour: () => void;
}

export default function FacilitiesSection({ onBookTour }: FacilitiesSectionProps) {
  const [activeZoneId, setActiveZoneId] = useState<string>(FACILITIES[0].id);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeZone = FACILITIES.find((z) => z.id === activeZoneId) ?? FACILITIES[0];

  return (
    <section id="facilities" className="max-w-[1440px] mx-auto px-3 sm:px-5 py-4">
      <div className="bg-white rounded-[34px] px-6 sm:px-12 lg:px-16 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Small Kinetic Thumbnail + Stacked Editorial Title */}
          <div className="lg:col-span-4 flex flex-col justify-between h-full">
            <div>
              <div className="w-24 h-14 rounded-xl overflow-hidden bg-[#11428C] mb-8">
                <img
                  src={GYM_INFO.heroImage}
                  alt="Training studio floor"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <h2
                className="text-4xl sm:text-5xl font-normal tracking-[-0.035em] leading-[1.03] text-[#0D0F14]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Take A
                <br />
                Tour Of Our
                <br />
                Facilities
              </h2>

              <p className="mt-5 text-sm text-[#7B818E] leading-relaxed max-w-[270px]">
                Spotless racks, free weights, and guided machines at {GYM_INFO.shortAddress}. Open
                daily until 10:30 PM.
              </p>

              <button
                type="button"
                onClick={onBookTour}
                className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-[#0D0F14] underline underline-offset-4 decoration-black/25 hover:decoration-[#0D0F14] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Schedule a facility tour</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-10 pt-6 border-t border-black/8">
              <p className="text-[11px] uppercase tracking-[0.1em] text-[#9CA3AF]">
                Selected Zone
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#0D0F14]">{activeZone.name}</p>
              <p className="mt-1 text-xs text-[#6B7280] leading-relaxed">
                {activeZone.details}
              </p>
            </div>
          </div>

          {/* Right Column: Asymmetric Folder-Notched Architectural Photography Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-12 gap-6 items-end">
            {FACILITIES.map((zone, idx) => {
              const isPrimary = idx === 0;
              const isSelected = activeZoneId === zone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => setActiveZoneId(zone.id)}
                  className={`text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D0F14] ${
                    isPrimary ? 'sm:col-span-7' : 'sm:col-span-5'
                  }`}
                >
                  <div
                    className={`relative w-full overflow-hidden clip-facility-notch bg-[#E5E7EB] transition-transform duration-300 group-hover:-translate-y-1 ${
                      isPrimary ? 'aspect-[4/4.3]' : 'aspect-[4/3.6]'
                    }`}
                  >
                    {!failedImages[zone.id] ? (
                      <img
                        src={zone.image}
                        alt={`${zone.name} at The Aim Fitness Virar West`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [zone.id]: true }))
                        }
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-[#144272] text-white text-sm">
                        {zone.name}
                      </div>
                    )}

                    {/* Clean measured bottom scrim */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/70 via-black/25 to-transparent"
                    />

                    {/* Minimalist caption overlay matching reference */}
                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white">
                      <p className="text-base sm:text-lg font-medium tracking-tight">
                        {zone.name}
                      </p>
                      <p className="text-xs text-white/80 mt-1 line-clamp-2 max-w-xs">
                        {zone.summary}
                      </p>
                    </div>
                  </div>

                  {/* Subtle selection underline indicator */}
                  <div
                    className={`mt-3 h-[2px] transition-all duration-300 ${
                      isSelected ? 'w-12 bg-[#0D0F14]' : 'w-0 bg-transparent'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
