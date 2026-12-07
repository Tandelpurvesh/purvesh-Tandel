import { FormEvent, useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  BillingCycle,
  COACHES,
  DayKey,
  GYM_INFO,
  MEMBERSHIP_TIERS,
  POPULAR_TIMES,
  TIME_SLOTS,
} from '../data/gymData';

export type BookingKind = 'trial' | 'pt' | 'membership';

export interface SavedBooking {
  id: string;
  reference: string;
  kind: BookingKind;
  coachName: string;
  tierName: string;
  billingCycle: BillingCycle;
  dateIso: string;
  dateLabel: string;
  timeSlot: string;
  fullName: string;
  phone: string;
}

interface BookingSectionProps {
  bookingKind: BookingKind;
  onChangeBookingKind: (kind: BookingKind) => void;
  selectedCoachId: string;
  onChangeCoachId: (coachId: string) => void;
  selectedTierId: string;
  onChangeTierId: (tierId: string) => void;
  billingCycle: BillingCycle;
}

const STORAGE_KEY = 'aim_fitness_bookings_v2';
const DAYS: DayKey[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const BOOKING_KINDS: { id: BookingKind; label: string }[] = [
  { id: 'trial', label: 'Free Trial' },
  { id: 'pt', label: 'Personal Training' },
  { id: 'membership', label: 'Gym Tour & Plan' },
];

function buildNextSevenDays() {
  const out: { iso: string; day: string; date: string; full: string }[] = [];
  const today = new Date();
  for (let i = 0; i < 7; i += 1) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    out.push({
      iso: d.toISOString().slice(0, 10),
      day: i === 0 ? 'Today' : d.toLocaleDateString('en-IN', { weekday: 'short' }),
      date: d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }),
      full: d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }),
    });
  }
  return out;
}

