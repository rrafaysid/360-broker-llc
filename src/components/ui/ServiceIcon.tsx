import {
  AlertTriangle,
  Biohazard,
  Briefcase,
  Building2,
  Car,
  Droplets,
  FileCheck,
  Flame,
  Home,
  Landmark,
  Layers,
  Package,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Wallet,
} from 'lucide-react';

interface ServiceIconProps {
  slug: string;
  className?: string;
}

export function ServiceIcon({ slug, className = 'h-5 w-5' }: ServiceIconProps) {
  const props = { className, strokeWidth: 1.5, 'aria-hidden': true as const };

  switch (slug) {
    case 'crime-scene-cleanup':
      return <ShieldAlert {...props} />;
    case 'blood-bodily-fluid-cleanup':
      return <Biohazard {...props} />;
    case 'unattended-death-cleanup':
      return <ShieldCheck {...props} />;
    case 'hoarding-cleanup':
      return <Home {...props} />;
    case 'sewage-contamination-cleanup':
      return <Droplets {...props} />;
    case 'infectious-disease-decontamination':
      return <Sparkles {...props} />;
    case 'hazardous-waste-removal':
      return <AlertTriangle {...props} />;
    case 'commercial-biohazard-cleaning':
      return <Building2 {...props} />;
    case 'drywall-cleaning':
      return <Layers {...props} />;
    case 'water-damage-restoration':
      return <Droplets {...props} />;
    case 'fire-smoke-damage-restoration':
      return <Flame {...props} />;
    case 'government-contracts':
      return <FileCheck {...props} />;
    case 'real-estate':
      return <Building2 {...props} />;
    case 'business-acquisitions':
      return <Briefcase {...props} />;
    case 'merchandise':
      return <Package {...props} />;
    case 'auto-financing':
      return <Car {...props} />;
    case 'home-financing':
      return <Home {...props} />;
    case 'personal-loans':
      return <Wallet {...props} />;
    case 'business-financing':
      return <Landmark {...props} />;
    default:
      return <ShieldCheck {...props} />;
  }
}
