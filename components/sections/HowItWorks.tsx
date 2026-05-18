'use client'

import { motion } from 'framer-motion'

const steps = [
  {
    number: '01',
    title: 'Choose your service',
    description:
      'Browse our services or search your condition. Not sure? Walk in and our team will guide you.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
        <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="2"/>
        <path d="M18 18l5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Book online or walk in',
    description:
      'Book your appointment through SimplyBook.it, or walk straight in to any of our five branches.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
        <rect x="4" y="6" width="20" height="18" rx="3" stroke="currentColor" strokeWidth="2"/>
        <path d="M4 12h20M9 3v6M19 3v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Get treated today',
    description:
      'Your prescriber will assess, diagnose, and prescribe treatment in a single visit. Same day.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
        <path d="M14 4v11M9 10l5 5 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M4 20h20a2 2 0 01-2 4H6a2 2 0 01-2-4z" stroke="currentColor" strokeWidth="2"/>
      </svg>
    ),
  },
]

export default function HowItWorks() {
  return (
    <section className="py-24 bg-cloud-white" id="how-it-works">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="section-label mb-3">How it works</p>
          <h2 className="section-heading">
            Three steps to{' '}
            <span className="text-clinic-teal">same-day treatment</span>
          </h2>
        </motion.div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Connector line — desktop only */}
          <div className="hidden md:block absolute top-14 left-[calc(16.67%+32px)] right-[calc(16.67%+32px)] h-px bg-gradient-to-r from-clinic-teal/30 via-clinic-teal to-clinic-teal/30" />

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              className="relative flex flex-col items-center text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              {/* Step circle */}
              <div className="relative z-10 w-28 h-28 rounded-full bg-deep-navy flex flex-col items-center justify-center mb-8 ring-4 ring-cloud-white">
                <div className="text-clinic-teal mb-1">{step.icon}</div>
                <span className="text-xs font-bold text-cool-slate tracking-widest">{step.number}</span>
              </div>

              <h3 className="font-bold text-deep-navy text-xl mb-3">{step.title}</h3>
              <p className="text-cool-slate text-sm leading-relaxed max-w-xs">{step.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <a
            href="https://nigelwilliamspharmacy.simplybook.it/v2/#book"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-base px-10 py-4 shadow-teal-glow"
          >
            Book your appointment now
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
              <path d="M3 8h10M8 3l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
