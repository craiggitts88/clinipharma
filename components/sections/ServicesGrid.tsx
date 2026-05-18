'use client'

import { motion } from 'framer-motion'

interface Service {
  icon: string
  title: string
  description: string
  tag: 'Private' | 'NHS' | 'Both'
  href: string
}

const services: Service[] = [
  {
    icon: '💊',
    title: 'Independent Prescribing',
    description: 'Assessed, diagnosed and prescribed in one visit. No GP needed.',
    tag: 'Private',
    href: '#pips',
  },
  {
    icon: '✈️',
    title: 'Travel Clinic',
    description: 'Travel vaccinations, pre-trip health assessment and competitive pricing.',
    tag: 'Private',
    href: '/services/travel-clinic',
  },
  {
    icon: '⚖️',
    title: 'Weight Management',
    description: 'GLP-1 / modern weight loss drugs with full consultation and prescribing.',
    tag: 'Private',
    href: '/services/weight-management',
  },
  {
    icon: '🚭',
    title: 'Smoking Cessation',
    description: '12-week stop smoking programme with NRT or Varenicline. NHS & private.',
    tag: 'Both',
    href: '/services/smoking-cessation',
  },
  {
    icon: '🌸',
    title: 'Contraception & Sexual Health',
    description: 'Contraception consultations and emergency hormonal contraception.',
    tag: 'Private',
    href: '/services/contraception',
  },
  {
    icon: '🩺',
    title: 'Common Ailments (Walk-in)',
    description: 'NHS-funded treatment for 27 conditions. No appointment needed.',
    tag: 'NHS',
    href: '#nhs',
  },
  {
    icon: '📦',
    title: 'Med Pack Pouches',
    description: '28-day medication pouches for those who need medication organisation support.',
    tag: 'Private',
    href: '/services/med-packs',
  },
  {
    icon: '🚗',
    title: 'Prescription Delivery',
    description: 'Home delivery for those who can\'t attend in person. Local areas.',
    tag: 'Private',
    href: '/services/delivery',
  },
  {
    icon: '💉',
    title: 'Flu Vaccination',
    description: 'NHS seasonal flu vaccination at all branches.',
    tag: 'NHS',
    href: '/services/flu-vaccination',
  },
]

const tagStyle: Record<string, string> = {
  Private: 'bg-clinic-teal/10 text-clinic-teal border-clinic-teal/20',
  NHS:     'bg-blue-500/10 text-blue-400 border-blue-500/20',
  Both:    'bg-purple-500/10 text-purple-400 border-purple-500/20',
}

export default function ServicesGrid() {
  return (
    <section className="py-24 bg-cloud-white" id="services">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="section-label mb-3">Our Services</p>
          <h2 className="section-heading mb-4">
            Treatments &amp;{' '}
            <span className="text-clinic-teal">Clinical Services</span>
          </h2>
          <p className="text-cool-slate text-lg max-w-2xl mx-auto">
            From independent prescribing to travel clinics — all under one roof, NHS and private.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => (
            <motion.a
              key={service.title}
              href={service.href}
              className="group relative bg-white rounded-2xl p-6 border border-deep-navy/8 shadow-sm hover:shadow-xl hover:border-clinic-teal/30 transition-all duration-300 block"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              whileHover={{ y: -4 }}
            >
              {/* Teal hover overlay */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-clinic-teal/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <span className="text-3xl">{service.icon}</span>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${tagStyle[service.tag]}`}>
                    {service.tag}
                  </span>
                </div>
                <h3 className="font-bold text-deep-navy text-lg mb-2 group-hover:text-clinic-teal transition-colors">
                  {service.title}
                </h3>
                <p className="text-cool-slate text-sm leading-relaxed">{service.description}</p>

                <div className="mt-4 flex items-center gap-1 text-clinic-teal text-sm font-medium opacity-0 group-hover:opacity-100 translate-x-0 group-hover:translate-x-1 transition-all duration-300">
                  Learn more
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                    <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <a href="/services" className="btn-secondary border-deep-navy/20 text-deep-navy hover:border-clinic-teal hover:text-clinic-teal text-sm px-6 py-3">
            View all services A–Z
          </a>
        </motion.div>
      </div>
    </section>
  )
}
