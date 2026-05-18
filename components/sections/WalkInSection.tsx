'use client'

import { motion } from 'framer-motion'
import { IconCheck, IconArrow } from '@/components/Icons'

const casConditions = [
  'Acne', "Athlete's Foot", 'Backache', 'Conjunctivitis', 'Chicken Pox',
  'Cold Sores', 'Colic', 'Constipation', 'Cuts & Grazes', 'Diarrhoea',
  'Dermatitis', 'Dry Eyes', 'Eye Infection', 'Haemorrhoids', 'Hay Fever',
  'Head Lice', 'Indigestion', 'Ingrown Toenails', 'Mouth Ulcers', 'Nappy Rash',
  'Ringworm', 'Scabies', 'Sore Throat', 'Teething', 'Thread Worms',
  'Thrush', 'Warts & Verrucae',
]

const points = [
  'NHS-funded — free at point of care',
  'No appointment required, no referral needed',
  'Consultation with a qualified pharmacist',
  'Medication supplied on the spot where appropriate',
]

export default function WalkInSection() {
  return (
    <section className="section bg-deep-navy relative overflow-hidden" id="nhs">

      <div className="absolute inset-0 dot-grid-light opacity-30 pointer-events-none" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-clinic-teal/6 blur-[100px] pointer-events-none" />

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-start">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="label mb-4">NHS Wales</p>
            <div className="divider-teal mb-6" />
            <h2 className="h-display text-4xl lg:text-5xl text-white mb-6">
              Walk in.{' '}
              <span className="text-clinic-teal">No appointment</span>{' '}
              needed.
            </h2>
            <p className="text-cool-slate text-lg leading-relaxed mb-8">
              As an NHS Wales Common Ailment Service provider, we treat 27 conditions
              at no cost to the patient. No GP referral, no waiting list — walk in
              to any of our five branches.
            </p>

            <ul className="space-y-3.5 mb-10">
              {points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-sm text-cool-slate">
                  <IconCheck size={16} className="text-clinic-teal mt-0.5 shrink-0" />
                  {p}
                </li>
              ))}
            </ul>

            <a href="#branches" className="btn-teal px-8 py-4 text-base">
              Find your nearest clinic
              <IconArrow size={16} />
            </a>
          </motion.div>

          {/* Right — conditions */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="glass rounded-2xl p-7">
              <div className="flex items-baseline justify-between mb-5">
                <p className="text-white font-bold text-lg">27 conditions covered</p>
                <span className="tag tag-teal">NHS CAS · Wales</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {casConditions.map((c, i) => (
                  <motion.span
                    key={c}
                    className="text-xs font-medium px-3 py-1.5 rounded-full border border-white/10 text-cool-slate bg-white/5 hover:border-clinic-teal/40 hover:text-clinic-teal transition-colors cursor-default"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.02 }}
                  >
                    {c}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
