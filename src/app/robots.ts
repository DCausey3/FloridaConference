import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/studio',
        '/imports',
      ],
    },
    sitemap: 'https://floridaconferencelay.org/sitemap.xml',
  };
}

