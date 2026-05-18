import Logo from './Logo'
import { IconArrow } from './Icons'

const footerNav = {
  Treatments: [
    { label: 'Independent Prescribing (PIPS)', href: '#pips' },
    { label: 'Travel Clinic',                  href: '/services/travel-clinic' },
    { label: 'Weight Management',              href: '/services/weight-management' },
    { label: 'Contraception',                  href: '/services/contraception' },
    { label: 'Smoking Cessation',              href: '/services/smoking-cessation' },
    { label: 'All Services A–Z',               href: '/services' },
  ],
  'NHS Services': [
    { label: 'Common Ailment Service',   href: '#nhs' },
    { label: 'Flu Vaccination',          href: '/services/flu-vaccination' },
    { label: 'Repeat Prescriptions',     href: '/services/repeat-prescriptions' },
    { label: 'Discharge Medicines',      href: '/services/discharge-medicines' },
    { label: 'Smoking Cessation (NHS)',  href: '/services/smoking-cessation' },
  ],
  'Our Clinics': [
    { label: 'Llandeilo',        href: '#branches' },
    { label: 'Tumble',           href: '#branches' },
    { label: 'Cross Hands',      href: '#branches' },
    { label: 'Richmond Terrace', href: '#branches' },
    { label: 'Carmarthen',       href: '#branches' },
  ],
  Information: [
    { label: 'About CliniPharma',  href: '/about' },
    { label: 'Health Advice',      href: '/health' },
    { label: 'Privacy Policy',     href: '/privacy' },
    { label: 'Cookie Policy',      href: '/cookies' },
    { label: 'Terms & Conditions', href: '/terms' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-deep-navy">

      {/* Top border */}
      <div className="h-px bg-gradient-to-r from-transparent via-clinic-teal/30 to-transparent" />

      {/* CTA band */}
      <div className="border-b border-white/8">
        <div className="container py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-white font-bold text-xl mb-1">Ready to be seen today?</p>
            <p className="text-cool-slate text-sm">Walk in or book online at any of our five branches.</p>
          </div>
          <a
            href="https://nigelwilliamspharmacy.simplybook.it/v2/#book"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-teal px-7 py-3.5 shrink-0"
          >
            Book an appointment
            <IconArrow size={15} />
          </a>
        </div>
      </div>

      {/* Main footer */}
      <div className="container py-14">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Logo variant="dark" size="sm" showTagline={false} />
            <p className="text-cool-slate text-sm leading-relaxed mt-5 mb-6 max-w-xs">
              Independent prescribing and clinical pharmacy services across West Wales.
            </p>
            <div className="flex gap-3">
              {[
                {
                  href: 'https://facebook.com/nigelwilliamspharmacy',
                  label: 'Facebook',
                  path: <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" strokeWidth="1.5"/>,
                },
                {
                  href: 'https://instagram.com/nigelwilliamspharmacy',
                  label: 'Instagram',
                  path: <><rect x="2" y="2" width="20" height="20" rx="5" strokeWidth="1.5"/><circle cx="12" cy="12" r="4" strokeWidth="1.5"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/></>,
                },
              ].map(({ href, label, path }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-cool-slate hover:text-clinic-teal hover:border-clinic-teal/30 transition-all"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
                    {path}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {Object.entries(footerNav).map(([group, links]) => (
            <div key={group}>
              <p className="text-white font-semibold text-sm mb-5">{group}</p>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-cool-slate text-sm hover:text-clinic-teal transition-colors leading-relaxed"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Legal */}
      <div className="border-t border-white/6">
        <div className="container py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-cool-slate/50 text-xs">
            © {new Date().getFullYear()} CliniPharma · Nigel Williams Pharmacy Ltd · Company Reg. 03546075
          </p>
          <p className="text-cool-slate/50 text-xs">
            Superintendent Pharmacist: Nigel Williams · GPhC No. 2032938
          </p>
        </div>
      </div>
    </footer>
  )
}
