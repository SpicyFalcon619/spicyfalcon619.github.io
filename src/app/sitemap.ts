import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: 'https://spicyfalcon619.github.io/', lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: 'https://spicyfalcon619.github.io/java-field-guide/', changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://spicyfalcon619.github.io/ml-research-journey/', changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://spicyfalcon619.github.io/ai-engineering-journey/', changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://spicyfalcon619.github.io/University/', changeFrequency: 'monthly', priority: 0.8 },
  ];
}
