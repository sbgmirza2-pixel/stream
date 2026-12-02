// app/sitemap.js  ->  https://futbollibre.onl/sitemap.xml
import { channelsData } from '@/lib/channelsData';

const SITE_URL = 'https://futbollibre.onl';


export default function sitemap() {
  const channels = Array.isArray(channelsData) ? channelsData : channelsData.channelsData || [];

  return [
    {
      url: `${SITE_URL}/`,
      changeFrequency: 'daily',
      priority: 1,
    },
    ...channels.map((channel) => ({
      url: `${SITE_URL}/en-vivo/${channel.id}/`,
      changeFrequency: 'weekly',
      priority: 0.8,
    })),
  ];
}