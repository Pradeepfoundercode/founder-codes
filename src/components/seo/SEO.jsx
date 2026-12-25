
import { useEffect } from 'react';

const SITE_URL = 'https://www.foundercodes.com';

const SEO = ({
  title,
  description,
  path = '/',
  image = '/images/og-banner.webp',
  robots = 'index, follow',
}) => {
  useEffect(() => {
    const canonicalUrl = `${SITE_URL}${path}`;
    const imageUrl = image.startsWith('http')
      ? image
      : `${SITE_URL}${image}`;

    document.title = title;

    const updateMeta = (name, content, attribute = 'name') => {
      let element = document.querySelector(
        `meta[${attribute}="${name}"]`
      );

      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }

      element.setAttribute('content', content);
    };

    // Basic SEO
    updateMeta('description', description);
    updateMeta('robots', robots);

    // Open Graph
    updateMeta('og:type', 'website', 'property');
    updateMeta('og:title', title, 'property');
    updateMeta('og:description', description, 'property');
    updateMeta('og:url', canonicalUrl, 'property');
    updateMeta('og:image', imageUrl, 'property');

    // Twitter
    updateMeta('twitter:card', 'summary_large_image');
    updateMeta('twitter:title', title);
    updateMeta('twitter:description', description);
    updateMeta('twitter:image', imageUrl);

    // Canonical
    let canonical = document.querySelector(
      'link[rel="canonical"]'
    );

    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }

    canonical.href = canonicalUrl;

  }, [title, description, path, image, robots]);

  return null;
};


// Organization Structured Data
export const StructuredData = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Founder Code",
    "url": SITE_URL,
    "logo": `${SITE_URL}/images/logo.png`,
    "description":
      "Founder Code provides web development, mobile app development, AI solutions, digital marketing and enterprise software solutions.",
    "sameAs": [
      "https://www.facebook.com/profile.php?id=100092416011310",
      "https://www.linkedin.com/company/founder-codes/",
      "https://x.com/foundercodetech",
      "https://www.instagram.com/foundercodeofficial"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+91-7705015444",
      "email": "info@foundercodes.com",
      "contactType": "customer support",
      "areaServed": "IN",
      "availableLanguage": ["English", "Hindi"]
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema)
      }}
    />
  );
};

export default SEO;