export default function BookingSection({
  bookingKind,
  onChangeBookingKind,
  selectedCoachId,
  onChangeCoachId,
  selectedTierId,
  onChangeTierId,
  billingCycle,
}: BookingSectionProps) {
  const days = useMemo(() => buildNextSevenDays(), []);
  const [selectedDateIso, setSelectedDateIso] = useState(days[0].iso);
  const [selectedTime, setSelectedTime] = useState(TIME_SLOTS[0]);
  const [popularDay, setPopularDay] = useState<DayKey>('Mon');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedPass, setConfirmedPass] = useState<SavedBooking | null>(null);

  const [bookings, setBookings] = useState<SavedBooking[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage limits cleanly
    }
  }, [bookings]);

  const reservedTimesOnDate = useMemo(
    () => new Set(bookings.filter((b) => b.dateIso === selectedDateIso).map((b) => b.timeSlot)),
    [bookings, selectedDateIso]
  );

  const selectedDateObj = days.find((d) => d.iso === selectedDateIso) ?? days[0];
  const selectedCoachObj = COACHES.find((c) => c.id === selectedCoachId);
  const selectedTierObj =
    MEMBERSHIP_TIERS.find((t) => t.id === selectedTierId) ?? MEMBERSHIP_TIERS[1];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const name = fullName.trim();
    const digits = phone.replace(/\D/g, '');

    if (name.length < 2) {
      setErrorMsg('Enter your name so our front desk can welcome you.');
      return;
    }

    if (digits.length < 10) {
      setErrorMsg('Enter a valid 10-digit mobile number.');
      return;
    }

    if (reservedTimesOnDate.has(selectedTime)) {
      setErrorMsg('You already hold a reservation at this slot. Choose another time.');
      return;
    }

    const created: SavedBooking = {
      id: `${Date.now()}`,
      reference: `AIM-${Math.floor(1000 + Math.random() * 9000)}`,
      kind: bookingKind,
      coachName: selectedCoachObj ? selectedCoachObj.name : 'Any Coach',
      tierName: selectedTierObj.name,
      billingCycle,
      dateIso: selectedDateObj.iso,
      dateLabel: selectedDateObj.full,
      timeSlot: selectedTime,
      fullName: name,
      phone: digits.slice(-10),
    };

    setBookings((prev) => [created, ...prev]);
    setConfirmedPass(created);
    setFullName('');
    setPhone('');
  };

  const handleCancel = (id: string) => {
    setBookings((prev) => prev.filter((item) => item.id !== id));
    if (confirmedPass?.id === id) {
      setConfirmedPass(null);
    }
  };

  const kindTitle = (k: BookingKind) =>
    BOOKING_KINDS.find((item) => item.id === k)?.label ?? 'Session';

  const popularData = POPULAR_TIMES[popularDay];

  return (
    <section id="booking" className="max-w-[1440px] mx-auto px-3 sm:px-5 py-4">
      <div className="bg-white rounded-[34px] px-6 sm:px-12 lg:px-16 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Studio Heading, Quiet Popular Hours Sparkline & Saved Passes */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-10">
            <div>
              <h2
                className="text-4xl sm:text-5xl font-normal tracking-[-0.035em] leading-[1.03] text-[#0D0F14]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Reserve
                <br />
                <span className="text-[#A4AAB6]">Your Session</span>
              </h2>

              <p className="mt-5 text-sm text-[#6B7280] leading-relaxed max-w-sm">
                Book a complimentary trial, 1-on-1 personal training evaluation, or facility
                walkthrough at {GYM_INFO.shortAddress}. Pay nothing online.
              </p>
            </div>

            {/* Minimalist Popular Times Sparkline (Grounded in Google Maps 6a–9p) */}
            <div className="pt-8 border-t border-black/8">
              <div className="flex items-baseline justify-between gap-2 mb-4">
                <span className="text-xs font-medium text-[#0D0F14]">Popular Hours</span>
                <span className="text-[11px] font-mono text-[#8B919E] tabular-nums">
                  {GYM_INFO.closingTime}
                </span>
              </div>

              <div className="flex items-center gap-3.5 overflow-x-auto pb-1">
                {DAYS.map((day) => (
                  <button
                    key={day}
                    type="button"
                    onClick={() => setPopularDay(day)}
                    className={`text-xs transition-colors cursor-pointer pb-1 border-b ${
                      popularDay === day
                        ? 'text-[#0D0F14] font-medium border-[#0D0F14]'
                        : 'text-[#9CA3AF] hover:text-[#0D0F14] border-transparent'
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-6 gap-3 items-end h-20">
                {popularData.slots.map((slot) => (
                  <div key={slot.label} className="flex flex-col items-center gap-1.5 h-full justify-end">
                    <div className="w-full flex-1 flex items-end justify-center">
                      <div
                        className={`w-full max-w-[22px] rounded-t-sm transition-all duration-300 ${
                          slot.level >= 75 ? 'bg-[#11428C]' : 'bg-[#E5E7EB]'
                        }`}
                        style={{ height: `${slot.level}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-mono text-[#8B919E] tabular-nums">
                      {slot.label}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-3 text-xs text-[#8B919E]">{popularData.note}</p>
            </div>

            {/* Saved Bookings List */}
            {bookings.length > 0 && (
              <div className="pt-8 border-t border-black/8">
                <p className="text-xs font-medium text-[#0D0F14] mb-4">
                  Your Scheduled Passes ({bookings.length})
                </p>
                <div className="space-y-3">
                  {bookings.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-4 py-3 border-b border-black/6 last:border-b-0"
                    >
                      <div className="min-w-0">
                        <p className="text-sm text-[#0D0F14] font-medium truncate">
                          {item.dateLabel} · {item.timeSlot}
                        </p>
                        <p className="text-xs text-[#6B7280] mt-0.5 truncate">
                          <span className="font-mono text-[#11428C]">{item.reference}</span> ·{' '}
                          {kindTitle(item.kind)} · {item.coachName}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCancel(item.id)}
                        aria-label={`Cancel reservation ${item.reference}`}
                        className="w-8 h-8 rounded-full bg-[#F0F1F4] text-[#6B7280] hover:text-[#0D0F14] flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Minimalist Editorial Booking Canvas */}
          <div className="lg:col-span-7">
            {confirmedPass ? (
              <div className="bg-[#0D0F14] text-white rounded-[28px] p-8 sm:p-10 space-y-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs text-white/55">Reservation Confirmed</p>
                    <h3
                      className="mt-2 text-3xl font-light tracking-[-0.03em] tabular-nums"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {confirmedPass.reference}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setConfirmedPass(null)}
                    className="text-xs text-white/75 underline underline-offset-4 hover:text-white cursor-pointer"
                  >
                    Book another slot
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-y-5 gap-x-6 border-t border-white/12 pt-6 text-sm">
                  <div>
                    <p className="text-xs text-white/50">Guest</p>
                    <p className="mt-1 font-medium">{confirmedPass.fullName}</p>
                  </div>
                  <div>
                    <p className="text-xs text-white/50">Session</p>
                    <p className="mt-1 font-medium">{kindTitle(confirmedPass.kind)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-white/50">Date &amp; Time</p>
                    <p className="mt-1 font-mono text-xs sm:text-sm tabular-nums">
                      {confirmedPass.dateLabel} · {confirmedPass.timeSlot}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-white/50">Coach &amp; Plan</p>
                    <p className="mt-1">
                      {confirmedPass.coachName} · {confirmedPass.tierName}
                    </p>
                  </div>
                </div>

                <p className="border-t border-white/12 pt-5 text-xs text-white/65 leading-relaxed">
                  Show pass <span className="font-mono text-white">{confirmedPass.reference}</span>{' '}
                  at reception ({GYM_INFO.shortAddress}). Desk:{' '}
                  <a href={GYM_INFO.phoneHref} className="text-white underline">
                    {GYM_INFO.phoneDisplay}
                  </a>
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8" noValidate>
                {/* Clean Underline Session Type Selector */}
                <div
                  className="flex flex-wrap items-center gap-6 border-b border-black/10 pb-3"
                  role="tablist"
                  aria-label="Session type"
                >
                  {BOOKING_KINDS.map((item) => {
                    const active = bookingKind === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => onChangeBookingKind(item.id)}
                        className={`text-sm pb-3 -mb-[13px] border-b-[2px] transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'text-[#0D0F14] font-medium border-[#0D0F14]'
                            : 'text-[#8B919E] hover:text-[#0D0F14] border-transparent'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>

                {/* Inline Coach & Plan Selection */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="studio-coach"
                      className="block text-xs text-[#8B919E] mb-2"
                    >
                      Coach
                    </label>
                    <select
                      id="studio-coach"
                      value={selectedCoachId}
                      onChange={(e) => onChangeCoachId(e.target.value)}
                      className="w-full py-2.5 text-sm text-[#0D0F14] bg-transparent border-b border-black/15 focus:border-[#0D0F14] focus:outline-none cursor-pointer"
                    >
                      <option value="any">Any Available Coach</option>
                      {COACHES.map((coach) => (
                        <option key={coach.id} value={coach.id}>
                          {coach.name} ({coach.role})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="studio-plan"
                      className="block text-xs text-[#8B919E] mb-2"
                    >
                      Membership Plan
                    </label>
                    <select
                      id="studio-plan"
                      value={selectedTierId}
                      onChange={(e) => onChangeTierId(e.target.value)}
                      className="w-full py-2.5 text-sm text-[#0D0F14] bg-transparent border-b border-black/15 focus:border-[#0D0F14] focus:outline-none cursor-pointer"
                    >
                      {MEMBERSHIP_TIERS.map((tier) => (
                        <option key={tier.id} value={tier.id}>
                          {tier.name} — ₹{tier.pricing[billingCycle].amount.toLocaleString('en-IN')}{' '}
                          {tier.pricing[billingCycle].unit}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Clean 7-Day Date Selector */}
                <div>
                  <span className="block text-xs text-[#8B919E] mb-3">Date</span>
                  <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                    {days.map((d) => {
                      const active = selectedDateIso === d.iso;
                      return (
                        <button
                          key={d.iso}
                          type="button"
                          onClick={() => setSelectedDateIso(d.iso)}
                          className={`py-2.5 px-2 rounded-2xl text-center transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#0D0F14] text-white'
                              : 'bg-[#F0F1F4] text-[#0D0F14] hover:bg-black/8'
                          }`}
                        >
                          <span
                            className={`block text-[10px] ${
                              active ? 'text-white/70' : 'text-[#6B7280]'
                            }`}
                          >
                            {d.day}
                          </span>
                          <span className="block text-xs font-mono mt-0.5 tabular-nums">
                            {d.date}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Clean Time Slot Grid */}
                <div>
                  <span className="block text-xs text-[#8B919E] mb-3">Time Slot</span>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {TIME_SLOTS.map((slot) => {
                      const taken = reservedTimesOnDate.has(slot);
                      const active = selectedTime === slot && !taken;
                      return (
                        <button
                          key={slot}
                          type="button"
                          disabled={taken}
                          onClick={() => setSelectedTime(slot)}
                          className={`py-2.5 px-3 rounded-2xl text-xs font-mono tabular-nums transition-colors ${
                            taken
                              ? 'bg-[#F0F1F4]/60 text-[#B8BDC7] line-through cursor-not-allowed'
                              : active
                                ? 'bg-[#11428C] text-white cursor-pointer'
                                : 'bg-[#F0F1F4] text-[#0D0F14] hover:bg-black/8 cursor-pointer'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Swiss Underline Guest Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                  <div>
                    <label htmlFor="guest-name" className="block text-xs text-[#8B919E] mb-1.5">
                      Your Name
                    </label>
                    <input
                      id="guest-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Rohan Patil"
                      className="w-full py-2.5 text-sm text-[#0D0F14] placeholder:text-[#B8BDC7] bg-transparent border-b border-black/15 focus:border-[#0D0F14] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="guest-phone" className="block text-xs text-[#8B919E] mb-1.5">
                      Mobile Number (+91)
                    </label>
                    <input
                      id="guest-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="97690 00802"
                      className="w-full py-2.5 text-sm font-mono tabular-nums text-[#0D0F14] placeholder:text-[#B8BDC7] bg-transparent border-b border-black/15 focus:border-[#0D0F14] focus:outline-none"
                    />
                  </div>
                </div>

                {errorMsg && (
                  <p role="alert" className="text-xs text-red-700">
                    {errorMsg}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-[#8B919E]">
                    {selectedDateObj.full} at <span className="font-mono text-[#0D0F14]">{selectedTime}</span> ·{' '}
                    {selectedCoachObj ? selectedCoachObj.name : 'Any Coach'}
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-medium text-white bg-[#0D0F14] hover:bg-[#11428C] rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Confirm Reservation</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
