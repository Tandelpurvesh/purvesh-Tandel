import { useState } from 'react';
import HeroSection from './components/HeroSection';
import CoachesSection from './components/CoachesSection';
import FacilitiesSection from './components/FacilitiesSection';
import MembershipSection from './components/MembershipSection';
import BookingSection, { BookingKind } from './components/BookingSection';
import ReviewsAndLocationSection from './components/ReviewsAndLocationSection';
import { BillingCycle, COACHES, MembershipTier } from './data/gymData';

export default function App() {
  const [activeCoachIndex, setActiveCoachIndex] = useState(0);
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('quarterly');
  const [selectedTierId, setSelectedTierId] = useState<string>('guided-strength');
  const [selectedCoachId, setSelectedCoachId] = useState<string>('kunal');
  const [bookingKind, setBookingKind] = useState<BookingKind>('trial');

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBookTrial = () => {
    setBookingKind('trial');
    scrollToSection('booking');
  };

  const handleHeroSelectCoach = (coachId: string) => {
    const idx = COACHES.findIndex((c) => c.id === coachId);
    if (idx !== -1) {
      setActiveCoachIndex(idx);
    }
    scrollToSection('coaches');
  };

  const handleBookWithCoach = (coachId: string) => {
    setSelectedCoachId(coachId);
    setBookingKind('pt');
    scrollToSection('booking');
  };

  const handleBookFacilityTour = () => {
    setBookingKind('membership');
    scrollToSection('booking');
  };

  const handleSelectMembershipTier = (tier: MembershipTier) => {
    setSelectedTierId(tier.id);
    setBookingKind(tier.id === 'personal-coaching' ? 'pt' : 'membership');
    scrollToSection('booking');
  };

  return (
    <div className="min-h-screen bg-[#F0F1F4] text-[#0D0F14]">
      {/* Bespoke Architectural Folder-Notch Clip Paths (matching reference silhouette geometry) */}
      <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
        <defs>
          {/* Tilted Coach Portrait Silhouette: Top-Right Notch + Complementary Bottom-Left Notch */}
          <clipPath id="coach-notch-clip" clipPathUnits="objectBoundingBox">
            <path d="M 0.08,0 L 0.56,0 C 0.61,0 0.63,0.03 0.66,0.065 C 0.685,0.095 0.71,0.105 0.76,0.105 L 0.92,0.105 C 0.965,0.105 1,0.135 1,0.175 L 1,0.935 C 1,0.972 0.965,1 0.92,1 L 0.44,1 C 0.39,1 0.37,0.97 0.34,0.935 C 0.315,0.905 0.29,0.895 0.24,0.895 L 0.08,0.895 C 0.035,0.895 0,0.865 0,0.825 L 0,0.065 C 0,0.028 0.035,0 0.08,0 Z" />
          </clipPath>

          {/* Facility Card Silhouette: Stepped Top-Right Folder Cutout */}
          <clipPath id="facility-notch-clip" clipPathUnits="objectBoundingBox">
            <path d="M 0.07,0 L 0.62,0 C 0.67,0 0.69,0.025 0.72,0.06 C 0.745,0.09 0.77,0.10 0.82,0.10 L 0.93,0.10 C 0.97,0.10 1,0.13 1,0.17 L 1,0.93 C 1,0.97 0.97,1 0.93,1 L 0.07,1 C 0.03,1 0,0.97 0,0.93 L 0,0.07 C 0,0.03 0.03,0 0.07,0 Z" />
          </clipPath>

          {/* Trust Card Subtle Stepped Silhouette */}
          <clipPath id="trust-notch-clip" clipPathUnits="objectBoundingBox">
            <path d="M 0.05,0 L 0.95,0 C 0.98,0 1,0.035 1,0.08 L 1,0.92 C 1,0.965 0.98,1 0.95,1 L 0.24,1 C 0.20,1 0.185,0.96 0.175,0.86 C 0.165,0.78 0.14,0.76 0.09,0.76 L 0.05,0.76 C 0.02,0.76 0,0.72 0,0.67 L 0,0.08 C 0,0.035 0.02,0 0.05,0 Z" />
          </clipPath>
        </defs>
      </svg>

      <main>
        <HeroSection
          onBookNow={handleBookTrial}
          onSelectCoach={handleHeroSelectCoach}
          onExplorePlans={() => scrollToSection('memberships')}
        />
        <CoachesSection
          activeCoachIndex={activeCoachIndex}
          onChangeCoachIndex={setActiveCoachIndex}
          onBookWithCoach={handleBookWithCoach}
        />
        <FacilitiesSection onBookTour={handleBookFacilityTour} />
        <MembershipSection
          billingCycle={billingCycle}
          onChangeBillingCycle={setBillingCycle}
          selectedTierId={selectedTierId}
          onSelectTier={handleSelectMembershipTier}
        />
        <BookingSection
          bookingKind={bookingKind}
          onChangeBookingKind={setBookingKind}
          selectedCoachId={selectedCoachId}
          onChangeCoachId={setSelectedCoachId}
          selectedTierId={selectedTierId}
          onChangeTierId={setSelectedTierId}
          billingCycle={billingCycle}
        />
        <ReviewsAndLocationSection onBookNow={handleBookTrial} />
      </main>
    </div>
  );
}
