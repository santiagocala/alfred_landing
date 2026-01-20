import { MetadataRoute } from 'next';

/**
 * Robots.txt Configuration
 */

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://alfred.co';

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: '*',
            allow: '/',
            disallow: ['/api/', '/.leads/'],
        },
        sitemap: `${BASE_URL}/sitemap.xml`,
    };
}
