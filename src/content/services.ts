export type ServicePillar =
  | 'Financing Solutions'
  | 'Payment Services'
  | 'Auto Sales & Rentals'
  | 'Corporate Deal Brokering';

export interface ServiceProcessStep {
  title: string;
  description: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface FinanceService {
  pillar: ServicePillar;
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  metaDescription: string;
  imageSlot: string;
  imageSrc: string;
  imageAlt: string;
  heroPromise: string;
  overviewParagraphs: string[];
  offers: string[];
  process: ServiceProcessStep[];
  whoItsFor: string[];
  faqs: ServiceFAQ[];
  relatedSlugs: string[];
}

export const SERVICE_PILLARS: ServicePillar[] = [
  'Financing Solutions',
  'Payment Services',
  'Auto Sales & Rentals',
  'Corporate Deal Brokering',
];

export const SERVICES: FinanceService[] = [
  {
    pillar: 'Financing Solutions',
    slug: 'auto-financing',
    title: 'Auto Financing',
    shortTitle: 'Auto Financing',
    tagline: 'Structured vehicle financing connections and payment support for individuals and fleets.',
    metaDescription:
      'Auto financing solutions from 360 Brokers LLC. Connecting individual buyers and commercial fleets with lending partners and streamlined portal payments.',
    imageSlot: 'service-auto-financing',
    imageSrc: '/images/auto-financing.jpg',
    imageAlt: 'Modern executive sedan parked outside a glass financial building',
    heroPromise:
      'Acquiring a personal vehicle or expanding a commercial fleet requires clear structuring and reliable lending relationships. We align qualified applicants with financing options suited to their goals.',
    overviewParagraphs: [
      '360 Brokers LLC works with banks, credit institutions, and lending partners to facilitate auto financing for both individual buyers and commercial operators. Rather than navigating fragmented applications alone, clients work through one organized advisory intake.',
      'Whether financing a vehicle acquired directly through our Auto Sales & Rentals division or structuring a purchase elsewhere, our team coordinates documentation, lender matching, and clear communication from initial consultation through funding.',
      'Once financed, clients can manage scheduled loan payments, deposits, and agreement balances conveniently through our online Payment Center.',
    ],
    offers: [
      'Personal and commercial vehicle financing coordination',
      'Introductions to banks and specialized auto lending partners',
      'Support for vehicles purchased through 360 Brokers Auto Sales & Rentals',
      'Fleet expansion and auto loan structuring consultations',
      'Online loan payment and deposit processing through our Payment Center',
    ],
    process: [
      {
        title: 'Consultation',
        description: 'Review your vehicle objectives, timeline, and general financial profile in confidence.',
      },
      {
        title: 'Review & Matching',
        description: 'We organize your request and align it with suitable lending partners.',
      },
      {
        title: 'Structuring',
        description: 'Terms, documentation, and payment schedules are reviewed clearly prior to commitment.',
      },
      {
        title: 'Closing & Funding',
        description: 'Final agreements are executed and funding is coordinated with the seller or dealer.',
      },
      {
        title: 'Ongoing Support',
        description: 'Convenient access to our online Payment Center for scheduled payments.',
      },
    ],
    whoItsFor: [
      'Individual buyers seeking structured vehicle financing',
      'Clients purchasing a vehicle directly through 360 Brokers LLC',
      'Small businesses and commercial operators adding work or executive vehicles',
      'Borrowers exploring alternative lending relationships',
    ],
    faqs: [
      {
        question: 'Can I finance a vehicle I purchase from 360 Brokers LLC?',
        answer:
          'Yes. We coordinate financing for vehicles sold through our Auto Sales & Rentals division as well as external vehicle purchases, subject to applicable approval and agreement terms.',
      },
      {
        question: 'How do I make ongoing auto loan payments?',
        answer:
          'Approved clients can submit loan payments, deposits, or balances online through our Payment Center using their agreement reference number.',
      },
      {
        question: 'Do you publish auto loan terms or percentages online?',
        answer:
          'No. Every applicant and transaction is different. Schedule a consultation or request a quote so our team can review your specific situation.',
      },
    ],
    relatedSlugs: ['auto-sales-rentals', 'payment-services', 'personal-loans'],
  },
  {
    pillar: 'Financing Solutions',
    slug: 'personal-loans',
    title: 'Personal Loans',
    shortTitle: 'Personal Loans',
    tagline: 'Confidential personal lending connections tailored to individual financial objectives.',
    metaDescription:
      'Personal loan connections from 360 Brokers LLC. Discreet consultations matching individuals with banks and lending partners.',
    imageSlot: 'service-personal-loans',
    imageSrc: '/images/payment-services.jpg',
    imageAlt: 'Calm modern desk with laptop and financial planning documents',
    heroPromise:
      'When personal capital needs arise, clarity and discretion matter. We connect individuals with lending partners who evaluate each application on its merits.',
    overviewParagraphs: [
      'Personal financing needs vary widely—from consolidating existing obligations to funding major life milestones, travel, or bridge liquidity. 360 Brokers LLC provides a composed, private intake process that respects your time and confidentiality.',
      'Through our relationships with banks and lending institutions, we help match qualified applicants with personal loan structures suited to their circumstances, avoiding unnecessary guesswork.',
      'Once an agreement is in place, clients can submit scheduled payments conveniently via our online Payment Center.',
    ],
    offers: [
      'Confidential personal loan advisory and intake',
      'Matching with third-party banks and personal lending partners',
      'Debt consolidation and major-expense financing introductions',
      'Online payment portal access for active client agreements',
    ],
    process: [
      {
        title: 'Consultation',
        description: 'Share your funding objective and preferred timeline in a private intake.',
      },
      {
        title: 'Review & Matching',
        description: 'We pair your request with lending partners suited to your profile.',
      },
      {
        title: 'Structuring',
        description: 'Review applicable lender terms and documentation requirements.',
      },
      {
        title: 'Closing & Funding',
        description: 'Complete final execution with the applicable lender.',
      },
      {
        title: 'Ongoing Support',
        description: 'Submit payments or inquiries anytime through our portal and advisory line.',
      },
    ],
    whoItsFor: [
      'Individuals seeking structured personal financing',
      'Clients consolidating multiple obligations into a single plan',
      'Borrowers who value private, guided lender introductions',
    ],
    faqs: [
      {
        question: 'Will submitting a consultation request affect my credit?',
        answer:
          'Submitting an initial inquiry on our website is strictly a consultation request and does not constitute a formal credit pull.',
      },
      {
        question: 'How much can I request?',
        answer:
          'Loan eligibility and limits depend entirely on the applicable lender and your individual profile. Speak with our team to explore available options.',
      },
      {
        question: 'Can I make loan payments online?',
        answer:
          'Yes, clients with an active 360 Brokers LLC agreement reference can submit payments through our Payment Center.',
      },
    ],
    relatedSlugs: ['auto-financing', 'business-commercial-financing', 'payment-services'],
  },
  {
    pillar: 'Financing Solutions',
    slug: 'business-commercial-financing',
    title: 'Business & Commercial Financing',
    shortTitle: 'Business & Commercial',
    tagline: 'Capital introductions and corporate financing structures for growth, equipment, and acquisitions.',
    metaDescription:
      'Business and commercial financing from 360 Brokers LLC. Working capital, expansion, equipment, and acquisition financing across the U.S. and internationally.',
    imageSlot: 'service-business-financing',
    imageSrc: '/images/home-hero.jpg',
    imageAlt: 'Modern commercial business district and corporate glass offices',
    heroPromise:
      'Growing enterprises and commercial transactions require capital aligned with cash flow and strategy. We connect businesses with commercial banks and institutional lending partners.',
    overviewParagraphs: [
      'Commercial financing is rarely one-size-fits-all. Whether a company needs working capital, equipment financing, commercial real estate funding, or acquisition capital, aligning the right lender with the transaction structure makes all the difference.',
      '360 Brokers LLC serves small businesses, mid-market firms, and international enterprises with an authoritative, results-oriented approach. We review the commercial objective, organize the opportunity, and connect principals with banks and lending partners positioned to fund it.',
      'Operating both nationwide across the United States and internationally, our firm is built to move serious commercial requests toward closing.',
    ],
    offers: [
      'Working capital and business expansion financing connections',
      'Commercial real estate and facility acquisition funding',
      'Equipment and commercial fleet financing',
      'Business acquisition and corporate deal capital structuring',
      'Cross-border and international commercial financing inquiries',
    ],
    process: [
      {
        title: 'Consultation',
        description: 'Brief our corporate finance team on your business model, capital need, and timeline.',
      },
      {
        title: 'Review & Matching',
        description: 'We identify commercial banks or private lending partners aligned with your sector.',
      },
      {
        title: 'Structuring',
        description: 'Documentation, collateral considerations, and deal terms are coordinated.',
      },
      {
        title: 'Closing & Funding',
        description: 'We stay engaged through underwriting and disbursement.',
      },
    ],
    whoItsFor: [
      'Established businesses seeking expansion or working capital',
      'Principals acquiring an existing business or commercial property',
      'Government contractors needing project mobilization financing',
      'Domestic and international commercial enterprises',
    ],
    faqs: [
      {
        question: 'Do you work with international businesses?',
        answer:
          'Yes. 360 Brokers LLC evaluates and structures commercial financing and deal brokering both in the U.S. and internationally.',
      },
      {
        question: 'What industries do you serve?',
        answer:
          'We maintain a broad commercial mandate across logistics, real estate, government contracting, retail, automotive, and general corporate enterprises.',
      },
      {
        question: 'How do we initiate a commercial financing review?',
        answer:
          'Request a consultation online or call (888) 304-8808 to speak directly with our team.',
      },
    ],
    relatedSlugs: ['business-acquisitions', 'government-contract-brokering', 'real-estate-property-deals'],
  },
  {
    pillar: 'Payment Services',
    slug: 'payment-services',
    title: 'Payment Services',
    shortTitle: 'Payment Services',
    tagline: 'Streamlined online payment center for loan payments, vehicle purchases, rentals, deposits, and invoices.',
    metaDescription:
      '360 Brokers LLC Payment Services. Pay loan balances, vehicle purchase payments, auto rentals, deposits, and invoices securely online.',
    imageSlot: 'service-payment-services',
    imageSrc: '/images/payment-services.jpg',
    imageAlt: 'Person using a smartphone and payment card for secure digital checkout',
    heroPromise:
      'Managing loan installments, vehicle purchase payments, rental balances, and corporate invoices should be effortless. Our Payment Center provides fast, encrypted checkout anytime.',
    overviewParagraphs: [
      'Clients who finance through 360 Brokers LLC, purchase or rent vehicles, or settle brokerage invoices need a reliable, straightforward way to submit payments from any device.',
      'Our Payment Center functions like a dedicated web app—allowing payers to select their payment category, enter their agreement or invoice reference number, input the approved dollar amount, and complete checkout securely via Stripe.',
      'You can even add our Payment Center directly to your smartphone home screen for one-tap access whenever a payment or deposit is due.',
    ],
    offers: [
      'Loan installment and payoff payments',
      'Vehicle purchase down payments and scheduled balances',
      'Vehicle rental payments and security deposits',
      'Corporate brokerage deposits and invoice settlements',
      'Encrypted Stripe Checkout with instant email receipts',
    ],
    process: [
      {
        title: 'Select Payment Type',
        description: 'Choose Loan Payment, Vehicle Purchase, Vehicle Rental, Deposit, or Invoice.',
      },
      {
        title: 'Enter Reference & Amount',
        description: 'Input the agreement or invoice number and dollar amount from your statement.',
      },
      {
        title: 'Complete Secure Checkout',
        description: 'Pay via Stripe’s encrypted checkout and receive confirmation immediately.',
      },
    ],
    whoItsFor: [
      'Clients making scheduled loan payments',
      'Auto buyers and renters settling purchase or rental payments',
      'Corporate and brokerage clients paying retainers, deposits, or invoices',
    ],
    faqs: [
      {
        question: 'Can I use the Payment Center on my phone like an app?',
        answer:
          'Yes. Our Payment Center is mobile-first and installable—you can add it to your phone’s home screen from your browser menu for instant access.',
      },
      {
        question: 'Are my card details stored on 360 Brokers LLC servers?',
        answer:
          'Never. All online payments are processed directly by Stripe using encrypted checkout.',
      },
      {
        question: 'What if I don’t know my reference number?',
        answer:
          'Call (888) 304-8808 or email 360brokerllc@gmail.com and our team will look up your agreement or invoice reference.',
      },
    ],
    relatedSlugs: ['auto-sales-rentals', 'auto-financing', 'personal-loans'],
  },
  {
    pillar: 'Auto Sales & Rentals',
    slug: 'auto-sales-rentals',
    title: 'Auto Sales & Rentals',
    shortTitle: 'Auto Sales & Rentals',
    tagline: 'Vehicle sales and rentals backed by coordinated financing and convenient online portal payments.',
    metaDescription:
      'Auto sales and rentals from 360 Brokers LLC. Acquire or rent vehicles with coordinated financing and easy online payment portal support.',
    imageSlot: 'service-auto-sales-rentals',
    imageSrc: '/images/auto-financing.jpg',
    imageAlt: 'Clean row of modern vehicles in a well-lit showroom',
    heroPromise:
      'Whether acquiring a vehicle for ownership or arranging a rental, 360 Brokers LLC pairs straightforward vehicle access with integrated financing and digital payment convenience.',
    overviewParagraphs: [
      '360 Brokers LLC provides vehicle sales and rental solutions designed around clarity and convenience. Clients looking to buy can explore financing options directly through our advisory team, while rental clients benefit from streamlined agreement setup.',
      'Once your purchase or rental agreement is active, all deposits, down payments, and scheduled payments are handled seamlessly through our online Payment Center.',
      'We do not publish generic vehicle or rental rate tables online because every vehicle, term, and client arrangement is tailored individually—contact us directly to discuss current availability.',
    ],
    offers: [
      'Direct vehicle sales with coordinated financing options',
      'Flexible vehicle rental arrangements for qualified clients',
      'Online portal payments for purchases, rentals, and deposits',
      'Dedicated advisory support for individual and commercial drivers',
    ],
    process: [
      {
        title: 'Consultation',
        description: 'Tell us whether you are looking to purchase or rent and share your timeline.',
      },
      {
        title: 'Review & Matching',
        description: 'We review vehicle availability and, if purchasing, coordinate financing options.',
      },
      {
        title: 'Structuring',
        description: 'Agreement terms and payment schedules are clearly documented.',
      },
      {
        title: 'Closing & Delivery',
        description: 'Complete paperwork and submit initial deposits via the Payment Center.',
      },
      {
        title: 'Ongoing Support',
        description: 'Manage ongoing purchase or rental payments online anytime.',
      },
    ],
    whoItsFor: [
      'Drivers seeking a straightforward vehicle purchase with financing support',
      'Clients needing reliable short- or medium-term vehicle rentals',
      'Customers who prefer paying purchase or rental balances through a secure online portal',
    ],
    faqs: [
      {
        question: 'How do I pay for a vehicle purchase or rental?',
        answer:
          'Payments, deposits, and ongoing balances are submitted through our online Payment Center—simply select Vehicle Purchase or Vehicle Rental and enter your agreement reference.',
      },
      {
        question: 'Why aren’t rental or vehicle prices listed on the website?',
        answer:
          'Availability, vehicle selection, and agreement structures vary. Call (888) 304-8808 or submit a consultation request for current details.',
      },
      {
        question: 'Can I apply for auto financing on a purchase?',
        answer:
          'Yes. Our Auto Financing division can review financing options alongside your vehicle inquiry.',
      },
    ],
    relatedSlugs: ['auto-financing', 'payment-services', 'personal-loans'],
  },
  {
    pillar: 'Corporate Deal Brokering',
    slug: 'government-contract-brokering',
    title: 'Government Contract Brokering',
    shortTitle: 'Government Contracts',
    tagline: 'Strategic deal coordination and financial brokering for public-sector procurement.',
    metaDescription:
      'Government contract brokering by 360 Brokers LLC. Connecting qualified suppliers and contractors with public-sector opportunities and financing.',
    imageSlot: 'service-government-contracts',
    imageSrc: '/images/business-acquisitions.jpg',
    imageAlt: 'Classical white stone civic building exterior at golden hour',
    heroPromise:
      'Public-sector procurement rewards preparation, compliant execution, and reliable capital. We broker government contract opportunities and coordinate supporting commercial finance.',
    overviewParagraphs: [
      'Government contracts represent substantial, dependable revenue opportunities, yet navigating solicitation requirements, supplier matching, and mobilization capital can challenge even capable businesses.',
      '360 Brokers LLC acts as a corporate deal broker—connecting qualified suppliers, service providers, and counterparties with government contracting opportunities, while helping structure the commercial financing needed to fulfill awarded agreements.',
      'We work discreetly across domestic U.S. jurisdictions and select international procurement channels.',
    ],
    offers: [
      'Government procurement opportunity brokering and introductions',
      'Supplier, vendor, and prime/sub-contractor alignment',
      'Contract mobilization and working capital financing connections',
      'Structured deal coordination from bid alignment to settlement',
    ],
    process: [
      {
        title: 'Consultation',
        description: 'Assess your capabilities, qualifications, and target public-sector scope.',
      },
      {
        title: 'Review & Matching',
        description: 'Identify suitable contract opportunities or strategic partner alignments.',
      },
      {
        title: 'Structuring',
        description: 'Coordinate commercial terms and any required contract financing.',
      },
      {
        title: 'Closing & Execution',
        description: 'Support documentation through award and ongoing fulfillment.',
      },
    ],
    whoItsFor: [
      'Qualified vendors and suppliers targeting federal, state, or municipal contracts',
      'Prime contractors seeking vetted fulfillment or supply partners',
      'Contractors requiring working capital to mobilize on awarded work',
    ],
    faqs: [
      {
        question: 'Does 360 Brokers LLC guarantee contract awards?',
        answer:
          'No. Contract awards are determined solely by the issuing government agency. We provide brokering, coordination, and financing introductions.',
      },
      {
        question: 'Can you also help finance contract mobilization?',
        answer:
          'Yes. Our Business & Commercial Financing division can introduce qualified contractors to lending partners for working capital.',
      },
      {
        question: 'Do you handle both domestic and international procurement?',
        answer:
          'We evaluate opportunities across the United States and internationally on a case-by-case basis.',
      },
    ],
    relatedSlugs: ['business-commercial-financing', 'merchandise-brokering', 'business-acquisitions'],
  },
  {
    pillar: 'Corporate Deal Brokering',
    slug: 'real-estate-property-deals',
    title: 'Real Estate & Property Deals',
    shortTitle: 'Real Estate Deals',
    tagline: 'Commercial and residential property deal brokering across domestic and international markets.',
    metaDescription:
      'Real estate and property deal brokering by 360 Brokers LLC. Structuring commercial, multi-family, and residential transactions in the U.S. and overseas.',
    imageSlot: 'service-real-estate',
    imageSrc: '/images/real-estate-deals.jpg',
    imageAlt: 'Modern commercial skyline and architectural blueprints on a conference table',
    heroPromise:
      'Complex property transactions require steady principals, qualified counterparties, and aligned capital. We broker real estate deals built to close.',
    overviewParagraphs: [
      '360 Brokers LLC brokers commercial, multi-family, land, and residential real estate transactions for private investors, holding groups, and corporate buyers. Our approach combines broad market reach with disciplined transaction management.',
      'Because we also maintain lending partner relationships under our Financing Solutions pillar, we can coordinate both the property deal structure and the capital introductions needed to reach closing.',
      'We execute transactions across the United States and internationally, maintaining strict confidentiality for off-market and institutional-grade opportunities.',
    ],
    offers: [
      'Commercial, multi-family, and residential property deal brokering',
      'Off-market buyer and seller introductions',
      'Cross-border and international property transaction coordination',
      'Aligned commercial or residential financing introductions',
    ],
    process: [
      {
        title: 'Consultation',
        description: 'Outline the property asset, valuation expectations, and target closing timeline.',
      },
      {
        title: 'Review & Matching',
        description: 'We qualify counterparties and align capital sources as needed.',
      },
      {
        title: 'Structuring',
        description: 'Coordinate letters of intent, terms, and due diligence milestones.',
      },
      {
        title: 'Closing & Funding',
        description: 'Guide the transaction through settlement with clarity and discretion.',
      },
    ],
    whoItsFor: [
      'Commercial and residential real estate investors',
      'Property owners seeking confidential disposition or acquisition support',
      'International buyers and sellers transacting across borders',
    ],
    faqs: [
      {
        question: 'Do you handle off-market real estate transactions?',
        answer:
          'Yes. Confidentiality is central to our holding-company model, and we regularly work on discreet, off-market mandates.',
      },
      {
        question: 'Can you connect buyers with property financing?',
        answer:
          'Yes, through our Business & Commercial Financing services.',
      },
      {
        question: 'Do you broker properties outside the United States?',
        answer:
          'Yes. We structure property deals both nationwide in the U.S. and internationally.',
      },
    ],
    relatedSlugs: ['business-commercial-financing', 'business-acquisitions', 'government-contract-brokering'],
  },
  {
    pillar: 'Corporate Deal Brokering',
    slug: 'business-acquisitions',
    title: 'Business Acquisitions',
    shortTitle: 'Business Acquisitions',
    tagline: 'Confidential M&A and business transfer brokering for buyers, sellers, and holding groups.',
    metaDescription:
      'Business acquisition brokering from 360 Brokers LLC. Confidential buyer-seller matching, deal structuring, and acquisition financing connections.',
    imageSlot: 'service-business-acquisitions',
    imageSrc: '/images/business-acquisitions.jpg',
    imageAlt: 'Executive handshake across a clean modern boardroom table',
    heroPromise:
      'Buying or selling an operating company demands absolute discretion and persistent execution. We connect serious principals and help structure deals to completion.',
    overviewParagraphs: [
      'Business acquisitions are among the most consequential financial transactions a principal will ever undertake. Premature disclosure can unsettle employees or customers, while poorly matched parties waste months of effort.',
      '360 Brokers LLC brings private-bank composure to business acquisition brokering. We vet buyer and seller objectives confidentially, coordinate transaction structuring, and connect qualified acquirers with commercial lending partners when acquisition capital is required.',
      'Our reach spans domestic U.S. enterprises and international cross-border acquisitions.',
    ],
    offers: [
      'Confidential buy-side and sell-side business introductions',
      'Acquisition deal structuring and negotiation coordination',
      'Commercial acquisition financing introductions',
      'Domestic U.S. and international corporate transaction support',
    ],
    process: [
      {
        title: 'Consultation',
        description: 'Discuss acquisition criteria, business profile, and confidentiality requirements.',
      },
      {
        title: 'Review & Matching',
        description: 'We screen qualified counterparts and confirm mutual strategic fit.',
      },
      {
        title: 'Structuring',
        description: 'Align deal terms, transition expectations, and capital sources.',
      },
      {
        title: 'Closing & Funding',
        description: 'Support principals through due diligence and final transfer.',
      },
    ],
    whoItsFor: [
      'Business owners planning a confidential exit or partial sale',
      'Entrepreneurs and holding companies acquiring operating businesses',
      'International buyers seeking U.S. or cross-border acquisitions',
    ],
    faqs: [
      {
        question: 'How is confidentiality protected during a business sale?',
        answer:
          'We do not publish sensitive business identities publicly and qualify prospective counterparties before sharing detailed materials.',
      },
      {
        question: 'Can you help arrange financing for an acquisition?',
        answer:
          'Yes. Our Business & Commercial Financing division works with lenders who evaluate acquisition transactions.',
      },
      {
        question: 'What size of businesses do you work with?',
        answer:
          'We maintain a broad mandate and evaluate serious opportunities across small, mid-market, and commercial enterprises.',
      },
    ],
    relatedSlugs: ['business-commercial-financing', 'real-estate-property-deals', 'government-contract-brokering'],
  },
  {
    pillar: 'Corporate Deal Brokering',
    slug: 'merchandise-brokering',
    title: 'Merchandise Brokering',
    shortTitle: 'Merchandise Brokering',
    tagline: 'Commercial inventory, wholesale goods, and bulk supply brokering across global markets.',
    metaDescription:
      'Merchandise brokering by 360 Brokers LLC. Connecting commercial buyers and suppliers for bulk goods and inventory transactions in the U.S. and overseas.',
    imageSlot: 'service-merchandise-brokering',
    imageSrc: '/images/merchandise-brokering.jpg',
    imageAlt: 'Organized commercial logistics warehouse and shipping containers',
    heroPromise:
      'Moving commercial inventory across domestic and international markets requires verified counterparties and reliable settlement. We broker merchandise transactions built to close.',
    overviewParagraphs: [
      '360 Brokers LLC facilitates bulk merchandise, wholesale inventory, and commercial supply transactions for manufacturers, distributors, and institutional buyers. Our broad mandate ensures viable commercial trade opportunities are evaluated efficiently.',
      'We bridge domestic U.S. supply chains and international markets—coordinating buyer-seller verification, commercial deal structuring, and payment settlement through our corporate channels.',
    ],
    offers: [
      'Wholesale and bulk commercial merchandise brokering',
      'Domestic U.S. and international buyer-supplier matching',
      'Transaction structuring and settlement coordination',
      'Commercial working capital introductions for large-volume orders',
    ],
    process: [
      {
        title: 'Consultation',
        description: 'Share product category, volume, origin/destination, and target timeline.',
      },
      {
        title: 'Review & Matching',
        description: 'We connect verified commercial buyers and suppliers.',
      },
      {
        title: 'Structuring',
        description: 'Align delivery terms, inspection expectations, and payment mechanics.',
      },
      {
        title: 'Closing & Settlement',
        description: 'Coordinate final execution and payment clearance.',
      },
    ],
    whoItsFor: [
      'Manufacturers and wholesalers moving bulk commercial inventory',
      'Commercial buyers sourcing domestic or international goods',
      'Import/export traders seeking a reliable U.S. brokerage partner',
    ],
    faqs: [
      {
        question: 'Do you broker international merchandise deals?',
        answer:
          'Yes. Cross-border trade and overseas deal execution are core strengths of 360 Brokers LLC.',
      },
      {
        question: 'What types of merchandise do you handle?',
        answer:
          'We evaluate commercial goods across multiple sectors—contact our team with your specific product and volume details.',
      },
      {
        question: 'How are deposits or brokerage invoices paid?',
        answer:
          'Approved deposits and invoices can be settled securely via our online Payment Center.',
      },
    ],
    relatedSlugs: ['business-commercial-financing', 'government-contract-brokering', 'payment-services'],
  },
];

export function getServiceBySlug(slug: string | undefined): FinanceService | undefined {
  if (!slug) return undefined;
  return SERVICES.find((s) => s.slug === slug);
}

export function getServicesByPillar(pillar: ServicePillar): FinanceService[] {
  return SERVICES.filter((s) => s.pillar === pillar);
}
