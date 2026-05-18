import Logo from './Logo'

const footerNav = {
  'Treatments': [
    { label: 'Independent Prescribing (PIPS)', href: '#pips' },
    { label: 'Travel Clinic',                  href: '/services/travel-clinic' },
    { label: 'Weight Management',              href: '/services/weight-management' },
    { label: 'Contraception',                  href: '/services/contraception' },
    { label: 'Smoking Cessation',              href: '/services/smoking-cessation' },
    { label: 'All Services A–Z',               href: '/services' },
  ],
  'NHS Services': [
    { label: 'Common Ailment Service',    href: '#nhs' },
    { label: 'Flu Vaccination',           href: '/services/flu-vaccination' },
    { label: 'Repeat Prescriptions',      href: '/services/repeat-prescriptions' },
    { label: 'Discharge Medicines',       href: '/services/discharge-medicines' },
    { label: 'Smoking Cessation (NHS)',   href: '/services/smoking-cessation' },
  ],
  'Our Clinics': [
    { label: 'Llandeilo',         href: '#branches' },
    { label: 'Tumble',            href: '#branches' },
    { label: 'Cross Hands',       href: '#branches' },
    { label: 'Richmond Terrace',  href: '#branches' },
    { label: 'Carmarthen',        href: '#branches' },
  ],
  'Information': [
    { label: 'About CliniPharma',  href: '/about' },
    { label: 'Health Advice',      href: '/health' },
    { label: 'Privacy Policy',     href: '/privacy' },
    { label: 'Cookie Policy',      href: '/cookies' },
    { label: 'Terms & Conditions', href: '/terms' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-near-black border-t border-white/8">

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <Logo variant="dark" size="sm" showTagline={false} />
            <p className="text-cool-slate text-sm leading-relaxed mt-5 mb-6">
              Independent prescribing and clinical pharmacy services across West Wales.
              Treat today — no GP referral needed.
            </p>
            {/* Social links */}
            <div className="flex gap-3">
              <a
                href="https://facebook.com/nigelwilliamspharmacy"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-white/8 flex items-center justify-center text-cool-slate hover:text-clinic-teal hover:bg-clinic-teal/10 transition-all"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
                </svg>
              </a>
              <a
                href="https://instagram.com/nigelwilliamspharmacy"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-white/8 flex items-center justify-center text-cool-slate hover:text-clinic-teal hover:bg-clinic-teal/10 transition-all"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <rect x="2" y="2" width="20" height="20" rx="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Nav columns */}
          {Object.entries(footerNav).map(([group, links]) => (
            <div key={group}>
              <p className="text-white font-semibold text-sm mb-4">{group}</p>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-cool-slate text-sm hover:text-clinic-teal transition-colors"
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

      {/* Book CTA strip */}
      <div className="border-t border-white/8 bg-deep-navy/40">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-cool-slate text-sm">
            Ready to be seen? Walk in or book online at any of our five branches.
          </p>
          <a
            href="https://nigelwilliamspharmacy.simplybook.it/v2/#book"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-sm px-6 py-2.5 whitespace-nowrap"
          >
            Book an Appointment
          </a>
        </div>
      </div>

      {/* Legal footer */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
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
