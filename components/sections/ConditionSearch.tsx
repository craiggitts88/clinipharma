'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { conditions } from '@/lib/conditions'

const categoryColour: Record<string, string> = {
  'PIPS':    'bg-clinic-teal/15 text-clinic-teal border-clinic-teal/30',
  'NHS CAS': 'bg-blue-500/10 text-blue-400 border-blue-400/30',
  'Both':    'bg-purple-500/10 text-purple-400 border-purple-400/30',
}

export default function ConditionSearch() {
  const [query, setQuery] = useState('')

  const results = useMemo(() => {
    if (!query.trim()) return []
    const q = query.toLowerCase()
    return conditions.filter((c) => c.name.toLowerCase().includes(q)).slice(0, 8)
  }, [query])

  return (
    <section className="relative py-16 bg-cloud-white" id="search">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">

        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label mb-3">Quick Finder</p>
          <h2 className="section-heading mb-2">What are you being treated for?</h2>
          <p className="text-cool-slate text-lg">
            Type your condition or symptom — we'll tell you exactly which service covers it.
          </p>
        </motion.div>

        {/* Search input */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <div className="relative">
            <svg
              className="absolute left-5 top-1/2 -translate-y-1/2 text-cool-slate w-5 h-5"
              fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden
            >
              <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. UTI, earache, hay fever, migraine…"
              className="w-full pl-14 pr-5 py-5 text-lg rounded-2xl border-2 border-deep-navy/10 bg-white shadow-sm focus:outline-none focus:border-clinic-teal focus:ring-4 focus:ring-clinic-teal/10 transition-all placeholder:text-cool-slate/60"
              aria-label="Search conditions"
              aria-autocomplete="list"
              aria-controls="condition-results"
            />
            {query && (
              <button
                className="absolute right-5 top-1/2 -translate-y-1/2 text-cool-slate hover:text-deep-navy"
                onClick={() => setQuery('')}
                aria-label="Clear search"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M15 5L5 15M5 5l10 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
            )}
          </div>

          {/* Results dropdown */}
          <AnimatePresence>
            {results.length > 0 && (
              <motion.ul
                id="condition-results"
                role="listbox"
                className="absolute left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-deep-navy/8 overflow-hidden z-20"
                initial={{ opacity: 0, y: -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.2 }}
              >
                {results.map((c, i) => (
                  <motion.li
                    key={c.name}
                    role="option"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <a
                      href={c.href}
                      className="flex items-center justify-between px-5 py-4 hover:bg-cloud-white transition-colors group"
                      onClick={() => setQuery('')}
                    >
                      <span className="font-medium text-deep-navy group-hover:text-clinic-teal transition-colors">
                        {c.name}
                      </span>
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${categoryColour[c.category]}`}>
                        {c.category === 'Both' ? 'PIPS & NHS' : c.category}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>

          {/* No results */}
          <AnimatePresence>
            {query.trim() && results.length === 0 && (
              <motion.div
                className="absolute left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-deep-navy/8 px-5 py-5 text-center z-20"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <p className="text-cool-slate mb-2">No exact match — speak to our team.</p>
                <a href="#branches" className="text-clinic-teal font-medium hover:underline text-sm">
                  Find your nearest clinic →
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Popular conditions */}
        {!query && (
          <motion.div
            className="mt-6 flex flex-wrap gap-2 justify-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            {['UTI', 'Hay Fever', 'Ear Infection', 'Sore Throat', 'Contraception', 'Acne', 'Migraine', 'Sinusitis'].map((term) => (
              <button
                key={term}
                onClick={() => setQuery(term)}
                className="px-4 py-2 rounded-full text-sm font-medium bg-deep-navy/6 text-deep-navy hover:bg-clinic-teal hover:text-deep-navy transition-all duration-200"
              >
                {term}
              </button>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  )
}
