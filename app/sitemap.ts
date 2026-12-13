import { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/wordpress';
import fallbackBlogPosts from './data/blog.json';

const EXCLUDED_BLOG_SLUGS = new Set([
  'welcome-mccannical',
  'my-second-post',
  'hello-world',
]);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.mccannicalroofing.com';

  let posts: Array<{ slug: string; date?: string }> = [];
  try {
    posts = await getAllPosts();
  } catch {
    posts = [];
  }

  if (!posts || posts.length === 0) {
    posts = fallbackBlogPosts.map((p) => ({
      slug: p.slug,
      date: p.date,
    }));
  }

  const blogEntries: MetadataRoute.Sitemap = posts
    .filter((post) => !EXCLUDED_BLOG_SLUGS.has(post.slug))
    .map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: new Date(post.date || Date.now()),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }));

  const serviceSlugs = [
    'residential-roofing',
    'commercial-roofing',
    'professional-gutters',
    'professional-fencing',
    'hail-checker',
  ];

  const serviceEntries: MetadataRoute.Sitemap = serviceSlugs.map((slug) => ({
    url: `${baseUrl}/services/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    ...serviceEntries,
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/service-area`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...blogEntries,
  ];
}
