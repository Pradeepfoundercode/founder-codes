
import { Helmet } from 'react-helmet-async';

const SEO = ({
  title = 'Founder Code | Digital Product Development',
  description = 'Founder Code transforms ideas into scalable digital products.',
  path = '/',
  image = '/og-image.jpg',
  type = 'website',
}) => {
  const siteUrl = 'http://localhost:5173';

  const canonicalUrl = `${siteUrl}${path}`;
  const imageUrl = `${siteUrl}${image}`;

  return (
    <Helmet>
      {/* Basic SEO */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="Founder Code" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={imageUrl} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
    </Helmet>
  );
};

export default SEO;
