'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

interface Stat {
  prefix?: string
  value: number | null
  suffix: string
  label: string
  sub: string
}

const stats: Stat[] = [
  {
    value: 5,
    suffix: '',
    label: 'branches',
    sub: 'Across West Wales',
  },
  {
    value: 27,
    suffix: '+',
    label: 'conditions treated',
    sub: 'NHS Common Ailment Service',
  },
  {
    prefix: 'No',
    value: null,
    suffix: '',
    label: 'GP referral needed',
    sub: 'Independent prescribers on staff',
  },
  {
    value: 1,
    suffix: ' visit',
    label: 'assessment to prescription',
    sub: 'Same-day clinical treatment',
  },
]

function Counter({ value, suffix, prefix }: { value: number | null; suffix: string; prefix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  useEffect(() => {
    if (!inView || value === null) return
    const steps = 50
    const inc = value / steps
    let cur = 0
    const t = setInterval(() => {
      cur += inc
      if (cur >= value) { setCount(value); clearInterval(t) }
      else setCount(Math.floor(cur))
    }, 900 / steps)
    return () => clearInterval(t)
  }, [inView, value])

  if (prefix) return <span ref={ref}>{prefix}</span>
  return <span ref={ref}>{count}{suffix}</span>
}

export default function StatsSection() {
  return (
    <section className="py-0 bg-white" id="stats">
      {/* Top border accent */}
      <div className="h-px bg-gradient-to-r from-transparent via-clinic-teal/40 to-transparent" />

      <div className="container">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              className={`py-12 px-8 text-center ${i < stats.length - 1 ? 'border-r border-gray-100 last:border-r-0' : ''}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="text-4xl lg:text-5xl font-bold text-deep-navy tracking-tight mb-2 tabular-nums">
                <Counter value={s.value} suffix={s.suffix} prefix={s.prefix} />
              </div>
              <div className="text-sm font-semibold text-deep-navy mb-1 capitalize">{s.label}</div>
              <div className="text-xs text-cool-slate">{s.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="h-px bg-gradient-to-r from-transparent via-gray-100 to-transparent" />
    </section>
  )
}
