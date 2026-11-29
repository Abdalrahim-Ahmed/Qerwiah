import { Fragment, useState } from 'react';
import { ProductDetailModal } from '../components/ProductDetailModal';
import { SectionDivider } from '../components/SectionDivider';
import { HeroSection } from '../components/home/HeroSection';
import { FeaturedProductsSection } from '../components/home/FeaturedProductsSection';
import { AboutPreviewSection } from '../components/home/AboutPreviewSection';
import { CinematicVideoSection } from '../components/home/CinematicVideoSection';
import { MaterialsStorySection } from '../components/home/MaterialsStorySection';
import { WhatsAppSection } from '../components/home/WhatsAppSection';
import { FinalCtaSection } from '../components/home/FinalCtaSection';
import { useBrand } from '../context/BrandContext';
import { useSEO } from '../hooks/useSEO';

export const HomePage = () => {
  const { language } = useBrand();
  const isAr = language === 'ar';

  useSEO({
    lang: language,
    title: isAr
      ? 'قروية – علامة تراثية مصرية | حقائب ومحافظ من ألياف الموز والجلد الطبيعي'
      : 'Qerwiah – Egyptian Heritage Brand | Handcrafted Bags & Wallets',
    description: isAr
      ? 'قروية علامة تراثية مصرية تُحيي الحرف الريفية الأصيلة في حقائب ومحافظ معاصرة مصنوعة يدوياً من ألياف الموز الطبيعية والجلد المصري.'
      : 'Qerwiah is an Egyptian heritage brand reviving rural craftsmanship through contemporary handmade bags and wallets crafted from natural banana fibers and genuine Egyptian leather.',
    canonical: 'https://qerwiah.com/',
    ogImage: 'https://qerwiah.com/src/assets/images/hero-bg-ar.jpg',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Qerwiah – قروية',
      url: 'https://qerwiah.com',
      logo: 'https://qerwiah.com/favicon.svg',
      description: isAr
        ? 'علامة تراثية مصرية تُحيي الحرف الريفية الأصيلة في حقائب ومحافظ معاصرة'
        : 'An Egyptian heritage brand reviving rural craftsmanship through contemporary handmade bags and wallets',
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+201013644721',
        contactType: 'customer service',
        availableLanguage: ['Arabic', 'English'],
      },
      sameAs: [
        'https://www.instagram.com/qerwiah.26977717',
        'https://www.facebook.com/profile.php?id=61575589427524',
      ],
    },
  });
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Exact Homepage Section Sequence. The decorative divider is rendered between every
  // pair of main sections (Home page only); the global wavy line lives in App.jsx.
  const sections = [
    <HeroSection />,
    <FeaturedProductsSection onSelectProduct={setSelectedProduct} />,
    <AboutPreviewSection />,
    <CinematicVideoSection />,
    <MaterialsStorySection />,
    <WhatsAppSection />,
    <FinalCtaSection />,
  ];

  return (
    <div className="relative overflow-hidden">
      {sections.map((section, index) => (
        <Fragment key={index}>
          {index > 0 && <SectionDivider />}
          {section}
        </Fragment>
      ))}

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
};
