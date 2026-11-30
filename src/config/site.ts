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

export const site = {
  name: '360 Brokers LLC',
  handle: '360brokerllc',
  // Pending client approval
  tagline: 'Deals Brokered. Properties Restored. 360° of Service.',
  phones: [
    {
      label: '24/7 Emergency & Main',
      display: '754-224-0742',
      e164: '+17542240742',
      primary: true,
    },
    // Client will add a dedicated new-leads line soon; uncomment and fill to activate everywhere:
    // {
    //   label: 'New Leads Line',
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
  hours: 'Emergency response 24/7',
  localServiceArea: 'TBD_LOCAL_AREA', // Replace with client's primary metro/county once confirmed
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://360brokersllc.com',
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
