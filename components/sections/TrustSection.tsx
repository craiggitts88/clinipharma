'use client'

import { motion } from 'framer-motion'

const trustItems = [
  {
    label: 'GPhC Registered',
    detail: 'Nigel Williams · GPhC No. 2032938',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden>
        <path d="M16 3 L29 7 L29 17 Q29 25 16 30 Q3 25 3 17 L3 7 Z" fill="#0A1F3C" stroke="#00C49A" strokeWidth="1.5"/>
        <path d="M10 16l4 4 8-8" stroke="#00C49A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    label: 'NHS Wales Partner',
    detail: 'Common Ailment Service provider',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden>
        <rect x="2" y="2" width="28" height="28" rx="5" fill="#005EB8"/>
        <rect x="13" y="5" width="6" height="22" rx="2" fill="white"/>
        <rect x="5" y="13" width="22" height="6" rx="2" fill="white"/>
      </svg>
    ),
  },
  {
    label: 'Qualified Prescribers',
    detail: 'Pharmacist Independent Prescribers on all sites',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden>
        <circle cx="16" cy="12" r="6" stroke="#00C49A" strokeWidth="2"/>
        <path d="M5 28c0-6.075 4.925-11 11-11s11 4.925 11 11" stroke="#00C49A" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    label: 'Company Registered',
    detail: 'Reg. No. 03546075 · England & Wales',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden>
        <rect x="4" y="8" width="24" height="18" rx="3" stroke="#00C49A" strokeWidth="2"/>
        <path d="M11 8V6a5 5 0 0110 0v2" stroke="#00C49A" strokeWidth="2"/>
        <circle cx="16" cy="17" r="2" fill="#00C49A"/>
      </svg>
    ),
  },
]

export default function TrustSection() {
  return (
    <section className="py-20 bg-cloud-white" id="about">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="section-label mb-3">Accreditation &amp; Trust</p>
          <h2 className="section-heading">
            Clinical expertise you can{' '}
            <span className="text-clinic-teal">count on</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {trustItems.map((item, i) => (
            <motion.div
              key={item.label}
              className="glass-card-light rounded-2xl p-6 flex flex-col items-center text-center gap-4"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              whileHover={{ y: -3 }}
            >
              <div>{item.icon}</div>
              <div>
                <p className="font-bold text-deep-navy text-base mb-1">{item.label}</p>
                <p className="text-cool-slate text-sm">{item.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mission statement banner */}
        <motion.div
          className="relative rounded-3xl bg-deep-navy overflow-hidden p-10 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: 'radial-gradient(circle at 50% 50%, #00C49A 1px, transparent 1px)',
              backgroundSize: '30px 30px',
            }}
          />
          <div className="relative z-10 max-w-3xl mx-auto">
            <p className="section-label mb-4">Our Mission</p>
            <blockquote className="text-2xl sm:text-3xl font-bold text-white leading-snug mb-6">
              "Be the first port of call — before the GP,
              before A&amp;E, before suffering at home."
            </blockquote>
            <p className="text-cool-slate leading-relaxed">
              CliniPharma is redefining community pharmacy — combining independent prescribing,
              clinical expertise, and accessible care to put patients first.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
