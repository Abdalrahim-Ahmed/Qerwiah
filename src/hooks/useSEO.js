import { useEffect } from 'react';

/**
 * useSEO – dynamically sets per-page SEO metadata.
 *
 * @param {object} options
 * @param {string} options.title        – <title> and og:title value
 * @param {string} options.description  – <meta name="description"> and og:description
 * @param {string} [options.canonical]  – canonical URL (absolute)
 * @param {string} [options.ogImage]    – absolute URL for og:image
 * @param {string} [options.lang]       – page lang attribute ('ar' | 'en')
 * @param {object} [options.jsonLd]     – JSON-LD structured data object
 */
export function useSEO({
  title,
  description,
  canonical,
  ogImage,
  lang,
  jsonLd,
} = {}) {
  useEffect(() => {
    // Helper to upsert a <meta> tag by attribute selector
    const setMeta = (selector, attrName, attrValue, content) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrValue);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    const setLink = (rel, href) => {
      let el = document.querySelector(`link[rel="${rel}"]`);
      if (!el) {
        el = document.createElement('link');
        el.setAttribute('rel', rel);
        document.head.appendChild(el);
      }
      el.setAttribute('href', href);
    };

    // --- Title ---
    if (title) {
      document.title = title;
      setMeta('meta[property="og:title"]', 'property', 'og:title', title);
      setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    }

    // --- Description ---
    if (description) {
      setMeta('meta[name="description"]', 'name', 'description', description);
      setMeta('meta[property="og:description"]', 'property', 'og:description', description);
      setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    }

    // --- Canonical ---
    if (canonical) {
      setLink('canonical', canonical);
      setMeta('meta[property="og:url"]', 'property', 'og:url', canonical);
    }

    // --- OG Image ---
    if (ogImage) {
      setMeta('meta[property="og:image"]', 'property', 'og:image', ogImage);
      setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', ogImage);
    }

    // --- Lang attribute on <html> ---
    if (lang) {
      document.documentElement.setAttribute('lang', lang);
      document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
      setMeta('meta[property="og:locale"]', 'property', 'og:locale', lang === 'ar' ? 'ar_EG' : 'en_US');
    }

    // --- JSON-LD structured data ---
    const SCRIPT_ID = 'jsonld-schema';
    let scriptEl = document.getElementById(SCRIPT_ID);
    if (jsonLd) {
      if (!scriptEl) {
        scriptEl = document.createElement('script');
        scriptEl.id = SCRIPT_ID;
        scriptEl.type = 'application/ld+json';
        document.head.appendChild(scriptEl);
      }
      scriptEl.textContent = JSON.stringify(jsonLd);
    } else if (scriptEl) {
      scriptEl.remove();
    }
  }, [title, description, canonical, ogImage, lang, jsonLd]);
}
