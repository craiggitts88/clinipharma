'use client'

import { motion } from 'framer-motion'
import {
  IconRx, IconGlobe, IconScale, IconLung, IconContraception,
  IconStethoscope, IconPillOrganiser, IconDelivery, IconSyringe, IconArrow,
} from '@/components/Icons'

interface Service {
  Icon: React.ComponentType<{ size?: number; className?: string }>
  title: string
  description: string
  tag: 'Private' | 'NHS' | 'Both'
  href: string
}

const services: Service[] = [
  {
    Icon: IconRx,
    title: 'Independent Prescribing',
    description: 'Assessed, diagnosed and prescribed in one visit. No GP needed.',
    tag: 'Private',
    href: '#pips',
  },
  {
    Icon: IconGlobe,
    title: 'Travel Clinic',
    description: 'Travel vaccinations, pre-trip health assessment and competitive pricing.',
    tag: 'Private',
    href: '/services/travel-clinic',
  },
  {
    Icon: IconScale,
    title: 'Weight Management',
    description: 'GLP-1 prescribing with full consultation. Personalised weight loss support.',
    tag: 'Private',
    href: '/services/weight-management',
  },
  {
    Icon: IconLung,
    title: 'Smoking Cessation',
    description: '12-week programme with NRT or Varenicline. Available NHS and private.',
    tag: 'Both',
    href: '/services/smoking-cessation',
  },
  {
    Icon: IconContraception,
    title: 'Contraception & Sexual Health',
    description: 'Contraception consultations and emergency hormonal contraception.',
    tag: 'Private',
    href: '/services/contraception',
  },
  {
    Icon: IconStethoscope,
    title: 'Common Ailments (Walk-in)',
    description: 'NHS-funded treatment for 27 conditions. No appointment necessary.',
    tag: 'NHS',
    href: '#nhs',
  },
  {
    Icon: IconPillOrganiser,
    title: 'Med Pack Pouches',
    description: '28-day medication pouches for simplified medication management.',
    tag: 'Private',
    href: '/services/med-packs',
  },
  {
    Icon: IconDelivery,
    title: 'Prescription Delivery',
    description: 'Home delivery of prescriptions for patients unable to attend in person.',
    tag: 'Private',
    href: '/services/delivery',
  },
  {
    Icon: IconSyringe,
    title: 'Flu Vaccination',
    description: 'NHS seasonal flu vaccination programme at all five branches.',
    tag: 'NHS',
    href: '/services/flu-vaccination',
  },
]

const tagStyle: Record<string, string> = {
  Private: 'tag-teal',
  NHS:     'tag-blue',
  Both:    'tag-slate',
}

export default function ServicesGrid() {
  return (
    <section className="section bg-cloud-white" id="services">
      <div className="container">

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <div>
            <p className="label mb-4">Our Services</p>
            <div className="divider-teal mb-6" />
            <h2 className="h-display text-4xl lg:text-5xl text-deep-navy">
              Treatments &amp;{' '}
              <span className="text-clinic-teal">Clinical Services</span>
            </h2>
          </div>
          <p className="text-gray-500 text-base lg:max-w-sm lg:text-right leading-relaxed">
            Comprehensive clinical services, NHS and private,
            all available under one roof.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((svc, i) => (
            <motion.a
              key={svc.title}
              href={svc.href}
              className="card p-7 block group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
            >
              <div className="flex items-start justify-between mb-5">
                <div className="icon-box icon-box-teal">
                  <svc.Icon size={22} />
                </div>
                <span className={`tag ${tagStyle[svc.tag]}`}>
                  {svc.tag === 'Both' ? 'NHS & Private' : svc.tag}
                </span>
              </div>

              <h3 className="font-bold text-deep-navy text-lg mb-2 group-hover:text-clinic-teal transition-colors duration-200">
                {svc.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-5">
                {svc.description}
              </p>

              <div className="flex items-center gap-1.5 text-xs font-semibold text-clinic-teal opacity-0 group-hover:opacity-100 transition-all duration-200 -translate-x-1 group-hover:translate-x-0">
                Find out more
                <IconArrow size={12} />
              </div>
            </motion.a>
          ))}
        </div>

        <div className="text-center mt-10">
          <a href="/services" className="btn-outline-light text-sm px-7 py-3">
            View all services A–Z
          </a>
        </div>
      </div>
    </section>
  )
}
