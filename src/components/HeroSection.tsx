import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
import { COACHES, FACILITIES, GYM_INFO } from '../data/gymData';

interface HeroSectionProps {
  onBookNow: () => void;
  onSelectCoach: (coachId: string) => void;
  onExplorePlans: () => void;
}

export default function HeroSection({
  onBookNow,
  onSelectCoach,
  onExplorePlans,
}: HeroSectionProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [heroError, setHeroError] = useState(false);

  const navigateAndClose = (href: string) => {
    setMenuOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="top" className="max-w-[1440px] mx-auto px-3 sm:px-5 pt-3 sm:pt-5 pb-6">
      <div className="relative rounded-[28px] sm:rounded-[34px] overflow-hidden bg-[#0A3A82] min-h-[620px] sm:min-h-[700px] lg:min-h-[760px] flex flex-col justify-between">
        {/* Continuous Full-Bleed Cobalt Athletic Photography */}
        {!heroError ? (
          <img
            src={GYM_INFO.heroImage}
            alt="Athlete driving a weighted sled across the cobalt training floor at The Aim Fitness"
            referrerPolicy="no-referrer"
            onError={() => setHeroError(true)}
            className="absolute inset-0 w-full h-full object-cover object-[56%_58%]"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#0A3A82] via-[#1253A8] to-[#082454]"
          />
        )}

        {/* Delicate studio vignette so white typography remains effortless to read without darkening the crisp blue */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#06275B]/35 via-transparent to-[#041B42]/65"
        />

        {/* Integrated Minimalist Top Bar (3 Zones inside the Hero canvas — faithful to reference) */}
        <header className="relative z-20 px-6 sm:px-10 lg:px-12 pt-6 sm:pt-8 flex items-center justify-between gap-6">
          {/* Left Nav Links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8 text-[12px] leading-tight text-white/90">
            <a
              href="#coaches"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Coaches
            </a>
            <a
              href="#facilities"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Facilities
            </a>
            <a
              href="#memberships"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Memberships
            </a>
            <a
              href="#reviews"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Reviews
            </a>
          </nav>

          {/* Center Symmetrical Brand Lockup */}
          <a
            href="#top"
            className="flex items-center gap-2 text-white tracking-[0.16em] text-xs sm:text-[13px] font-medium uppercase whitespace-nowrap shrink-0 md:absolute md:left-1/2 md:-translate-x-1/2"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="text-white shrink-0"
            >
              <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.75" />
              <circle cx="12" cy="12" r="2.5" fill="currentColor" />
              <path
                d="M12 2.5V6M12 18V21.5M2.5 12H6M18 12H21.5"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
            <span>THE AIM FITNESS</span>
          </a>

          {/* Right Action + Circular Studio Menu Trigger */}
          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={onBookNow}
              className="text-[11px] sm:text-xs font-medium tracking-[0.12em] uppercase text-white underline underline-offset-4 decoration-white/60 hover:decoration-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Book Session
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open studio navigation and info"
              className="w-10 h-10 rounded-full bg-white text-[#0D0F14] flex items-center justify-center hover:scale-105 transition-transform cursor-pointer shrink-0"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Giant Edge-to-Edge Editorial Headline + Wide Coach Credits */}
        <div className="relative z-10 px-5 sm:px-10 lg:px-12 pt-6 sm:pt-8">
          <h1
            className="text-white/90 font-light tracking-[-0.045em] leading-[0.88] text-center sm:text-left select-none"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.9rem, 9.6vw, 8.6rem)',
            }}
          >
            MOVE STRONGER
          </h1>

          {/* Quiet floating coach names directly below headline */}
          <div className="mt-4 sm:mt-6 flex items-start justify-between max-w-6xl text-white/85">
            {COACHES.map((coach) => (
              <button
                key={coach.id}
                type="button"
                onClick={() => onSelectCoach(coach.id)}
                className="text-left text-[11px] sm:text-xs leading-[1.3] hover:text-white transition-colors cursor-pointer"
              >
                <span className="block font-medium">{coach.firstName}</span>
                <span className="block text-white/65">{coach.lastName}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Mid-Right Floating Minimalist Callout (Echoing Reference Featured Collection Card) */}
        <div className="relative z-10 px-6 sm:px-10 lg:px-12 flex justify-end my-4 sm:my-0">
          <button
            type="button"
            onClick={onExplorePlans}
            className="hidden md:flex items-center gap-3.5 bg-[#091529]/55 backdrop-blur-md border border-white/15 rounded-2xl p-2.5 pr-5 text-left text-white hover:bg-[#091529]/75 transition-colors cursor-pointer max-w-[290px]"
          >
            <img
              src={FACILITIES[0].image}
              alt="Strength studio preview"
              referrerPolicy="no-referrer"
              className="w-16 h-16 rounded-xl object-cover shrink-0"
            />
            <div className="min-w-0">
              <p className="text-[11px] font-medium tracking-[0.06em] uppercase text-white/95 truncate">
                Guided Strength
              </p>
              <p className="text-[11px] text-white/70 leading-snug mt-1">
                Free personalized diet plans &amp; custom splits in Virar West.
              </p>
              <span className="inline-flex items-center gap-1 text-[11px] text-white mt-1.5">
                See Plans <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </button>
        </div>

        {/* Bottom Editorial Statement + Compact Frosted Trust Tile */}
        <div className="relative z-10 px-6 sm:px-10 lg:px-12 pb-7 sm:pb-10 pt-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          {/* Bottom-Left Stacked Airy Display Type */}
          <div>
            <p
              className="text-white/95 font-light tracking-[-0.03em] leading-[0.98] uppercase"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.85rem, 3.8vw, 3.35rem)',
              }}
            >
              TRAIN HARD,
              <br />
              AIM TRUE
            </p>
            <p className="mt-3 text-xs text-white/75 tracking-wide">
              {GYM_INFO.marathiName} · Gokul Twp, Virar West · {GYM_INFO.closingTime}
            </p>
          </div>

          {/* Bottom-Right Frosted Dark Metric + Photo Inset Tile (Reference Twin) */}
          <div className="flex items-stretch gap-3 bg-[#091529]/55 backdrop-blur-md border border-white/15 rounded-[22px] p-3.5 sm:p-4 text-white self-start sm:self-end">
            <div className="flex flex-col justify-between pr-2 min-w-[126px]">
              <div>
                <p
                  className="text-3xl sm:text-4xl font-light tracking-tight text-white tabular-nums leading-none"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {GYM_INFO.rating}★
                </p>
                <div className="flex items-center -space-x-2 mt-3">
                  {COACHES.map((coach) => (
                    <img
                      key={coach.id}
                      src={coach.image}
                      alt={coach.name}
                      referrerPolicy="no-referrer"
                      className="w-7 h-7 rounded-full object-cover object-top ring-2 ring-[#0A2552]"
                    />
                  ))}
                </div>
              </div>
              <a
                href="#reviews"
                className="mt-3 text-[11px] text-white/80 hover:text-white transition-colors tabular-nums"
              >
                {GYM_INFO.reviewCount}+ Google Reviews
              </a>
            </div>

            <button
              type="button"
              onClick={onBookNow}
              aria-label="Book a trial workout at The Aim Fitness"
              className="relative w-20 sm:w-24 h-28 rounded-2xl overflow-hidden shrink-0 group cursor-pointer"
            >
              <img
                src={FACILITIES[1].image}
                alt="Conditioning bay at The Aim Fitness"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
              <span className="absolute bottom-2 right-2 w-6 h-6 rounded-full bg-white text-[#0D0F14] flex items-center justify-center">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Minimalist Slide-Over Studio Menu */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex justify-end"
          onClick={() => setMenuOpen(false)}
        >
          <div
            className="w-full max-w-md bg-white h-full p-8 sm:p-10 flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs tracking-[0.14em] uppercase font-medium text-[#0D0F14]">
                  {GYM_INFO.name}
                </span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close studio menu"
                  className="w-10 h-10 rounded-full bg-[#F0F1F4] text-[#0D0F14] flex items-center justify-center hover:bg-slate-200 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <nav className="mt-12 flex flex-col gap-4">
                {[
                  { label: 'Coaches', href: '#coaches' },
                  { label: 'Facilities', href: '#facilities' },
                  { label: 'Memberships', href: '#memberships' },
                  { label: 'Book a Session', href: '#booking' },
                  { label: 'Member Reviews', href: '#reviews' },
                ].map((item) => (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => navigateAndClose(item.href)}
                    className="text-left text-3xl font-light tracking-[-0.03em] text-[#0D0F14] hover:text-[#11428C] transition-colors cursor-pointer"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>

            <div className="border-t border-black/10 pt-6 space-y-2 text-xs text-[#6B7280] leading-relaxed">
              <p className="text-[#0D0F14] font-medium">
                {GYM_INFO.name} · {GYM_INFO.marathiName}
              </p>
              <p>{GYM_INFO.address}</p>
              <p className="font-mono text-[#0D0F14] pt-1">
                {GYM_INFO.hoursSummary} ·{' '}
                <a href={GYM_INFO.phoneHref} className="underline">
                  {GYM_INFO.phoneDisplay}
                </a>
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
