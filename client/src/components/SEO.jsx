import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({
  title = 'Best Samosa Sheets & Roll Sheets Manufacturer in Tamil Nadu',
  description = 'Royal Krunchh manufactures premium samosa sheets, samosa patti, veg and chicken roll sheets in Karur, Tamil Nadu. FSSAI-certified wholesale supply across South India.',
  canonicalUrl = 'https://royalkrunchh.com',
  ogType = 'website',
  ogImage = '/royal-krunchh-logo.jpg',
}) => {
  const fullTitle = `${title} | Royal Krunchh`;

  const schemaJson = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'ROYAL KRUNCHH',
    image: 'https://royalkrunchh.com/royal-krunchh-logo.jpg',
    description:
      'Manufacturer and supplier of premium Samosa Sheets (Samosa Patti), Veg Roll Sheets and Chicken Roll Sheets.',
    telephone: '+91-9843417540',
    email: 'royalkrunchh@gmail.com',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Karur',
      addressRegion: 'Tamil Nadu',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '10.9601',
      longitude: '78.0766',
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
      ],
      opens: '08:00',
      closes: '20:00',
    },
    priceRange: '₹₹',
  };

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content="Royal Krunchh" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* Structured Data */}
      <script type="application/ld+json">{JSON.stringify(schemaJson)}</script>
    </Helmet>
  );
};

export default SEO;
