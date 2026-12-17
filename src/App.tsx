import { useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import HomePage from './pages/HomePage';
import CustomCursor from './components/ui/CustomCursor';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import PageTransition from './components/ui/PageTransition';
import ErrorBoundary from './components/ui/ErrorBoundary';
import { initPerformanceMonitoring, cleanupPerformanceMonitoring } from './utils/performance';
import { useScrollTracking, useTimeTracking } from './utils/analytics';

export default function App() {
  const { trackScrollDepth } = useScrollTracking();
  const { trackTimeOnPage } = useTimeTracking();

  useEffect(() => {
    const startTime = Date.now();
    const recordTimeOnPage = () => trackTimeOnPage(startTime);

    initPerformanceMonitoring();
    window.addEventListener('scroll', trackScrollDepth, { passive: true });
    window.addEventListener('beforeunload', recordTimeOnPage);

    return () => {
      cleanupPerformanceMonitoring();
      window.removeEventListener('scroll', trackScrollDepth);
      window.removeEventListener('beforeunload', recordTimeOnPage);
      recordTimeOnPage();
    };
  }, [trackScrollDepth, trackTimeOnPage]);

  return (
    <ErrorBoundary>
      <PageTransition>
        <CustomCursor />
        <Header />
        <HomePage />
        <Footer />
      </PageTransition>
      <Analytics />
    </ErrorBoundary>
  );
}
