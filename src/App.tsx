import React, { useEffect } from 'react';
import { RouterProvider, useRouter, normalizePathname } from './router.tsx';
import { Header } from './components/Header.tsx';
import { Footer } from './components/Footer.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { ConsultancyPage } from './pages/ConsultancyPage.tsx';
import { EngineeringPage } from './pages/EngineeringPage.tsx';
import { IndustriesPage } from './pages/IndustriesPage.tsx';
import { ApproachPage } from './pages/ApproachPage.tsx';
import { InsightsPage } from './pages/InsightsPage.tsx';
import { AboutPage } from './pages/AboutPage.tsx';
import { PrivacySecurityPage } from './pages/PrivacySecurityPage.tsx';
import { ContactPage } from './pages/ContactPage.tsx';
import { NotFoundPage } from './pages/NotFoundPage.tsx';
import { updateDocumentSEO } from './utils/seo.ts';

function AppContent() {
  const { pathname } = useRouter();

  useEffect(() => {
    updateDocumentSEO(pathname);
  }, [pathname]);

  const renderRoute = () => {
    const normalizedPath = normalizePathname(pathname);

    if (normalizedPath === '/') return <HomePage />;
    if (normalizedPath === '/ai-consultancy') return <ConsultancyPage />;
    if (normalizedPath === '/ai-engineering') return <EngineeringPage />;
    if (normalizedPath === '/industries') return <IndustriesPage />;
    if (normalizedPath === '/approach') return <ApproachPage />;
    if (normalizedPath === '/insights') return <InsightsPage />;
    if (normalizedPath === '/about') return <AboutPage />;
    if (normalizedPath === '/privacy') return <PrivacySecurityPage />;
    if (normalizedPath === '/contact') return <ContactPage />;
    return <NotFoundPage />;
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#080E18] text-[#F1F4F7]">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Header />

      <main id="main-content" className="flex-grow" tabIndex={-1}>
        {renderRoute()}
      </main>

      <Footer />
    </div>
  );
}

export default function App({ initialPath }: { initialPath?: string }) {
  return (
    <RouterProvider initialPath={initialPath}>
      <AppContent />
    </RouterProvider>
  );
}
