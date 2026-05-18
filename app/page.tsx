import Navigation      from '@/components/Navigation'
import HeroSection     from '@/components/sections/HeroSection'
import ConditionSearch from '@/components/sections/ConditionSearch'
import StatsSection    from '@/components/sections/StatsSection'
import PIPSSection     from '@/components/sections/PIPSSection'
import ServicesGrid    from '@/components/sections/ServicesGrid'
import WalkInSection   from '@/components/sections/WalkInSection'
import HowItWorks      from '@/components/sections/HowItWorks'
import BranchFinder    from '@/components/sections/BranchFinder'
import TrustSection    from '@/components/sections/TrustSection'
import Footer          from '@/components/Footer'

export default function HomePage() {
  return (
    <>
      <Navigation />
      <main>
        {/* 1. Hero — full viewport, dark, bold CTA */}
        <HeroSection />

        {/* 2. Symptom / condition quick search */}
        <ConditionSearch />

        {/* 3. Stats — why CliniPharma */}
        <StatsSection />

        {/* 4. PIPS feature section */}
        <PIPSSection />

        {/* 5. Services grid — glassmorphism cards */}
        <ServicesGrid />

        {/* 6. NHS walk-in CAS */}
        <WalkInSection />

        {/* 7. How it works — 3-step flow */}
        <HowItWorks />

        {/* 8. Branch finder */}
        <BranchFinder />

        {/* 9. Trust & accreditation */}
        <TrustSection />
      </main>
      <Footer />
    </>
  )
}
