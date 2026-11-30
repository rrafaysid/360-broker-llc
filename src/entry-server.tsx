import { renderToString } from 'react-dom/server';
import { HelmetProvider, type HelmetServerState } from 'react-helmet-async';
import { Route, Routes, StaticRouter } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { AboutPage } from './pages/AboutPage';
import { BookConsultationPage } from './pages/BookConsultationPage';
import { BrokeragePage } from './pages/BrokeragePage';
import { ContactPage } from './pages/ContactPage';
import { EmergencyPage } from './pages/EmergencyPage';
import { FAQPage } from './pages/FAQPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PayCancelPage } from './pages/PayCancelPage';
import { PayPage } from './pages/PayPage';
import { PaySuccessPage } from './pages/PaySuccessPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { RequestQuotePage } from './pages/RequestQuotePage';
import { ReviewsPage } from './pages/ReviewsPage';
import { ServiceAreasPage } from './pages/ServiceAreasPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { TermsPage } from './pages/TermsPage';

export function render(url: string) {
  const helmetContext: { helmet?: HelmetServerState } = {};

  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={url}>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:slug" element={<ServiceDetailPage />} />
            <Route path="/brokerage-financing" element={<BrokeragePage />} />
            <Route path="/emergency" element={<EmergencyPage />} />
            <Route path="/service-areas" element={<ServiceAreasPage />} />
            <Route path="/reviews" element={<ReviewsPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/request-quote" element={<RequestQuotePage />} />
            <Route path="/book-consultation" element={<BookConsultationPage />} />
            <Route path="/pay" element={<PayPage />} />
            <Route path="/pay/success" element={<PaySuccessPage />} />
            <Route path="/pay/cancel" element={<PayCancelPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Layout>
      </StaticRouter>
    </HelmetProvider>
  );

  const { helmet } = helmetContext;
  const headTags = [
    helmet?.title?.toString() ?? '',
    helmet?.meta?.toString() ?? '',
    helmet?.link?.toString() ?? '',
    helmet?.script?.toString() ?? '',
  ]
    .filter(Boolean)
    .join('\n    ');

  return { html, headTags };
}
