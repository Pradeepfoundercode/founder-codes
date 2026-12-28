
import { Helmet } from 'react-helmet-async';

const SITE_URL = 'https://www.foundercodes.com';

const SEO = ({
  title,
  description,
  keywords = 'Mobile App Development, Web Development, Digital Marketing, IT Services',
  path = '/',
  image = '/images/og-banner.webp',
  robots = 'index, follow',
}) => {
  const canonicalUrl = `${SITE_URL}${path}`;

  const imageUrl = image.startsWith('http')
    ? image
    : `${SITE_URL}${image}`;

  return (
    <Helmet>
      {/* Basic SEO */}
      <title>{title}</title>

      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="robots" content={robots} />

      {/* Canonical */}
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Founder Code" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={imageUrl} />
      <meta
        property="og:image:alt"
        content={title}
      />

      {/* Twitter */}
      <meta
        name="twitter:card"
        content="summary_large_image"
      />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
    </Helmet>
  );
};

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
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
};

export default SEO;
