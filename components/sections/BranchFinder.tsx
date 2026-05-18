'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { IconArrow } from '@/components/Icons'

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
  const [filter, setFilter] = useState<string | null>(null)
  const filtered = filter ? branches.filter((b) => b.services.includes(filter)) : branches

  return (
    <section className="section bg-cloud-white" id="branches">
      <div className="container">

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div>
            <p className="label mb-4">Our Clinics</p>
            <div className="divider-teal mb-6" />
            <h2 className="h-display text-4xl lg:text-5xl text-deep-navy">
              Five branches across{' '}
              <span className="text-clinic-teal">West Wales</span>
            </h2>
          </div>
          <p className="text-gray-500 text-sm lg:max-w-xs leading-relaxed">
            Walk in or book online. All branches have private consultation rooms
            and qualified independent prescribers.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => setFilter(null)}
            className={`tag transition-all duration-200 ${filter === null ? 'tag-teal' : 'tag-slate hover:border-clinic-teal/30'}`}
          >
            All branches
          </button>
          {allServices.map((svc) => (
            <button
              key={svc}
              onClick={() => setFilter(filter === svc ? null : svc)}
              className={`tag transition-all duration-200 ${filter === svc ? 'tag-teal' : 'tag-slate hover:border-clinic-teal/30'}`}
            >
              {svc}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((branch) => (
              <motion.div
                key={branch.id}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25 }}
                className="card p-7 flex flex-col gap-5"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-deep-navy text-xl">{branch.name}</h3>
                    <p className="text-gray-400 text-sm mt-0.5">{branch.address}</p>
                  </div>
                  {branch.status === 'coming-soon' ? (
                    <span className="tag tag-slate">Mid 2026</span>
                  ) : (
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-clinic-teal">
                      <span className="w-2 h-2 rounded-full bg-clinic-teal" />
                      Open
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {branch.services.map((svc) => (
                    <span
                      key={svc}
                      className={`tag text-[11px] ${svc === filter ? 'tag-teal' : 'tag-slate'}`}
                    >
                      {svc}
                    </span>
                  ))}
                </div>

                {branch.bookingId ? (
                  <a
                    href={`https://nigelwilliamspharmacy.simplybook.it/v2/#book/location/${branch.bookingId}/`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto btn-teal text-sm px-5 py-2.5 self-start"
                  >
                    Book at {branch.name}
                    <IconArrow size={13} />
                  </a>
                ) : (
                  <span className="mt-auto text-sm text-gray-400 italic">Booking opens mid-2026</span>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
