import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { useBrand } from '../context/BrandContext';
import { useSEO } from '../hooks/useSEO';

import { ProductDetailModal } from '../components/ProductDetailModal';
import { ProductCard } from '../components/ProductCard';
import { ProductsEmptyState } from '../components/ProductsEmptyState';

export const ProductsPage = () => {
  const { t, language, products } = useBrand();
  const isAr = language === 'ar';
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);

  useSEO({
    lang: language,
    title: isAr
      ? 'مجموعة قروية – حقائب ومحافظ تراثية مصنوعة يدوياً'
      : 'Qerwiah Collection – Handcrafted Heritage Bags & Wallets',
    description: isAr
      ? 'تصفحي مجموعة قروية الكاملة من الحقائب والمحافظ الفاخرة المصنوعة يدوياً من ألياف الموز الطبيعية والجلد المصري الأصيل.'
      : 'Browse the full Qerwiah collection of handcrafted heritage bags and wallets made from natural banana fibers and genuine Egyptian leather.',
    canonical: 'https://qerwiah.com/products',
    ogImage: 'https://qerwiah.com/src/assets/images/bag_tote_signature_1795087225085.jpg',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: isAr ? 'مجموعة قروية' : 'Qerwiah Collection',
      description: isAr
        ? 'حقائب ومحافظ تراثية مصنوعة يدوياً'
        : 'Handcrafted heritage bags and wallets',
      url: 'https://qerwiah.com/products',
      provider: {
        '@type': 'Organization',
        name: 'Qerwiah – قروية',
        url: 'https://qerwiah.com',
      },
    },
  });

  const handleResetFilters = () => {
    setSearchQuery('');
    setFilter('all');
  };

  const filtered = useMemo(() => {
    const normalize = (value) =>
      value
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u064B-\u065F\u0670]/g, '')
        .trim();

    const query = normalize(searchQuery);
    return products.filter((product) => {
      const matchesCategory =
        filter === 'all' ||
        product.category === filter ||
        (filter === 'clutch' && product.category === 'clutches');
      if (!matchesCategory) return false;
      if (!query) return true;

      const searchableText = [
        product.name.ar,
        product.name.en,
        product.shortDescription.ar,
        product.shortDescription.en,
        product.story.ar,
        product.story.en,
        product.materials.ar,
        product.materials.en,
        product.edition.ar,
        product.edition.en,
        product.category,
      ]
        .map(normalize)
        .join(' ');

      return searchableText.includes(query);
    });
  }, [products, filter, searchQuery]);

  const filterTabs = [
    { key: 'all', label: t.productsPage.filters.all },
    { key: 'bags', label: t.productsPage.filters.bags },
    { key: 'wallets', label: t.productsPage.filters.wallets },
    { key: 'clutch', label: t.productsPage.filters.clutch },
  ];

  return (
    <div className="min-h-screen py-12 sm:py-18">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#4B0011]/12">
          <div className="max-w-2xl">
            
            <h1 className="mt-2 text-[clamp(2rem,4.5vw,60px)] font-semibold text-[#4B0011] leading-[1.18] text-balance">
              {t.productsPage.title}
            </h1>
            <p className="mt-3 text-[18px] text-[#2A0E14]/80 leading-[1.75]">
              {t.productsPage.subtitle}
            </p>
          </div>

          {/* Search and Interactive Filter Controls */}
          <div
            dir={language === 'ar' ? 'rtl' : 'ltr'}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-1 self-start w-full md:w-auto mt-4 md:mt-14 lg:mt-16 p-1.5 rounded-3xl sm:rounded-full bg-[#F4E8D5] border border-[#DFAC6D]/45 shadow-sm"
          >
            <label className="relative block w-full sm:w-56 lg:w-64 shrink-0">
              <Search
                className="pointer-events-none absolute top-1/2 -translate-y-1/2 start-3.5 w-4 h-4 text-[#4B0011]/55"
                aria-hidden="true"
              />
              <input
                type="text"
                role="searchbox"
                inputMode="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder={language === 'ar' ? 'ابحثي عن قطعة...' : 'Search the collection...'}
                aria-label={language === 'ar' ? 'البحث في المجموعة' : 'Search the collection'}
                className="w-full h-10 rounded-full bg-transparent ps-10 pe-9 text-sm text-[#2A0E14] placeholder:text-[#2A0E14]/55 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#4B0011]/20"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={language === 'ar' ? 'مسح البحث' : 'Clear search'}
                  className="absolute top-1/2 -translate-y-1/2 end-2 w-7 h-7 rounded-full flex items-center justify-center text-[#4B0011]/65 hover:bg-[#4B0011]/10 hover:text-[#4B0011] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </label>

            <div
              className="flex w-full sm:w-auto items-center gap-1 p-1 rounded-full bg-[#FFF7EB]/55 whitespace-nowrap"
              role="tablist"
              aria-label="Product Categories"
            >
              {filterTabs.map((tab) => {
                const active = filter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.key)}
                    className={`flex-1 px-4 sm:px-5 py-2 text-xs sm:text-sm font-medium text-center rounded-full transition-all duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4B0011] ${
                      active
                        ? 'bg-[#4B0011] text-[#FFF7EB] shadow-md shadow-[#4B0011]/15'
                        : 'text-[#4B0011]/80 hover:bg-[#FFF7EB]/70 hover:text-[#4B0011]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Product Archive Grid */}
        {filtered.length === 0 && (searchQuery.trim() !== '' || filter !== 'all') ? (
          <ProductsEmptyState
            searchQuery={searchQuery}
            activeFilter={filter}
            onReset={handleResetFilters}
            onSelectProduct={setSelectedProduct}
          />
        ) : filtered.length === 0 ? (
          <div className="py-20 text-center text-sm text-[#2A0E14]/70">
            {t.productsPage.empty}
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
            {filtered.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={setSelectedProduct}
                index={idx}
              />
            ))}
          </div>
        )}
      </div>

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
};
