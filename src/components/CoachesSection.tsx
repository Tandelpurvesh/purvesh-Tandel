import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { COACHES, GYM_INFO } from '../data/gymData';

interface CoachesSectionProps {
  activeCoachIndex: number;
  onChangeCoachIndex: (index: number) => void;
  onBookWithCoach: (coachId: string) => void;
}

export default function CoachesSection({
  activeCoachIndex,
  onChangeCoachIndex,
  onBookWithCoach,
}: CoachesSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const activeCoach = COACHES[activeCoachIndex] ?? COACHES[0];

  const handlePrev = () => {
    onChangeCoachIndex((activeCoachIndex - 1 + COACHES.length) % COACHES.length);
  };

  const handleNext = () => {
    onChangeCoachIndex((activeCoachIndex + 1) % COACHES.length);
  };

  return (
    <section id="coaches" className="max-w-[1360px] mx-auto px-5 sm:px-8 pt-10 sm:pt-16 pb-16 sm:pb-24">
      {/* Upper Asymmetric Sculpted Proof Row (Pure White Borderless Shapes on #F0F1F4 Canvas) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16 sm:mb-24">
        {/* Left Pure White Circle */}
        <div className="lg:col-span-5 flex justify-center lg:justify-start lg:pl-12">
          <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-full bg-white flex flex-col items-center justify-center text-center px-6">
            <span
              className="text-3xl sm:text-4xl font-normal tracking-[-0.03em] text-[#0D0F14] tabular-nums"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              100%
            </span>
            <p className="mt-2 text-[11px] sm:text-xs text-[#6B7280] leading-snug max-w-[130px]">
              Train with the Best to Become Your Best
            </p>
          </div>
        </div>

        {/* Right Borderless Sculpted #01 Trust Card with Editorial Ink-to-Grey Copy */}
        <div className="lg:col-span-7 flex justify-end">
          <div className="w-full max-w-[580px] bg-white clip-trust-notch rounded-[28px] px-7 sm:px-10 py-8 sm:py-10 grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
            <div className="sm:col-span-3">
              <span
                className="text-2xl sm:text-3xl font-normal tracking-[-0.03em] text-[#0D0F14] tabular-nums"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                #01
              </span>
            </div>
            <div className="sm:col-span-9">
              <h2
                className="text-lg sm:text-xl font-medium tracking-[-0.02em] text-[#0D0F14]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                It Is Also Highly Trusted
              </h2>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed">
                <span className="text-[#0D0F14]">
                  Rated {GYM_INFO.rating} across {GYM_INFO.reviewCount} Virar West members —{' '}
                </span>
                <span className="text-[#9CA3AF]">
                  built with clean equipment, attentive form coaching, and free personalized diet
                  plans at Shree Siddhi Heights.
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Center Overlapping Editorial Display Type + Tilted Notched Portrait Card */}
      <div className="relative py-6 sm:py-10 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[1180px] flex items-center justify-center min-h-[380px] sm:min-h-[480px]">
          {/* Oversized 2-Line Split Typography spanning edge-to-edge behind the tilted portrait */}
          <div
            aria-hidden="true"
            className="w-full select-none pointer-events-none flex flex-col gap-1 sm:gap-2"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <div className="flex items-baseline justify-between tracking-[-0.045em] leading-[0.95] text-[clamp(2.6rem,8.4vw,7.4rem)] font-normal">
              <span className="text-[#B8BDC7]">Skilled</span>
              <span className="text-[#0D0F14]">Quality-</span>
            </div>
            <div className="flex items-baseline justify-between tracking-[-0.045em] leading-[0.95] text-[clamp(2.6rem,8.4vw,7.4rem)] font-normal">
              <span className="text-[#0D0F14]">Focus</span>
              <span className="text-[#B8BDC7]">Instructor</span>
            </div>
          </div>

          {/* Tilted Notched Portrait Card overlapping the typography cleanly */}
          <div className="absolute z-10 w-[230px] sm:w-[300px] lg:w-[325px] aspect-[3/4] rotate-[8deg] hover:rotate-[2deg] transition-transform duration-500 ease-out drop-shadow-[0_24px_45px_rgba(13,15,20,0.16)]">
            <div className="relative w-full h-full clip-coach-notch overflow-hidden bg-[#1450A3]">
              {!failedImages[activeCoach.id] ? (
                <img
                  key={activeCoach.id}
                  src={activeCoach.image}
                  alt={`${activeCoach.name} — ${activeCoach.role} at The Aim Fitness`}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [activeCoach.id]: true }))
                  }
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-white p-6 text-center">
                  <span className="text-xl font-medium">{activeCoach.name}</span>
                  <span className="text-xs text-blue-100 mt-1">{activeCoach.role}</span>
                </div>
              )}

              {/* Subtle bottom gradient + clean glass nameplate */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
              />
              <div className="absolute inset-x-5 bottom-8 bg-white/25 backdrop-blur-md rounded-xl px-4 py-2.5 text-white text-center">
                <p className="text-sm font-medium leading-tight">{activeCoach.name}</p>
                <p className="text-[11px] text-white/85 mt-0.5">{activeCoach.role}</p>
              </div>

              {/* Tiny Slide Dots inside bottom edge */}
              <div className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-1.5">
                {COACHES.map((coach, idx) => (
                  <button
                    key={coach.id}
                    type="button"
                    aria-label={`Show ${coach.name}`}
                    onClick={() => onChangeCoachIndex(idx)}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === activeCoachIndex ? 'w-4 bg-white' : 'w-1.5 bg-white/45'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Wide Minimalist Carousel Controls (Exact Reference Style: White Left, Solid Black Right) */}
        <div className="mt-12 sm:mt-14 w-full max-w-[440px] flex items-center justify-between px-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous trainer"
            className="w-11 h-11 rounded-full bg-white text-[#0D0F14] flex items-center justify-center hover:bg-black/5 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onBookWithCoach(activeCoach.id)}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#0D0F14] underline underline-offset-4 decoration-black/25 hover:decoration-[#0D0F14] transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Book with {activeCoach.name}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next trainer"
            className="w-11 h-11 rounded-full bg-[#0D0F14] text-white flex items-center justify-center hover:bg-[#144272] transition-colors cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Quiet Single-Line Coach Detail Footnote */}
        <p className="mt-5 text-center text-xs sm:text-sm text-[#6B7280] max-w-xl">
          <span className="text-[#0D0F14] font-medium">{activeCoach.name}:</span>{' '}
          {activeCoach.specialty} · <span className="font-mono text-xs">{activeCoach.schedule}</span>
        </p>
      </div>
    </section>
  );
}
