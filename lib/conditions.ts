export type ConditionCategory = 'PIPS' | 'NHS CAS' | 'Both'

export interface Condition {
  name: string
  category: ConditionCategory
  href: string
}

export const conditions: Condition[] = [
  // PIPS conditions
  { name: 'Acne & Rosacea',                  category: 'Both',    href: '#pips' },
  { name: 'Acute Respiratory Conditions',    category: 'PIPS',    href: '#pips' },
  { name: 'Allergic Rhinitis',               category: 'PIPS',    href: '#pips' },
  { name: 'Bacterial Conjunctivitis',        category: 'PIPS',    href: '#pips' },
  { name: 'Constipation',                    category: 'Both',    href: '#pips' },
  { name: 'Contraception',                   category: 'PIPS',    href: '#pips' },
  { name: 'Ear Canal Infection',             category: 'PIPS',    href: '#pips' },
  { name: 'Earwax Build-up',                 category: 'PIPS',    href: '#pips' },
  { name: 'Emergency Contraception',         category: 'PIPS',    href: '#pips' },
  { name: 'Fungal / Candida Infections',     category: 'PIPS',    href: '#pips' },
  { name: 'Gout Exacerbation',               category: 'PIPS',    href: '#pips' },
  { name: 'Herpes Zoster (Shingles)',        category: 'PIPS',    href: '#pips' },
  { name: 'Impetigo / Cellulitis',           category: 'PIPS',    href: '#pips' },
  { name: 'Inflammatory Skin / Psoriasis',   category: 'PIPS',    href: '#pips' },
  { name: 'Lower UTI',                       category: 'PIPS',    href: '#pips' },
  { name: 'Migraine',                        category: 'PIPS',    href: '#pips' },
  { name: 'Middle Ear Infection',            category: 'PIPS',    href: '#pips' },
  { name: 'Oral Thrush',                     category: 'PIPS',    href: '#pips' },
  { name: 'Pyrexia (Fever)',                 category: 'PIPS',    href: '#pips' },
  { name: 'Sinusitis',                       category: 'PIPS',    href: '#pips' },
  { name: 'Sore Throat / Tonsillitis',       category: 'Both',    href: '#pips' },
  { name: 'Upper UTI (Pyelonephritis)',      category: 'PIPS',    href: '#pips' },
  { name: 'Urticaria / Hives / Bites',       category: 'PIPS',    href: '#pips' },
  { name: 'Viral Infections',                category: 'PIPS',    href: '#pips' },
  // NHS CAS only
  { name: "Athlete's Foot",                  category: 'NHS CAS', href: '#nhs' },
  { name: 'Backache',                        category: 'NHS CAS', href: '#nhs' },
  { name: 'Chicken Pox',                     category: 'NHS CAS', href: '#nhs' },
  { name: 'Cold Sores',                      category: 'NHS CAS', href: '#nhs' },
  { name: 'Colic',                           category: 'NHS CAS', href: '#nhs' },
  { name: 'Cuts and Grazes',                 category: 'NHS CAS', href: '#nhs' },
  { name: 'Dermatitis',                      category: 'NHS CAS', href: '#nhs' },
  { name: 'Diarrhoea',                       category: 'NHS CAS', href: '#nhs' },
  { name: 'Dry Eyes',                        category: 'NHS CAS', href: '#nhs' },
  { name: 'Dry Skin',                        category: 'NHS CAS', href: '#nhs' },
  { name: 'Eye Infection',                   category: 'NHS CAS', href: '#nhs' },
  { name: 'Haemorrhoids',                    category: 'NHS CAS', href: '#nhs' },
  { name: 'Hay Fever',                       category: 'NHS CAS', href: '#nhs' },
  { name: 'Head Lice',                       category: 'NHS CAS', href: '#nhs' },
  { name: 'Indigestion',                     category: 'NHS CAS', href: '#nhs' },
  { name: 'Ingrown Toenails',                category: 'NHS CAS', href: '#nhs' },
  { name: 'Mouth Ulcers',                    category: 'NHS CAS', href: '#nhs' },
  { name: 'Nappy Rash',                      category: 'NHS CAS', href: '#nhs' },
  { name: 'Ringworm',                        category: 'NHS CAS', href: '#nhs' },
  { name: 'Scabies',                         category: 'NHS CAS', href: '#nhs' },
  { name: 'Teething',                        category: 'NHS CAS', href: '#nhs' },
  { name: 'Thread Worms',                    category: 'NHS CAS', href: '#nhs' },
  { name: 'Thrush',                          category: 'Both',    href: '#nhs' },
  { name: 'Warts and Verrucae',             category: 'NHS CAS', href: '#nhs' },
]
