import { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';
import { REGISTRATION_PATH } from '@/lib/registration';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}${REGISTRATION_PATH}/`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
  ];
}
