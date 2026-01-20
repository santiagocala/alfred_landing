import { MetadataRoute } from 'next';
import { services } from '@/lib/services';
import { blogPosts } from '@/lib/blog';

/**
 * Dynamic Sitemap Generation
 */

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://alfred.co';

export default function sitemap(): MetadataRoute.Sitemap {
    // Static pages
    const staticPages = [
        '',
        '/personas',
        '/personas/convenios',
        '/empresas',
        '/talleres',
        '/alianzas',
        '/servicios',
        '/blog',
        '/nosotros',
        '/legal/privacidad',
        '/legal/terminos',
    ].map((path) => ({
        url: `${BASE_URL}${path}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: path === '' ? 1 : 0.8,
    }));

    // Service pages
    const servicePages = services.map((service) => ({
        url: `${BASE_URL}/servicios/${service.slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
    }));

    // Blog posts
    const blogPages = blogPosts.map((post) => ({
        url: `${BASE_URL}/blog/${post.slug}`,
        lastModified: new Date(post.publishedAt),
        changeFrequency: 'monthly' as const,
        priority: 0.6,
    }));

    return [...staticPages, ...servicePages, ...blogPages];
}
