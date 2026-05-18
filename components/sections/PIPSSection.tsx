'use client'

import { motion } from 'framer-motion'
import { IconCheck, IconArrow } from '@/components/Icons'

const pipsConditions = [
  { cat: 'Contraception',    items: ['Contraception', 'Emergency contraception'] },
  { cat: 'Ear',              items: ['Ear canal infection', 'Earwax build-up', 'Middle ear infection'] },
  { cat: 'Respiratory',      items: ['Sinusitis', 'Allergic rhinitis', 'Sore throat', 'Oral thrush', 'Acute respiratory conditions'] },
  { cat: 'Skin',             items: ['Fungal infections', 'Acne & rosacea', 'Psoriasis (topical)', 'Herpes zoster', 'Impetigo', 'Urticaria / hives'] },
  { cat: 'Urinary Tract',    items: ['Lower UTI', 'Upper UTI (pyelonephritis)'] },
  { cat: 'Other',            items: ['Viral infections', 'Fever', 'Bacterial conjunctivitis', 'Gout', 'Constipation', 'Migraine'] },
]

const benefits = [
  'Same-day assessment and prescription',
  'No GP appointment or referral required',
  'Private consultation room at every branch',
  'Qualified Pharmacist Independent Prescribers',
  'Evidence-based, clinically appropriate treatment',
  'GP notified of consultation (opt-out available)',
  'Referral arranged where clinically indicated',
  'Chaperone available on request',
]

export default function PIPSSection() {
  return (
    <section className="section bg-white relative overflow-hidden" id="pips">

      {/* Subtle dot grid */}
      <div className="absolute inset-0 dot-grid opacity-60 pointer-events-none" />

      <div className="container relative z-10">

        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="label mb-4">Flagship Service</p>
            <div className="divider-teal mb-6" />
            <h2 className="h-display text-4xl lg:text-5xl text-deep-navy mb-6">
              Pharmacy Independent<br/>
              <span className="text-clinic-teal">Prescribing Service</span>
            </h2>
            <p className="text-lg text-gray-500 leading-relaxed mb-8">
              Our qualified Pharmacist Independent Prescribers assess, diagnose, and
              prescribe treatment in a single appointment. The same clinical standard
              you'd expect from a doctor's surgery — at your local pharmacy.
            </p>

            <ul className="space-y-3 mb-10">
              {benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm text-gray-600">
                  <IconCheck size={16} className="text-clinic-teal mt-0.5 shrink-0" />
                  {b}
                </li>
              ))}
            </ul>

            <a
              href="https://nigelwilliamspharmacy.simplybook.it/v2/#book"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-teal px-8 py-4 text-base"
            >
              Book a PIPS consultation
              <IconArrow size={16} />
            </a>
          </motion.div>

          {/* Conditions panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="space-y-3"
          >
            <div className="bg-deep-navy rounded-2xl p-6 mb-6">
              <p className="text-white font-semibold text-lg mb-1">Conditions we treat</p>
              <p className="text-cool-slate text-sm">
                Assessed and prescribed in a single visit. No GP required.
              </p>
            </div>

            {pipsConditions.map((group, i) => (
              <motion.div
                key={group.cat}
                className="bg-gray-50 rounded-xl px-5 py-4 border border-gray-100"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                <p className="text-xs font-semibold tracking-widest uppercase text-clinic-teal mb-2">
                  {group.cat}
                </p>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {group.items.join(' · ')}
                </p>
              </motion.div>
            ))}

            {/* Disclaimer */}
            <p className="text-xs text-gray-400 leading-relaxed pt-2">
              All consultations conducted by qualified Pharmacist Independent Prescribers.
              Physical examination where clinically appropriate, with patient consent.
              Parental consent obtained for patients under 15.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
