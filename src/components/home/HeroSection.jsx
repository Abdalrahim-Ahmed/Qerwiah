import { motion, useReducedMotion } from 'motion/react';
import { useBrand } from '../../context/BrandContext';
import { LiquidButton } from '../LiquidButton';
import heroBgArabic from '../../assets/images/hero-bg-ar.jpg';
import heroBgArabicSm from '../../assets/images/hero-bg-ar-sm.jpg';
import heroBgEnglishSm from '../../assets/images/hero-bg-en-sm.jpg';
import heroBgEnglish from '../../assets/images/hero-bg-en.jpg';

export const HeroSection = () => {
  const { t, language } = useBrand();
  const prefersReduced = useReducedMotion();
  const heroBg = language === 'ar' ? heroBgArabic : heroBgEnglish;
  const heroBgSm = language === 'ar' ? heroBgArabicSm : heroBgEnglishSm;
  // On narrow portrait screens `object-cover` crops the sides of the wide hero image
  // and cuts the bag off. Aim the crop window at the bag on mobile only (each language
  // artwork has the bag on the opposite side); desktop keeps the centred crop.
  const mobileBagPosition = language === 'ar' ? 'object-[13%_50%]' : 'object-[81%_50%]';

  return (
    <section className="relative z-10 overflow-hidden min-h-[580px] sm:min-h-[640px] lg:min-h-[720px] flex items-start sm:items-center py-6 sm:py-20 lg:py-28">
      {/* Background Image Container */}
      <div className="absolute inset-0 -z-10">
        <img
          src={heroBg}
          srcSet={`${heroBgSm} 900w, ${heroBg} 1920w`}
          sizes="100vw"
          alt=""
          fetchPriority="high"
          decoding="async"
          className={`w-full h-full object-cover ${mobileBagPosition} sm:object-center`}
        />
        {/* Directional overlay: darker behind text (right side in RTL, left side in LTR) fading toward the bag */}
        <div
          className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r rtl:sm:bg-gradient-to-l from-[#5A0A18]/70 via-[#5A0A18]/40 sm:from-[#5A0A18]/55 sm:via-[#5A0A18]/25 to-transparent"
          aria-hidden="true"
        />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 w-full">
        <div className="max-w-2xl lg:max-w-3xl rounded-3xl bg-[#4B0011]/25 backdrop-blur-[1px] px-5 py-6 -mx-1 sm:mx-0 sm:bg-transparent sm:backdrop-blur-none sm:p-0 sm:rounded-none">
          <motion.h1
            className="font-semibold flex flex-col gap-1 sm:gap-2 tracking-tight drop-shadow-md"
          >
            <motion.span
              initial={{ opacity: 0, y: prefersReduced ? 0 : 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(2.25rem,5.5vw,70px)] lg:text-[70px] leading-[1.12] text-[#FFF7EB]"
            >
              {t.hero.headlineLine1 || (language === 'ar' ? 'حكاية' : 'A Story')}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: prefersReduced ? 0 : 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(1.85rem,4.5vw,60px)] lg:text-[60px] leading-[1.15] text-[#FEDEA3]"
            >
              {t.hero.headlineLine2 || (language === 'ar' ? 'صنعت حكاية جديدة' : 'Crafted for Today')}
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: prefersReduced ? 0 : 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 sm:mt-6 text-[16px] sm:text-[18px] text-[#FFF7EB]/90 leading-[1.75] max-w-xl drop-shadow"
          >
            {String(t.hero.subcopy).split('\n').map((line, i) => (
              <span key={i} className={i === 0 ? 'block' : 'block mt-1.5 sm:mt-2'}>{line}</span>
            ))}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: prefersReduced ? 0 : 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 sm:mt-10 flex flex-wrap items-center gap-4"
          >
            <LiquidButton to="/products" variant="gold">
              <span>{t.hero.ctaCollection}</span>
            </LiquidButton>
            <LiquidButton
              to="/about"
              variant="outline"
              className="border-[#FFF7EB]/40 text-[#FFF7EB] hover:text-[#FEDEA3] hover:border-[#FEDEA3] hover:bg-[#FFF7EB]/10"
            >
              <span>{t.hero.ctaStory}</span>
            </LiquidButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
