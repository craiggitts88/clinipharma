'use client'

import { motion } from 'framer-motion'
import { IconArrow } from '@/components/Icons'

const steps = [
  {
    n: '01',
    title: 'Choose your service',
    body: 'Browse our treatments or search your condition. If you\'re unsure, walk in and our team will guide you to the right service.',
  },
  {
    n: '02',
    title: 'Book online or walk in',
    body: 'Book via our online system in seconds, or simply walk into any of our five branches across West Wales — no appointment required for many services.',
  },
  {
    n: '03',
    title: 'Treated today',
    body: 'Your prescriber assesses, diagnoses and prescribes in a single consultation. Same-day treatment, no follow-up GP visit required.',
  },
]

export default function HowItWorks() {
  return (
    <section className="section bg-white" id="how-it-works">
      <div className="container">

        <div className="max-w-2xl mb-16">
          <p className="label mb-4">How it works</p>
          <div className="divider-teal mb-6" />
          <h2 className="h-display text-4xl lg:text-5xl text-deep-navy">
            From concern to treatment —{' '}
            <span className="text-clinic-teal">in one visit</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 relative">

          {/* Connecting rule — desktop */}
          <div className="hidden md:block absolute top-10 left-[calc(16.67%+24px)] right-[calc(16.67%+24px)] h-px bg-gray-100" />

          {steps.map((step, i) => (
            <motion.div
              key={step.n}
              className="relative pt-0"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              {/* Step number */}
              <div className="relative z-10 flex items-center justify-center w-20 h-20 rounded-full border-2 border-gray-100 bg-white mb-8">
                <span className="text-xs font-bold tracking-[0.15em] text-cool-slate">{step.n}</span>
                {/* Teal dot at top */}
                <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-clinic-teal ring-4 ring-white" />
              </div>

              <div className={`${i < steps.length - 1 ? 'md:pr-12' : ''}`}>
                <h3 className="font-bold text-deep-navy text-xl mb-3">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.body}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="mt-16 pt-12 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <div>
            <p className="font-bold text-deep-navy text-xl">Ready to be seen today?</p>
            <p className="text-gray-500 text-sm mt-1">Walk in or book at any of our five West Wales branches.</p>
          </div>
          <a
            href="https://nigelwilliamspharmacy.simplybook.it/v2/#book"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-teal text-base px-10 py-4 shrink-0"
          >
            Book an appointment
            <IconArrow size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
