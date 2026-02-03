
import React, { useEffect } from 'react';

interface SEOHeadProps {
  title: string;
  description: string;
  image?: string;
  url?: string;
  type?: 'website' | 'product';
  price?: number;
  currency?: string;
  availability?: string;
}

const SEOHead: React.FC<SEOHeadProps> = ({ 
  title, 
  description, 
  image, 
  url = window.location.href, 
  type = 'website',
  price,
  currency = 'USD',
  availability
}) => {
  
  useEffect(() => {
    // Update Title
    document.title = `${title} | rBayStore`;

    // Helper to update or create meta tags
    const updateMeta = (name: string, content: string, attribute = 'name') => {
      let element = document.querySelector(`meta[${attribute}="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // Standard Meta
    updateMeta('description', description);

    // Open Graph (OG)
    updateMeta('og:title', title, 'property');
    updateMeta('og:description', description, 'property');
    updateMeta('og:type', type, 'property');
    updateMeta('og:url', url, 'property');
    if (image) updateMeta('og:image', image, 'property');
    
    // Product Specific OG
    if (type === 'product' && price) {
        updateMeta('product:price:amount', price.toString(), 'property');
        updateMeta('product:price:currency', currency, 'property');
    }

    // JSON-LD Schema Markup
    if (type === 'product') {
        const schema = {
            "@context": "https://schema.org/",
            "@type": "Product",
            "name": title,
            "image": image ? [image] : [],
            "description": description,
            "offers": {
                "@type": "Offer",
                "url": url,
                "priceCurrency": currency,
                "price": price,
                "availability": availability === 'InStock' ? "https://schema.org/InStock" : "https://schema.org/OutOfStock"
            }
        };

        let script = document.querySelector('#product-schema');
        if (!script) {
            script = document.createElement('script');
            script.id = 'product-schema';
            script.setAttribute('type', 'application/ld+json');
            document.head.appendChild(script);
        }
        script.textContent = JSON.stringify(schema);
    }

    return () => {
        // Cleanup optional if needed, but usually fine for SPA to overwrite
    };

  }, [title, description, image, url, type, price, currency, availability]);

  return null; // Logic only component
};

export default SEOHead;
