export interface PhoneLine {
  label: string;
  display: string;
  e164: string;
  primary: boolean;
}

export interface AddressConfig {
  street: string;
  city: string;
  state: string;
  zip: string;
}

export interface SocialConfig {
  facebook: string;
  instagram: string;
  linkedin: string;
  x: string;
  youtube: string;
  tiktok: string;
}

export interface LicenseItem {
  label: string;
  number: string;
}

export const site = {
  name: '360 Brokers LLC',
  handle: '360brokerllc',
  // Pending client approval
  tagline: 'Corporate Finance. Brokerage. Payments.',
  phones: [
    {
      label: 'Main & Advisory Line',
      display: '(888) 304-8808',
      e164: '+18883048808',
      primary: true,
    },
    // Client may add a second dedicated line; uncomment and fill to activate everywhere:
    // {
    //   label: 'Client Desk',
    //   display: '',
    //   e164: '',
    //   primary: false,
    // },
  ] as PhoneLine[],
  email: '360brokerllc@gmail.com',
  address: null as AddressConfig | null, // { street, city, state, zip } when provided
  mapQuery: null as string | null, // Used for Google Maps embed when provided
  social: {
    facebook: '',
    instagram: '',
    linkedin: '',
    x: '',
    youtube: '',
    tiktok: '',
  } as SocialConfig,
  hours: 'TBD_HOURS', // Hidden in UI until client confirms business hours
  localServiceArea: 'TBD_LOCAL_AREA', // Replace with client's primary metro/county once confirmed
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://360brokersllc.com',
  appLinks: {
    ios: '',
    android: '',
  },
  licenses: [] as LicenseItem[], // Shown only if provided
  partners: {
    samhelp: {
      name: 'SAMHelp',
      url: 'https://samhelp.net',
      services: 'RFP writing, business plans, grant proposals',
    },
  },
  bank: {
    name: 'PNC Bank',
    accountName: '360 BROKER LLC',
    routing: '021052053',
    accountNumber: '30422898',
    method: 'ACH',
  },
} as const;

export function getActivePhones(): PhoneLine[] {
  return site.phones.filter((p) => p.display.trim().length > 0 && p.e164.trim().length > 0);
}

export function getPrimaryPhone(): PhoneLine {
  const active = getActivePhones();
  return active.find((p) => p.primary) ?? active[0];
}

export function getActiveSocials(): Array<{ platform: keyof SocialConfig; url: string }> {
  return (Object.entries(site.social) as Array<[keyof SocialConfig, string]>)
    .filter(([, url]) => url.trim().length > 0)
    .map(([platform, url]) => ({ platform, url }));
}
