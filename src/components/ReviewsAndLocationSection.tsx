import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { GYM_INFO, REVIEW_TOPICS, REVIEWS } from '../data/gymData';

interface ReviewsAndLocationSectionProps {
  onBookNow: () => void;
}

export default function ReviewsAndLocationSection({
  onBookNow,
}: ReviewsAndLocationSectionProps) {
  const [activeTopic, setActiveTopic] = useState<string>('all');

  const visibleReviews =
    activeTopic === 'all'
      ? REVIEWS
      : REVIEWS.filter((r) => r.topics.includes(activeTopic));

  return (
    <>
      {/* Editorial Member Voices Section */}
      <section id="reviews" className="max-w-[1360px] mx-auto px-5 sm:px-8 pt-16 sm:pt-24 pb-16 sm:pb-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="flex items-baseline gap-5">
            <span
              className="text-6xl sm:text-7xl font-light tracking-[-0.04em] text-[#0D0F14] tabular-nums leading-none"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {GYM_INFO.rating}
            </span>
            <div>
              <h2
                className="text-xl sm:text-2xl font-normal tracking-[-0.02em] text-[#0D0F14]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Member Voices
              </h2>
              <p className="text-xs sm:text-sm text-[#8B919E] mt-1 tabular-nums">
                {GYM_INFO.reviewCount} Google reviews · Virar West
              </p>
            </div>
          </div>

          {/* Minimalist Text Topic Filter */}
          <div
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
            role="tablist"
            aria-label="Filter reviews by topic"
          >
            {REVIEW_TOPICS.map((topic) => {
              const active = activeTopic === topic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTopic(topic.id)}
                  className={`pb-1 text-xs sm:text-sm transition-colors cursor-pointer border-b-[1.5px] whitespace-nowrap ${
                    active
                      ? 'text-[#0D0F14] font-medium border-[#0D0F14]'
                      : 'text-[#8B919E] hover:text-[#0D0F14] border-transparent'
                  }`}
                >
                  {topic.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Pure White Borderless Editorial Quote Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {visibleReviews.map((review) => (
            <article
              key={review.id}
              className="bg-white rounded-[28px] p-8 sm:p-9 flex flex-col justify-between"
            >
              <p className="text-[15px] text-[#1F2937] leading-relaxed">
                &ldquo;{review.text}&rdquo;
              </p>

              <div className="mt-8 pt-5 border-t border-black/8">
                <p className="text-sm font-medium text-[#0D0F14]">{review.author}</p>
                <p className="text-xs text-[#8B919E] mt-0.5">
                  {review.meta} · {review.timeAgo}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Quiet Architectural Studio Footer & Location */}
      <footer className="max-w-[1360px] mx-auto px-5 sm:px-8 pt-6 pb-12 sm:pb-16">
        <div className="border-t border-black/10 pt-12 sm:pt-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <p
              className="text-2xl sm:text-3xl font-normal tracking-[-0.03em] text-[#0D0F14]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {GYM_INFO.name}
            </p>
            <p className="mt-1 text-sm text-[#8B919E]">{GYM_INFO.marathiName}</p>
            <p className="mt-6 text-xs text-[#8B919E] font-mono">
              Plus Code · {GYM_INFO.plusCode}
            </p>
          </div>

          <div className="lg:col-span-4 space-y-2 text-sm text-[#4B5563] leading-relaxed">
            <p className="text-xs uppercase tracking-[0.1em] text-[#9CA3AF] mb-2">Location</p>
            <p>{GYM_INFO.address}</p>
            <p className="pt-2 font-mono text-xs text-[#0D0F14]">{GYM_INFO.hoursSummary}</p>
          </div>

          <div className="lg:col-span-3 flex flex-col justify-between items-start lg:items-end gap-5">
            <div className="lg:text-right">
              <p className="text-xs uppercase tracking-[0.1em] text-[#9CA3AF] mb-2">Front Desk</p>
              <a
                href={GYM_INFO.phoneHref}
                className="text-lg font-mono text-[#0D0F14] hover:text-[#11428C] transition-colors"
              >
                {GYM_INFO.phoneDisplay}
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-sm font-medium text-[#0D0F14]">
              <button
                type="button"
                onClick={onBookNow}
                className="inline-flex items-center gap-1 underline underline-offset-4 decoration-black/25 hover:decoration-[#0D0F14] cursor-pointer"
              >
                <span>Book Trial</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
              <a
                href={GYM_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline underline-offset-4 decoration-black/25 hover:decoration-[#0D0F14]"
              >
                <span>Directions</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
