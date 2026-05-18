'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

interface Stat {
  value: number
  suffix: string
  label: string
  description: string
}

const stats: Stat[] = [
  {
    value: 5,
    suffix: '',
    label: 'Clinics',
    description: 'Across West Wales — Llandeilo, Tumble, Cross Hands, Richmond Terrace & Carmarthen',
  },
  {
    value: 27,
    suffix: '+',
    label: 'Conditions treated',
    description: 'NHS Common Ailment Service — walk in, no appointment needed',
  },
  {
    value: 0,
    suffix: '',
    label: 'GP referral needed',
    description: 'Our independent prescribers assess, diagnose and prescribe in a single visit',
  },
  {
    value: 1,
    suffix: ' visit',
    label: 'From assessment to prescription',
    description: 'Same-day treatment — no waiting weeks for a GP appointment',
  },
]

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  useEffect(() => {
    if (!inView) return
    const duration = 1400
    const steps = 60
    const increment = value / steps
    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)
    return () => clearInterval(timer)
  }, [inView, value])

  return (
    <span ref={ref}>
      {value === 0 ? 'No' : count}
      {value !== 0 && suffix}
    </span>
  )
}

export default function StatsSection() {
  return (
    <section className="py-20 bg-deep-navy" id="stats">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label mb-3">Why CliniPharma?</p>
          <h2 className="section-heading-light">
            Clinical care,{' '}
            <span className="text-clinic-teal">without the wait</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="glass-card rounded-2xl p-8 text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
            >
              <div className="text-5xl font-bold text-clinic-teal mb-2 tracking-tight">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-white font-semibold text-lg mb-3">{stat.label}</div>
              <p className="text-cool-slate text-sm leading-relaxed">{stat.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
