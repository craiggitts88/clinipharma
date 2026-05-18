'use client'

import { motion } from 'framer-motion'

const pipsConditions = [
  { cat: 'Contraception',   items: ['Contraception', 'Emergency contraception'] },
  { cat: 'Ear',             items: ['Ear canal infection', 'Earwax build-up', 'Middle ear infection'] },
  { cat: 'Respiratory',     items: ['Sinusitis', 'Allergic rhinitis', 'Sore throat / tonsillitis', 'Oral thrush', 'Acute respiratory conditions'] },
  { cat: 'Skin',            items: ['Fungal / candida infections', 'Acne & rosacea', 'Inflammatory skin / psoriasis', 'Dry skin', 'Herpes zoster', 'Impetigo / cellulitis', 'Urticaria / hives / bites'] },
  { cat: 'Urinary Tract',   items: ['Lower UTI', 'Upper UTI (pyelonephritis)'] },
  { cat: 'Other',           items: ['Viral infections', 'Pyrexia (fever)', 'Bacterial conjunctivitis', 'Gout exacerbation', 'Constipation', 'Migraine'] },
]

const benefits = [
  { icon: '⚡', text: 'Same-day assessment & prescription' },
  { icon: '🚫', text: 'No GP referral required' },
  { icon: '🔒', text: 'Private consultation room' },
  { icon: '✓',  text: 'Qualified independent prescribers' },
  { icon: '📋', text: 'Evidence-based clinical treatment' },
  { icon: '📞', text: 'GP notified (unless you opt out)' },
]

export default function PIPSSection() {
  return (
    <section className="relative py-24 bg-near-black overflow-hidden" id="pips">

      {/* Teal accent blob */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-clinic-teal/5 blur-[100px] translate-x-1/2 -translate-y-1/4 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">

        {/* Header */}
        <div className="max-w-3xl mb-14">
          <motion.p
            className="section-label mb-4"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            Flagship Service
          </motion.p>
          <motion.h2
            className="section-heading-light mb-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Pharmacy Independent{' '}
            <span className="text-clinic-teal">Prescribing Service</span>
          </motion.h2>
          <motion.p
            className="text-cool-slate text-lg leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Our qualified Pharmacist Independent Prescribers assess, diagnose, and prescribe
            treatment — all in one appointment, with no GP needed. A full clinical consultation,
            the same standard you'd expect from a doctor's surgery, available at your pharmacy.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-white font-semibold text-lg mb-6">What to expect</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {benefits.map((b) => (
                <div key={b.text} className="flex items-start gap-3">
                  <span className="text-clinic-teal text-lg leading-none mt-0.5">{b.icon}</span>
                  <span className="text-cool-slate text-sm leading-relaxed">{b.text}</span>
                </div>
              ))}
            </div>

            <a
              href="https://nigelwilliamspharmacy.simplybook.it/v2/#book"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-base px-8 py-4"
            >
              Book a PIPS Consultation
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                <path d="M3 8h10M8 3l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </motion.div>

          {/* Conditions grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-white font-semibold text-lg mb-6">Conditions we treat</h3>
            <div className="space-y-4">
              {pipsConditions.map((group, i) => (
                <motion.div
                  key={group.cat}
                  className="glass-card rounded-xl p-4"
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                >
                  <p className="text-xs font-semibold tracking-widest uppercase text-clinic-teal mb-2">
                    {group.cat}
                  </p>
                  <p className="text-cool-slate text-sm leading-relaxed">
                    {group.items.join(' · ')}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Disclaimer */}
        <motion.p
          className="mt-12 text-xs text-cool-slate/60 leading-relaxed max-w-3xl border-t border-white/10 pt-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          All consultations are conducted by qualified Pharmacist Independent Prescribers. Physical
          examination is performed where clinically appropriate with patient consent. Chaperones are
          available on request. Parental consent is obtained for patients under 15. Referral to GP,
          NHS 111, or other services is arranged where clinically indicated.
        </motion.p>
      </div>
    </section>
  )
}
