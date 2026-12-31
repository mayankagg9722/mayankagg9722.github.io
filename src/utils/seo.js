import { useEffect } from 'react';
import { SEO_CONFIG } from '../config/seo.config';

/**
 * SEO Component for managing document head metadata
 * Helps with dynamic meta tags for better SEO in SPAs
 */
export const useSEO = ({ 
  title, 
  description, 
  keywords, 
  ogImage, 
  url 
}) => {
  useEffect(() => {
    // Update document title
    if (title) {
      document.title = title;
    }

    // Update meta description
    if (description) {
      updateMetaTag('name', 'description', description);
      updateMetaTag('property', 'og:description', description);
      updateMetaTag('name', 'twitter:description', description);
    }

    // Update keywords
    if (keywords) {
      updateMetaTag('name', 'keywords', keywords);
    }

    // Update OG image
    if (ogImage) {
      updateMetaTag('property', 'og:image', ogImage);
      updateMetaTag('name', 'twitter:image', ogImage);
    }

    // Update OG title
    if (title) {
      updateMetaTag('property', 'og:title', title);
      updateMetaTag('name', 'twitter:title', title);
    }

    // Update canonical URL
    if (url) {
      updateMetaTag('property', 'og:url', url);
      updateMetaTag('name', 'twitter:url', url);
      updateCanonicalLink(url);
    }
  }, [title, description, keywords, ogImage, url]);
};

/**
 * Helper function to update or create meta tags
 */
const updateMetaTag = (attribute, attributeValue, content) => {
  let element = document.querySelector(`meta[${attribute}="${attributeValue}"]`);
  
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, attributeValue);
    document.head.appendChild(element);
  }
  
  element.setAttribute('content', content);
};

/**
 * Helper function to update canonical link
 */
const updateCanonicalLink = (url) => {
  let link = document.querySelector('link[rel="canonical"]');
  
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  
  link.setAttribute('href', url);
};

/**
 * Default SEO configuration for the portfolio
 */
export const DEFAULT_SEO = {
  title: SEO_CONFIG.meta.title,
  description: SEO_CONFIG.meta.description,
  keywords: SEO_CONFIG.meta.keywords.join(', '),
  ogImage: new URL(SEO_CONFIG.meta.ogImage, SEO_CONFIG.site.url).href,
  url: SEO_CONFIG.site.url,
};

export default useSEO;
