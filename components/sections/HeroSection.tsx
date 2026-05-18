'use client'

import { motion } from 'framer-motion'

const trustBadges = [
  { label: 'GPhC Registered',   icon: '✓' },
  { label: 'NHS Wales Partner',  icon: '✓' },
  { label: '5 Branches',         icon: '✓' },
  { label: 'Same-Day Treatment', icon: '✓' },
]

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-hero-gradient">

      {/* Grid texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Floating geometric elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Large teal ring top-right */}
        <div className="float-a absolute -top-20 -right-20 w-96 h-96 rounded-full border border-clinic-teal/20 pulse-ring" />
        <div className="float-a absolute -top-10 -right-10 w-72 h-72 rounded-full border border-clinic-teal/10" />

        {/* Shield shape mid-right */}
        <svg className="float-b absolute top-1/4 right-8 lg:right-24 opacity-[0.07] w-48 h-48" viewBox="55 30 152 143" fill="none">
          <path d="M130 38 L198 38 L198 108 Q198 148 130 165 Q62 148 62 108 L62 38 Z" fill="#00C49A"/>
          <rect x="124" y="66" width="13" height="64" rx="3.5" fill="white"/>
          <rect x="98"  y="92" width="64" height="13" rx="3.5" fill="white"/>
        </svg>

        {/* Teal cross bottom-left */}
        <svg className="float-c absolute bottom-32 left-8 lg:left-24 opacity-[0.12] w-24 h-24" viewBox="0 0 60 60" fill="none">
          <rect x="24" y="4"  width="12" height="52" rx="4" fill="#00C49A"/>
          <rect x="4"  y="24" width="52" height="12" rx="4" fill="#00C49A"/>
        </svg>

        {/* Small circle cluster */}
        <div className="float-d absolute top-1/2 left-1/4 w-3 h-3 rounded-full bg-clinic-teal/30" />
        <div className="float-b absolute top-1/3 left-1/3 w-2 h-2 rounded-full bg-clinic-teal/20" />
        <div className="float-a absolute bottom-1/3 right-1/3 w-4 h-4 rounded-full bg-clinic-teal/15" />

        {/* Large blurred blob */}
        <div className="absolute top-1/2 right-0 w-[600px] h-[600px] -translate-y-1/2 translate-x-1/2 rounded-full bg-clinic-teal/5 blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] translate-y-1/2 -translate-x-1/4 rounded-full bg-deep-navy/80 blur-[80px]" />
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-28 pb-20">
        <div className="max-w-3xl">

          {/* Pre-headline label */}
          <motion.p
            className="section-label mb-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Independent Prescribing · Walk-in · Book Online
          </motion.p>

          {/* Main headline */}
          <motion.h1
            className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.05] mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Sick?{' '}
            <span className="text-clinic-teal">Come to us</span>
            <br />
            first.
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            className="text-lg sm:text-xl text-cool-slate leading-relaxed max-w-2xl mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            Get assessed, diagnosed, and prescribed treatment in a single pharmacy
            visit — no GP referral needed. Five clinics across West Wales, open now.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <a
              href="https://nigelwilliamspharmacy.simplybook.it/v2/#book"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-base px-8 py-4"
            >
              Book Appointment
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                <path d="M3 8h10M8 3l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="#branches" className="btn-secondary text-base px-8 py-4">
              Find a Clinic
            </a>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            className="flex flex-wrap gap-x-6 gap-y-3 mt-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            {trustBadges.map((badge) => (
              <div key={badge.label} className="flex items-center gap-2 text-sm text-cool-slate">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-clinic-teal/20 text-clinic-teal text-xs font-bold">
                  {badge.icon}
                </span>
                {badge.label}
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-cool-slate/60"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          className="w-px h-10 bg-gradient-to-b from-cool-slate/40 to-transparent"
          animate={{ scaleY: [1, 0.5, 1], opacity: [0.6, 0.2, 0.6] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>
    </section>
  )
}
