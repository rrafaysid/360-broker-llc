import { lazy, Suspense } from 'react';
import { createBrowserRouter, Outlet } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';
import { ScrollToTop } from '@/components/ui/ScrollToTop';

const HomePage = lazy(() => import('@/pages/HomePage').then((m) => ({ default: m.HomePage })));
const AboutPage = lazy(() => import('@/pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ServicesPage = lazy(() =>
  import('@/pages/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const ServiceDetailPage = lazy(() =>
  import('@/pages/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage }))
);
const BrokeragePage = lazy(() =>
  import('@/pages/BrokeragePage').then((m) => ({ default: m.BrokeragePage }))
);
const EmergencyPage = lazy(() =>
  import('@/pages/EmergencyPage').then((m) => ({ default: m.EmergencyPage }))
);
const ServiceAreasPage = lazy(() =>
  import('@/pages/ServiceAreasPage').then((m) => ({ default: m.ServiceAreasPage }))
);
const ReviewsPage = lazy(() =>
  import('@/pages/ReviewsPage').then((m) => ({ default: m.ReviewsPage }))
);
const FAQPage = lazy(() => import('@/pages/FAQPage').then((m) => ({ default: m.FAQPage })));
const ContactPage = lazy(() =>
  import('@/pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const RequestQuotePage = lazy(() =>
  import('@/pages/RequestQuotePage').then((m) => ({ default: m.RequestQuotePage }))
);
const BookConsultationPage = lazy(() =>
  import('@/pages/BookConsultationPage').then((m) => ({ default: m.BookConsultationPage }))
);
const PayPage = lazy(() => import('@/pages/PayPage').then((m) => ({ default: m.PayPage })));
const PaySuccessPage = lazy(() =>
  import('@/pages/PaySuccessPage').then((m) => ({ default: m.PaySuccessPage }))
);
const PayCancelPage = lazy(() =>
  import('@/pages/PayCancelPage').then((m) => ({ default: m.PayCancelPage }))
);
const PrivacyPage = lazy(() =>
  import('@/pages/PrivacyPage').then((m) => ({ default: m.PrivacyPage }))
);
const TermsPage = lazy(() => import('@/pages/TermsPage').then((m) => ({ default: m.TermsPage })));
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function RouteLoader() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center bg-white">
      <p className="text-sm font-medium text-charcoal">Loading...</p>
    </div>
  );
}

function RootShell() {
  return (
    <ErrorBoundary>
      <ScrollToTop />
      <Layout>
        <Suspense fallback={<RouteLoader />}>
          <Outlet />
        </Suspense>
      </Layout>
    </ErrorBoundary>
  );
}

export const routes = [
  {
    path: '/',
    element: <RootShell />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'services', element: <ServicesPage /> },
      { path: 'services/:slug', element: <ServiceDetailPage /> },
      { path: 'brokerage-financing', element: <BrokeragePage /> },
      { path: 'emergency', element: <EmergencyPage /> },
      { path: 'service-areas', element: <ServiceAreasPage /> },
      { path: 'reviews', element: <ReviewsPage /> },
      { path: 'faq', element: <FAQPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'request-quote', element: <RequestQuotePage /> },
      { path: 'book-consultation', element: <BookConsultationPage /> },
      { path: 'pay', element: <PayPage /> },
      { path: 'pay/success', element: <PaySuccessPage /> },
      { path: 'pay/cancel', element: <PayCancelPage /> },
      { path: 'privacy', element: <PrivacyPage /> },
      { path: 'terms', element: <TermsPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];

export const router = createBrowserRouter(routes);
