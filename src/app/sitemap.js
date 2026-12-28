import { blogPosts, siteConfig } from '@/data/siteData';

export default function sitemap() {
  const baseUrl = siteConfig.url;
  if (!baseUrl) return [];

  const staticRoutes = ['', '/about', '/services', '/portfolio', '/blog', '/contact'].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: route === '' ? 'weekly' : 'monthly',
      priority: route === '' ? 1.0 : 0.8,
    })
  );

  const blogRoutes = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.isoDate ? new Date(post.isoDate) : new Date(),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticRoutes, ...blogRoutes];
}
