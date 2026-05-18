'use client'

import { motion } from 'framer-motion'

const casConditions = [
  'Acne', "Athlete's Foot", 'Backache', 'Conjunctivitis', 'Chicken Pox',
  'Cold Sores', 'Colic', 'Constipation', 'Cuts & Grazes', 'Diarrhoea',
  'Dermatitis', 'Dry Eyes', 'Eye Infection', 'Haemorrhoids', 'Hay Fever',
  'Head Lice', 'Indigestion', 'Ingrown Toenails', 'Mouth Ulcers', 'Nappy Rash',
  'Ringworm', 'Scabies', 'Sore Throat', 'Teething', 'Thread Worms',
  'Thrush', 'Warts & Verrucae',
]

export default function WalkInSection() {
  return (
    <section className="py-24 bg-deep-navy relative overflow-hidden" id="nhs">

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">

        <div className="grid lg:grid-cols-2 gap-14 items-start">

          {/* Left — copy */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="section-label mb-4">NHS Wales</p>
            <h2 className="section-heading-light mb-5">
              Walk-in treatment —{' '}
              <span className="text-clinic-teal">no appointment needed</span>
            </h2>
            <p className="text-cool-slate text-lg leading-relaxed mb-8">
              As an NHS Wales Common Ailment Service provider, we can treat 27 conditions
              for free — no GP referral, no waiting list. Just walk in.
            </p>

            <div className="space-y-4 mb-10">
              {[
                { icon: '🏥', text: 'NHS-funded — free at point of care' },
                { icon: '🚶', text: 'No appointment required — just walk in' },
                { icon: '💬', text: 'Consultation with a qualified pharmacist' },
                { icon: '💊', text: 'Medication supplied on the spot if appropriate' },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-4">
                  <span className="text-xl">{item.icon}</span>
                  <span className="text-white text-sm font-medium">{item.text}</span>
                </div>
              ))}
            </div>

            <a href="#branches" className="btn-primary text-base px-8 py-4">
              Find your clinic
            </a>
          </motion.div>

          {/* Right — conditions grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="glass-card rounded-2xl p-7">
              <p className="text-white font-semibold mb-1">27 conditions covered</p>
              <p className="text-cool-slate text-sm mb-5">NHS Common Ailment Service — Wales</p>
              <div className="flex flex-wrap gap-2">
                {casConditions.map((c, i) => (
                  <motion.span
                    key={c}
                    className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/8 text-cool-slate border border-white/10 hover:border-clinic-teal/40 hover:text-clinic-teal transition-colors cursor-default"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.025 }}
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
