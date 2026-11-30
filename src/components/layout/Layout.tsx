import { useState, type ReactNode } from 'react';
import { EmergencyBar } from './EmergencyBar';
import { Footer } from './Footer';
import { Header } from './Header';
import { MobileCallBar } from './MobileCallBar';
import { PhoneLineSheet } from './PhoneLineSheet';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [phoneSheetOpen, setPhoneSheetOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-white text-ink">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <EmergencyBar />
      <Header onOpenPhoneSheet={() => setPhoneSheetOpen(true)} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      <MobileCallBar onOpenPhoneSheet={() => setPhoneSheetOpen(true)} />
      <PhoneLineSheet open={phoneSheetOpen} onClose={() => setPhoneSheetOpen(false)} />
    </div>
  );
}
