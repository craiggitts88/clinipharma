'use client'

import { motion } from 'framer-motion'
import { IconShieldCheck, IconMedCross, IconUser, IconBuilding } from '@/components/Icons'

const trustItems = [
  {
    Icon: IconShieldCheck,
    label: 'GPhC Registered',
    detail: 'Nigel Williams · GPhC No. 2032938',
  },
  {
    Icon: IconMedCross,
    label: 'NHS Wales Partner',
    detail: 'Common Ailment Service provider',
  },
  {
    Icon: IconUser,
    label: 'Qualified Prescribers',
    detail: 'Pharmacist Independent Prescribers on all sites',
  },
  {
    Icon: IconBuilding,
    label: 'Company Registered',
    detail: 'Reg. No. 03546075 · England & Wales',
  },
]

export default function TrustSection() {
  return (
    <section className="section bg-white" id="about">
      <div className="container">

        {/* Trust grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-gray-100 rounded-2xl overflow-hidden mb-20">
          {trustItems.map((item, i) => (
            <motion.div
              key={item.label}
              className="bg-white p-8 flex flex-col gap-4"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="icon-box icon-box-teal w-11 h-11 rounded-xl">
                <item.Icon size={20} />
              </div>
              <div>
                <p className="font-bold text-deep-navy text-sm mb-1">{item.label}</p>
                <p className="text-gray-400 text-xs leading-relaxed">{item.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mission */}
        <motion.div
          className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <p className="label mb-4">Our Approach</p>
            <div className="divider-teal mb-6" />
            <h2 className="h-display text-4xl lg:text-5xl text-deep-navy mb-6">
              The first port of call —{' '}
              <span className="text-clinic-teal">before the GP</span>
            </h2>
            <p className="text-gray-500 leading-relaxed text-lg">
              CliniPharma is redefining community pharmacy — combining independent
              prescribing, clinical expertise, and accessible care to put patients first.
              We exist so that no one has to suffer at home waiting for a GP appointment
              when treatment is available today.
            </p>
          </div>

          {/* Pillars */}
          <div className="space-y-1">
            {[
              { n: '01', title: 'Come to us first',       body: 'Before the GP, before A&E, before suffering at home.' },
              { n: '02', title: 'Treat today',             body: 'Same-day assessment and prescription — no waiting weeks.' },
              { n: '03', title: 'No referral needed',      body: 'Independent prescribers act without a GP referral.' },
              { n: '04', title: 'NHS & Private pathways',  body: 'Both funded options available at every branch.' },
            ].map((p, i) => (
              <motion.div
                key={p.n}
                className="flex gap-5 p-5 rounded-xl hover:bg-cloud-white transition-colors group"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <span className="text-xs font-bold tracking-widest text-cool-slate mt-1 w-6 shrink-0">{p.n}</span>
                <div>
                  <p className="font-semibold text-deep-navy text-sm mb-1 group-hover:text-clinic-teal transition-colors">{p.title}</p>
                  <p className="text-gray-400 text-sm">{p.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
