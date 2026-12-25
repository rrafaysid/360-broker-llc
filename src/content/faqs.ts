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
    id: 'financing',
    title: 'Financing Solutions',
    description:
      'How 360 Brokers LLC structures auto, personal, and commercial financing inquiries.',
    items: [
      {
        question: 'What types of financing do you offer or arrange?',
        answer:
          '360 Brokers LLC arranges and facilitates auto financing, personal loans, and business or commercial financing. We work with banks and lending partners to match qualified applicants with appropriate capital structures.',
      },
      {
        question: 'Are approval or specific terms guaranteed when I apply?',
        answer:
          'No. All financing is subject to formal review, eligibility, and the terms of the applicable lender or agreement. Nothing on this website constitutes a commitment to lend or a guarantee of approval.',
      },
      {
        question: 'Why are loan rates or percentages not published on the website?',
        answer:
          'Every borrower profile, asset, and commercial transaction is unique. Terms depend on the applicable lender, structure, and underwriting. Schedule a consultation or request a quote to review options for your situation.',
      },
      {
        question: 'Does submitting a consultation request pull my credit?',
        answer:
          'No. Submitting an online inquiry or consultation request on our website is strictly an introductory step and does not trigger a formal credit inquiry.',
      },
      {
        question: 'How long does a consultation take?',
        answer:
          'An initial advisory call typically takes 15 to 30 minutes to review your objectives, timeline, and next steps.',
      },
    ],
  },
  {
    id: 'payments',
    title: 'Online Payments & Portal',
    description:
      'Using our Payment Center to pay loans, vehicle balances, deposits, and invoices.',
    items: [
      {
        question: 'How do I make a payment online?',
        answer:
          'Visit our Payment Center (/pay), choose your payment type (Loan Payment, Vehicle Purchase, Vehicle Rental, Deposit, Invoice, or Other), enter your reference or agreement number and approved dollar amount, and complete checkout securely via Stripe.',
      },
      {
        question: 'Is there a mobile app for making payments?',
        answer:
          'Our Payment Center is built as an installable web application. You can add the Payment Center directly to your smartphone home screen from your browser menu for quick, app-like access.',
      },
      {
        question: 'What payment methods are accepted?',
        answer:
          'Accepted payment methods are determined by our Stripe Checkout configuration and typically include major credit and debit cards along with any additional methods enabled in Stripe.',
      },
      {
        question: 'What if I am unsure of my exact reference number or balance?',
        answer:
          'Call (888) 304-8808 or email 360brokerllc@gmail.com before submitting payment so our team can confirm your agreement or invoice reference.',
      },
      {
        question: 'How are refunds or billing discrepancies handled?',
        answer:
          'Refunds, credits, and billing adjustments are governed by your applicable written agreement. Please contact us promptly with your reference number and Stripe receipt so our team can assist.',
      },
      {
        question: 'Can I pay by bank transfer?',
        answer:
          'Yes. You can pay via ACH bank transfer using the instructions in our Payment Center (/pay#bank-transfer).',
      },
      {
        question: 'How long does a bank transfer take?',
        answer:
          'ACH transfers typically take 1–3 business days, depending on your bank.',
      },
      {
        question: 'How do I make sure my payment is matched?',
        answer:
          'Include your agreement, loan, or invoice reference number in the transfer memo/description field, then submit a payment notice on our Payment Center or contact us so we can match it.',
      },
      {
        question: 'Do you accept wire transfers?',
        answer:
          'Our published bank details are for ACH transfers. For wire transfers, please call us at (888) 304-8808.',
      },
    ],
  },
  {
    id: 'auto-sales-rentals',
    title: 'Auto Sales & Rentals',
    description:
      'Purchasing or renting vehicles through 360 Brokers LLC and managing payments.',
    items: [
      {
        question: 'How do vehicle sales and rentals work with 360 Brokers LLC?',
        answer:
          'Clients looking to purchase or rent a vehicle can contact our team directly or request a consultation. We review current availability, structure the purchase or rental agreement, and handle deposits and ongoing payments through our Payment Center.',
      },
      {
        question: 'Can I finance a vehicle purchase through 360 Brokers LLC?',
        answer:
          'Yes. Our Auto Financing pillar works alongside Auto Sales & Rentals to coordinate financing options, subject to approval and the applicable agreement.',
      },
      {
        question: 'How do I pay my vehicle purchase installment or rental balance?',
        answer:
          'Open the Payment Center, select Vehicle Purchase or Vehicle Rental under Payment Type, enter your agreement reference number, and submit your payment.',
      },
      {
        question: 'Why are vehicle or rental prices not listed online?',
        answer:
          'Inventory and rental arrangements vary by vehicle and term. Contact us directly to discuss current availability and tailored options.',
      },
    ],
  },
  {
    id: 'deal-brokering',
    title: 'Corporate Deal Brokering',
    description:
      'Domestic U.S. and international brokering across contracts, property, acquisitions, and merchandise.',
    items: [
      {
        question: 'What types of corporate deals does 360 Brokers LLC broker?',
        answer:
          'We broker government contracts, real estate and property deals, business acquisitions, and commercial merchandise, and we evaluate other serious corporate opportunities on a case-by-case basis.',
      },
      {
        question: 'Do you work with clients outside the United States?',
        answer:
          'Yes. 360 Brokers LLC structures and closes transactions both nationwide across the United States and internationally.',
      },
      {
        question: 'Can you help arrange financing for a real estate deal or business acquisition?',
        answer:
          'Yes. Because we operate corporate finance and deal brokering under one holding company, we can coordinate capital introductions alongside transaction structuring.',
      },
      {
        question: 'How do I submit a deal for review?',
        answer:
          'Use our Request Financing / Consultation form or book a dedicated consultation to share an executive summary of your transaction.',
      },
      {
        question: 'Do you help with RFP writing, grant proposals, or business plans?',
        answer:
          '360 Brokers LLC focuses on deal brokering and commercial financing connections. For RFP writing, business plans, grant proposals, and other government contract preparation support, you can reach out to SAMHelp at samhelp.net.',
      },
    ],
  },
  {
    id: 'privacy-security',
    title: 'Privacy, Confidentiality & Security',
    description:
      'How we safeguard client data, transaction confidentiality, and payment security.',
    items: [
      {
        question: 'Is my payment card information secure?',
        answer:
          'Yes. All online payments are processed securely by Stripe using encrypted checkout. 360 Brokers LLC never stores your card details on our servers.',
      },
      {
        question: 'How do you protect confidentiality on corporate deals and financing inquiries?',
        answer:
          'Client identities, financial profiles, and transaction details are treated as strictly confidential and shared only with authorized parties as needed to advance your request.',
      },
      {
        question: 'What information should I avoid entering into general contact forms?',
        answer:
          'Please do not include payment card numbers, Social Security numbers, bank account numbers, or sensitive identification documents in general website forms.',
      },
    ],
  },
];

export const ALL_FAQS: FAQEntry[] = FAQ_CATEGORIES.flatMap((cat) => cat.items);
