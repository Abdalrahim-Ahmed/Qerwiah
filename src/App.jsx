import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { BrandProvider } from './context/BrandContext';
import { CinematicIntro } from './components/CinematicIntro';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';

// Critical route: eagerly loaded for instant first paint
import { HomePage } from './pages/HomePage';

// Lazy-loaded scroll decoration so GSAP does not block initial paint
const BananaFiberThread = lazy(() =>
  import('./components/BananaFiberThread').then(m => ({ default: m.BananaFiberThread }))
);

// All other routes: lazy-loaded to split the JS bundle
const AboutPage        = lazy(() => import('./pages/AboutPage').then(m => ({ default: m.AboutPage })));
const ProductsPage     = lazy(() => import('./pages/ProductsPage').then(m => ({ default: m.ProductsPage })));
const ContactPage      = lazy(() => import('./pages/ContactPage').then(m => ({ default: m.ContactPage })));
const CustomDesign     = lazy(() => import('./pages/CustomDesign').then(m => ({ default: m.CustomDesign })));
const FavoritesPage    = lazy(() => import('./pages/FavoritesPage').then(m => ({ default: m.FavoritesPage })));
const LoginPage        = lazy(() => import('./pages/LoginPage').then(m => ({ default: m.LoginPage })));
const AdminDashboardPage = lazy(() => import('./pages/AdminDashboardPage').then(m => ({ default: m.AdminDashboardPage })));
const NotFoundPage     = lazy(() => import('./pages/NotFoundPage').then(m => ({ default: m.NotFoundPage })));

// Minimal fallback: matches brand background so there's no flash
const PageFallback = () => (
  <div className="min-h-[60vh] bg-[#FFF7EB]" aria-hidden="true" />
);

export default function App() {
  const [loadThread, setLoadThread] = useState(false);

  useEffect(() => {
    if (window.scrollY > 0) {
      setLoadThread(true);
      return undefined;
    }
    const onScroll = () => setLoadThread(true);
    window.addEventListener('scroll', onScroll, { passive: true, once: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // BrandProvider lives inside the router because the shared login flow navigates.
  return (
    <BrowserRouter>
      <BrandProvider>
        <ScrollToTop />
        <CinematicIntro />
        <div className="min-h-screen flex flex-col bg-[#FFF7EB] text-[#2A0E14]">
          <Header />
          {/* `isolate` + the thread's negative z-index keep the global wavy line behind every page's content. */}
          <main className="relative isolate flex-1">
            {loadThread && (
              <Suspense fallback={null}>
                <BananaFiberThread />
              </Suspense>
            )}
            <Suspense fallback={<PageFallback />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/products" element={<ProductsPage />} />
                <Route path="/custom-design" element={<CustomDesign />} />
                <Route path="/favorites" element={<FavoritesPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/login" element={<LoginPage />} />
                {/* The old admin login URL now leads to the single shared login page. */}
                <Route path="/admin/login" element={<Navigate to="/login" replace />} />
                <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>
      </BrandProvider>
    </BrowserRouter>
  );
}

