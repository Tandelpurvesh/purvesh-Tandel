import { ArrowUpRight } from 'lucide-react';
import {
  BillingCycle,
  MEMBERSHIP_TIERS,
  MembershipTier,
} from '../data/gymData';

interface MembershipSectionProps {
  billingCycle: BillingCycle;
  onChangeBillingCycle: (cycle: BillingCycle) => void;
  selectedTierId: string;
  onSelectTier: (tier: MembershipTier) => void;
}

const CYCLES: { id: BillingCycle; label: string }[] = [
  { id: 'monthly', label: 'Monthly' },
  { id: 'quarterly', label: 'Quarterly' },
  { id: 'annual', label: 'Annual' },
];

export default function MembershipSection({
  billingCycle,
  onChangeBillingCycle,
  selectedTierId,
  onSelectTier,
}: MembershipSectionProps) {
  return (
    <section id="memberships" className="max-w-[1360px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
      {/* Clean Editorial Header + Underlined Cadence Switcher */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
        <h2
          className="text-4xl sm:text-5xl font-normal tracking-[-0.035em] leading-[1.04]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <span className="text-[#0D0F14]">Simple </span>
          <span className="text-[#A4AAB6]">Memberships</span>
        </h2>

        <div
          className="flex items-center gap-6"
          role="tablist"
          aria-label="Billing cycle"
        >
          {CYCLES.map((cycle) => {
            const active = billingCycle === cycle.id;
            return (
              <button
                key={cycle.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onChangeBillingCycle(cycle.id)}
                className={`pb-1.5 text-sm transition-colors cursor-pointer whitespace-nowrap border-b-[1.5px] ${
                  active
                    ? 'text-[#0D0F14] font-medium border-[#0D0F14]'
                    : 'text-[#8B919E] hover:text-[#0D0F14] border-transparent'
                }`}
              >
                {cycle.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3 Borderless Sculpted Architectural Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {MEMBERSHIP_TIERS.map((tier) => {
          const price = tier.pricing[billingCycle];
          const isFeatured = Boolean(tier.featured);
          const isSelected = selectedTierId === tier.id;

          return (
            <article
              key={tier.id}
              className={`rounded-[30px] p-8 sm:p-10 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 ${
                isFeatured
                  ? 'bg-[#0D0F14] text-white'
                  : 'bg-white text-[#0D0F14]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span
                    className={`font-mono tabular-nums ${
                      isFeatured ? 'text-white/55' : 'text-[#9CA3AF]'
                    }`}
                  >
                    {tier.index}
                  </span>
                  {price.note ? (
                    <span
                      className={`font-mono tabular-nums ${
                        isFeatured ? 'text-blue-300' : 'text-[#11428C]'
                      }`}
                    >
                      {price.note}
                    </span>
                  ) : isFeatured ? (
                    <span className="text-white/70">Most Selected</span>
                  ) : null}
                </div>

                <h3
                  className="mt-5 text-2xl sm:text-[1.65rem] font-normal tracking-[-0.025em]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {tier.name}
                </h3>

                <p
                  className={`mt-2.5 text-sm leading-relaxed ${
                    isFeatured ? 'text-white/65' : 'text-[#6B7280]'
                  }`}
                >
                  {tier.summary}
                </p>

                <div className="mt-8 mb-8 flex items-baseline gap-1.5">
                  <span
                    className="text-4xl sm:text-[2.75rem] font-light tracking-[-0.03em] tabular-nums"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    ₹{price.amount.toLocaleString('en-IN')}
                  </span>
                  <span
                    className={`text-sm ${
                      isFeatured ? 'text-white/55' : 'text-[#8B919E]'
                    }`}
                  >
                    {price.unit}
                  </span>
                </div>

                {/* Hairline-separated plain editorial inclusions — zero checkmark clutter */}
                <ul>
                  {tier.inclusions.map((line) => (
                    <li
                      key={line}
                      className={`py-3.5 text-sm border-t leading-snug ${
                        isFeatured
                          ? 'border-white/12 text-white/85'
                          : 'border-black/8 text-[#374151]'
                      }`}
                    >
                      {line}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectTier(tier)}
                  className={`w-full py-3.5 px-6 rounded-full text-sm font-medium inline-flex items-center justify-between transition-colors cursor-pointer ${
                    isFeatured
                      ? 'bg-white text-[#0D0F14] hover:bg-blue-50'
                      : isSelected
                        ? 'bg-[#11428C] text-white hover:bg-[#0D0F14]'
                        : 'bg-[#F0F1F4] text-[#0D0F14] hover:bg-[#0D0F14] hover:text-white'
                  }`}
                >
                  <span>Reserve {tier.name}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
