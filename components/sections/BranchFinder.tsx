'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Branch {
  id: number
  name: string
  address: string
  bookingId: number | null
  status: 'active' | 'coming-soon'
  services: string[]
}

const branches: Branch[] = [
  {
    id: 1,
    name: 'Llandeilo',
    address: 'Llandeilo, Carmarthenshire, SA19',
    bookingId: 1,
    status: 'active',
    services: ['PIPS', 'NHS CAS', 'Travel Clinic', 'Dispensing'],
  },
  {
    id: 2,
    name: 'Tumble',
    address: 'Tumble, Carmarthenshire, SA14',
    bookingId: 2,
    status: 'active',
    services: ['PIPS', 'NHS CAS', 'Dispensing'],
  },
  {
    id: 3,
    name: 'Cross Hands',
    address: 'Cross Hands, Carmarthenshire, SA14',
    bookingId: 3,
    status: 'active',
    services: ['PIPS', 'NHS CAS', 'Travel Clinic', 'Weight Management', 'Dispensing'],
  },
  {
    id: 4,
    name: 'Carmarthen',
    address: 'Carmarthen, Carmarthenshire, SA31',
    bookingId: null,
    status: 'coming-soon',
    services: ['PIPS', 'NHS CAS', 'Travel Clinic', 'Dispensing'],
  },
  {
    id: 5,
    name: 'Richmond Terrace',
    address: 'Richmond Terrace, Carmarthen, SA31',
    bookingId: 5,
    status: 'active',
    services: ['PIPS', 'NHS CAS', 'Dispensing'],
  },
]

const allServices = ['PIPS', 'NHS CAS', 'Travel Clinic', 'Weight Management', 'Dispensing']

export default function BranchFinder() {
  const [activeFilter, setActiveFilter] = useState<string | null>(null)

  const filtered = activeFilter
    ? branches.filter((b) => b.services.includes(activeFilter))
    : branches

  return (
    <section className="py-24 bg-near-black relative overflow-hidden" id="branches">

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-deep-navy/80 blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">

        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="section-label mb-3">Our Clinics</p>
          <h2 className="section-heading-light mb-4">
            Five branches across{' '}
            <span className="text-clinic-teal">West Wales</span>
          </h2>
          <p className="text-cool-slate text-lg">
            Walk in or book online at any of our locations.
          </p>
        </motion.div>

        {/* Service filters */}
        <motion.div
          className="flex flex-wrap gap-2 justify-center mb-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <button
            onClick={() => setActiveFilter(null)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
              activeFilter === null
                ? 'bg-clinic-teal text-deep-navy'
                : 'bg-white/8 text-cool-slate border border-white/10 hover:border-clinic-teal/40'
            }`}
          >
            All branches
          </button>
          {allServices.map((svc) => (
            <button
              key={svc}
              onClick={() => setActiveFilter(activeFilter === svc ? null : svc)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeFilter === svc
                  ? 'bg-clinic-teal text-deep-navy'
                  : 'bg-white/8 text-cool-slate border border-white/10 hover:border-clinic-teal/40'
              }`}
            >
              {svc}
            </button>
          ))}
        </motion.div>

        {/* Branch cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((branch) => (
              <motion.div
                key={branch.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="glass-card rounded-2xl p-6 flex flex-col gap-4"
              >
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-white font-bold text-xl">{branch.name}</h3>
                    <p className="text-cool-slate text-sm mt-1">{branch.address}</p>
                  </div>
                  {branch.status === 'coming-soon' ? (
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 whitespace-nowrap">
                      Mid 2026
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-clinic-teal">
                      <span className="w-2 h-2 rounded-full bg-clinic-teal animate-pulse" />
                      Open
                    </span>
                  )}
                </div>

                {/* Services */}
                <div className="flex flex-wrap gap-1.5">
                  {branch.services.map((svc) => (
                    <span
                      key={svc}
                      className={`text-xs px-2.5 py-1 rounded-full border ${
                        svc === activeFilter
                          ? 'bg-clinic-teal/20 text-clinic-teal border-clinic-teal/40'
                          : 'bg-white/5 text-cool-slate border-white/10'
                      }`}
                    >
                      {svc}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                {branch.bookingId ? (
                  <a
                    href={`https://nigelwilliamspharmacy.simplybook.it/v2/#book/location/${branch.bookingId}/`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto btn-primary text-sm px-5 py-2.5 self-start"
                  >
                    Book at {branch.name}
                  </a>
                ) : (
                  <span className="mt-auto text-sm text-cool-slate/60 italic">
                    Booking opens mid-2026
                  </span>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
