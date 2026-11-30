export interface FAQEntry {
  question: string;
  answer: string;
}

export interface FAQCategory {
  id: string;
  title: string;
  description: string;
  items: FAQEntry[];
}

export const FAQ_CATEGORIES: FAQCategory[] = [
  {
    id: 'biohazard-procedures',
    title: 'Biohazard Procedures & Safety',
    description:
      'How our IICRC-certified technicians approach sensitive remediation, containment, and verification.',
    items: [
      {
        question: 'What does IICRC certification mean for biohazard and property restoration?',
        answer:
          'The Institute of Inspection, Cleaning and Restoration Certification (IICRC) sets industry standards for safe, methodical remediation. 360 Brokers LLC is IICRC-certified in good standing across eight specialized areas, including Trauma & Crime Scene, Applied Microbial Remediation, Water Damage, Fire & Smoke Damage, Odor Control, Commercial Drying, Applied Structural Drying, and Carpet Cleaning.',
      },
      {
        question: 'Should family members or staff attempt to clean a biohazard scene first?',
        answer:
          'No. Standard household cleaners and consumer protective gear do not adequately address bloodborne pathogens, airborne contaminants, or porous structural materials. Staying out of the affected area protects your health and preserves the scene until trained technicians arrive.',
      },
      {
        question: 'How do you verify that a property is safe to re-enter after remediation?',
        answer:
          'Our teams follow structured containment, removal, cleaning, and EPA-registered disinfection protocols, followed by thorough surface and odor checks. When structural materials such as drywall or subflooring are affected, we address them directly rather than masking odors or surface residue.',
      },
      {
        question: 'Can you remove and legally dispose of regulated biohazardous waste?',
        answer:
          'Yes. Regulated medical and biohazardous waste is packaged, labeled, transported, and disposed of through compliant channels in accordance with applicable federal, state, and local regulations.',
      },
      {
        question: 'Do you handle both residential homes and commercial facilities?',
        answer:
          'Yes. We serve private residences, multi-family properties, offices, retail spaces, industrial facilities, and institutional buildings with equal care and discretion.',
      },
    ],
  },
  {
    id: 'response-times',
    title: 'Response Times & Availability',
    description:
      'Emergency dispatch, 24/7 phone access, and mobilization across local, national, and international locations.',
    items: [
      {
        question: 'Are you really available 24/7 for emergencies?',
        answer:
          'Yes. Our emergency line is answered 24 hours a day, 7 days a week, including weekends and holidays. You can call us immediately or submit our urgent dispatch form for a rapid callback.',
      },
      {
        question: 'How quickly can a remediation team arrive on site?',
        answer:
          'Response times vary depending on your exact location, weather, road conditions, and the scope of the situation. When you call, we give you a clear, honest arrival window right away.',
      },
      {
        question: 'Do you travel outside your immediate local area for restoration work?',
        answer:
          'Yes. While we respond rapidly in our local service area, we also mobilize for larger commercial, multi-site, or specialized projects nationwide across the United States and internationally by request.',
      },
      {
        question: 'When can you begin cleanup after law enforcement or first responders are involved?',
        answer:
          'We can coordinate with you as soon as authorities release the scene. You are welcome to call us beforehand so we can prepare a team and mobilize promptly once clearance is granted.',
      },
    ],
  },
  {
    id: 'discretion-privacy',
    title: 'Discretion, Privacy & Compassion',
    description:
      'Protecting your privacy, dignity, and peace of mind during difficult circumstances.',
    items: [
      {
        question: 'How do you protect client privacy during on-site biohazard cleanup?',
        answer:
          'We prioritize discreet arrivals, respectful communication, and controlled work zones. Our technicians understand that neighbors, tenants, or employees may be nearby, and we conduct every step quietly and professionally.',
      },
      {
        question: 'Do you approach hoarding situations without judgment?',
        answer:
          'Always. Hoarding cleanup often involves deeply personal circumstances. We work patiently alongside homeowners, families, or estate representatives to sort belongings respectfully, clear hazards, and restore safe living conditions.',
      },
      {
        question: 'Is my personal and project information kept confidential?',
        answer:
          'Yes. Client contact details, property records, and brokerage or financing inquiries are treated as strictly confidential and shared only as needed to fulfill your request.',
      },
      {
        question: 'What should I avoid sending through website forms?',
        answer:
          'For your security, please do not include payment card numbers, Social Security numbers, or sensitive medical records in website contact or quote forms.',
      },
    ],
  },
  {
    id: 'insurance-billing-payment',
    title: 'Insurance, Quotes, Billing & Online Payments',
    description:
      'How custom quotes, insurance documentation, and secure invoice payments work.',
    items: [
      {
        question: 'Why are prices not listed on the website?',
        answer:
          'Every situation is different. The scope of biohazard remediation, structural restoration, or commercial brokerage depends on site conditions, materials affected, square footage, and specific client goals. Call us or request a custom quote for a clear assessment.',
      },
      {
        question: 'Does property insurance cover biohazard or restoration services?',
        answer:
          'Many homeowner, commercial property, and casualty policies cover sudden biohazard, trauma, water, or fire events, though coverage varies by policy and carrier. 360 Brokers LLC is not an insurance adjuster, and we cannot guarantee coverage, but we can provide clear documentation to support your claim.',
      },
      {
        question: 'How do I pay an invoice or deposit online?',
        answer:
          'Once you have received an invoice or reference number from our team, visit our Pay Online page, enter your invoice reference and approved dollar amount, and complete checkout securely via Stripe.',
      },
      {
        question: 'Is my card information stored by 360 Brokers LLC?',
        answer:
          'No. Online payments are processed directly by Stripe using encrypted checkout. 360 Brokers LLC never collects or stores your payment card details on our servers.',
      },
      {
        question: 'What is your policy on payment corrections or refunds?',
        answer:
          'If you notice a billing discrepancy or need to discuss an invoice or deposit refund, please contact us promptly by phone or email with your invoice reference number so our team can review it with you. (Note: detailed refund terms are outlined in our Terms of Service, subject to client/legal review.)',
      },
    ],
  },
  {
    id: 'brokerage-financing',
    title: 'Brokerage & Financing Division',
    description:
      'How we broker domestic and international deals and connect clients with lending partners.',
    items: [
      {
        question: 'What types of deals does 360 Brokers LLC broker?',
        answer:
          'We broker a broad range of transactions, including government contracts, real estate and property deals, business acquisitions, and commercial merchandise. If you have a serious transaction outside those categories, reach out—our model is built to evaluate diverse opportunities.',
      },
      {
        question: 'Is 360 Brokers LLC a direct lender?',
        answer:
          'No. 360 Brokers LLC is a brokerage that connects clients with third-party banks and lending partners. All financing is subject to lender approval, underwriting, terms, and eligibility.',
      },
      {
        question: 'What kinds of financing can you help clients explore?',
        answer:
          'Through our network of banks and lending partners, we help connect individuals and businesses seeking auto financing, home financing, personal loans, and business or commercial financing.',
      },
      {
        question: 'Do you work with international clients and overseas transactions?',
        answer:
          'Yes. A core strength of 360 Brokers LLC is our ability to close deals both nationwide across the United States and internationally overseas.',
      },
      {
        question: 'How do I start a brokerage or financing conversation?',
        answer:
          'You can submit a consultation request online or call our team directly. We review your objectives, outline the path forward, and match your request with the appropriate deal partners or lending institutions.',
      },
    ],
  },
];

export const ALL_FAQS: FAQEntry[] = FAQ_CATEGORIES.flatMap((cat) => cat.items);
