import {
  Briefcase,
  Building2,
  Car,
  CreditCard,
  FileCheck,
  KeyRound,
  Landmark,
  Package,
  Wallet,
} from 'lucide-react';

interface ServiceIconProps {
  slug: string;
  className?: string;
}

export function ServiceIcon({ slug, className = 'h-5 w-5' }: ServiceIconProps) {
  const props = { className, strokeWidth: 1.5, 'aria-hidden': true as const };

  switch (slug) {
    case 'auto-financing':
      return <Car {...props} />;
    case 'personal-loans':
      return <Wallet {...props} />;
    case 'business-commercial-financing':
      return <Landmark {...props} />;
    case 'payment-services':
      return <CreditCard {...props} />;
    case 'auto-sales-rentals':
      return <KeyRound {...props} />;
    case 'government-contract-brokering':
      return <FileCheck {...props} />;
    case 'real-estate-property-deals':
      return <Building2 {...props} />;
    case 'business-acquisitions':
      return <Briefcase {...props} />;
    case 'merchandise-brokering':
      return <Package {...props} />;
    default:
      return <Landmark {...props} />;
  }
}
