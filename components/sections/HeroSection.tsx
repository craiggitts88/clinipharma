'use client'

import { motion } from 'framer-motion'
import { IconShieldCheck, IconCalendar, IconMedCross } from '@/components/Icons'

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-deep-navy">

      {/* Subtle dot grid */}
      <div className="absolute inset-0 dot-grid-light opacity-40 pointer-events-none" />

      {/* Teal ambient glow — right */}
      <div className="absolute top-1/3 right-0 w-[700px] h-[700px] rounded-full bg-clinic-teal/8 blur-[130px] pointer-events-none translate-x-1/3" />

      {/* Large background shield — decorative, subtle */}
      <div className="float-subtle absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/4 opacity-[0.04] pointer-events-none select-none hidden lg:block">
        <svg viewBox="55 30 152 143" width="600" height="566" fill="#00C49A">
          <path d="M130 38 L198 38 L198 108 Q198 148 130 165 Q62 148 62 108 L62 38 Z"/>
        </svg>
      </div>

      {/* Thin teal accent line — left edge */}
      <div className="absolute left-0 top-1/4 bottom-1/4 w-px bg-gradient-to-b from-transparent via-clinic-teal/40 to-transparent" />

      <div className="relative z-10 container pt-32 pb-24">
        <div className="max-w-3xl">

          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
          >
            {/* Pre-label */}
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-8">
              <div className="w-8 h-px bg-clinic-teal" />
              <span className="label">Independent Prescribing · West Wales</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              className="h-display text-[3.5rem] sm:text-[4.5rem] lg:text-[5.5rem] text-white mb-7"
            >
              Sick?{' '}
              <span className="text-clinic-teal">Come to us</span>
              {' '}first.
            </motion.h1>

            {/* Sub-copy */}
            <motion.p
              variants={fadeUp}
              className="text-lg sm:text-xl text-cool-slate leading-relaxed max-w-xl mb-10"
            >
              Assessed, diagnosed and prescribed in a single pharmacy visit —
              no GP referral required. Five clinics across West Wales, open now.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 mb-16">
              <a
                href="https://nigelwilliamspharmacy.simplybook.it/v2/#book"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-teal text-base px-8 py-4"
              >
                Book an appointment
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                  <path d="M3 8h10M8 3l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a href="#services" className="btn-outline-dark text-base px-8 py-4">
                Explore services
              </a>
            </motion.div>

            {/* Trust strip */}
            <motion.div
              variants={fadeUp}
              className="flex flex-wrap gap-6 pt-8 border-t border-white/10"
            >
              {[
                { Icon: IconShieldCheck, text: 'GPhC Registered' },
                { Icon: IconMedCross,    text: 'NHS Wales Partner' },
                { Icon: IconCalendar,    text: 'Same-Day Treatment' },
              ].map(({ Icon, text }) => (
                <div key={text} className="flex items-center gap-2.5 text-sm text-cool-slate">
                  <Icon size={16} className="text-clinic-teal" />
                  {text}
                </div>
              ))}
              <div className="flex items-center gap-2.5 text-sm text-cool-slate">
                <span className="w-4 h-4 flex items-center justify-center rounded-full bg-clinic-teal/20">
                  <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden>
                    <circle cx="4" cy="4" r="3" fill="#00C49A"/>
                  </svg>
                </span>
                5 branches open
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-deep-navy to-transparent pointer-events-none" />
    </section>
  )
}
