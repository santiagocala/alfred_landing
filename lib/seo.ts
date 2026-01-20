/**
 * SEO Utilities - Metadata helpers and JSON-LD generators
 */

import type { Metadata } from 'next';

// Base URL for the site (update in production)
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://alfred.co';

// Default site metadata
export const siteConfig = {
    name: 'Alfred',
    tagline: 'Tu carro, resuelto en un solo lugar',
    description:
        'Alfred es tu aliado para el mantenimiento y gestión de vehículos. Convenios, flotas, talleres y más.',
    url: BASE_URL,
    ogImage: `${BASE_URL}/og-image.jpg`,
    twitterHandle: '@alfred_co',
    locale: 'es_CO',
};

/**
 * Generate page metadata
 */
export function generateMetadata({
    title,
    description,
    path = '',
    ogImage,
    noIndex = false,
}: {
    title: string;
    description: string;
    path?: string;
    ogImage?: string;
    noIndex?: boolean;
}): Metadata {
    const fullTitle = title === siteConfig.name ? title : `${title} | ${siteConfig.name}`;
    const url = `${siteConfig.url}${path}`;

    return {
        title: fullTitle,
        description,
        metadataBase: new URL(siteConfig.url),
        alternates: {
            canonical: url,
        },
        openGraph: {
            title: fullTitle,
            description,
            url,
            siteName: siteConfig.name,
            images: [
                {
                    url: ogImage || siteConfig.ogImage,
                    width: 1200,
                    height: 630,
                    alt: title,
                },
            ],
            locale: siteConfig.locale,
            type: 'website',
        },
        twitter: {
            card: 'summary_large_image',
            title: fullTitle,
            description,
            images: [ogImage || siteConfig.ogImage],
            creator: siteConfig.twitterHandle,
        },
        robots: noIndex
            ? { index: false, follow: false }
            : { index: true, follow: true },
    };
}

/**
 * Organization JSON-LD Schema (site-wide)
 */
export function generateOrganizationSchema() {
    return {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'Alfred',
        url: siteConfig.url,
        logo: `${siteConfig.url}/logo.png`,
        description: siteConfig.description,
        sameAs: [
            'https://www.instagram.com/alfred_co',
            'https://www.linkedin.com/company/alfred-co',
            // Add more social links
        ],
        contactPoint: {
            '@type': 'ContactPoint',
            telephone: '+57-XXX-XXX-XXXX', // TODO: Replace with real number
            contactType: 'customer service',
            areaServed: 'CO',
            availableLanguage: 'Spanish',
        },
    };
}

/**
 * FAQPage JSON-LD Schema (for service pages)
 */
export function generateFAQSchema(faqs: { question: string; answer: string }[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
            },
        })),
    };
}

/**
 * Article JSON-LD Schema (for blog posts)
 */
export function generateArticleSchema({
    title,
    description,
    publishedAt,
    updatedAt,
    author,
    image,
    slug,
}: {
    title: string;
    description: string;
    publishedAt: string;
    updatedAt?: string;
    author?: string;
    image?: string;
    slug: string;
}) {
    return {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: title,
        description,
        image: image || siteConfig.ogImage,
        datePublished: publishedAt,
        dateModified: updatedAt || publishedAt,
        author: {
            '@type': 'Organization',
            name: author || 'Alfred',
        },
        publisher: {
            '@type': 'Organization',
            name: 'Alfred',
            logo: {
                '@type': 'ImageObject',
                url: `${siteConfig.url}/logo.png`,
            },
        },
        mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': `${siteConfig.url}/blog/${slug}`,
        },
    };
}

/**
 * Service JSON-LD Schema
 */
export function generateServiceSchema({
    name,
    description,
    slug,
}: {
    name: string;
    description: string;
    slug: string;
}) {
    return {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name,
        description,
        provider: {
            '@type': 'Organization',
            name: 'Alfred',
        },
        url: `${siteConfig.url}/servicios/${slug}`,
        areaServed: {
            '@type': 'Country',
            name: 'Colombia',
        },
    };
}

/**
 * Breadcrumb JSON-LD Schema
 */
export function generateBreadcrumbSchema(
    items: { name: string; url: string }[]
) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.name,
            item: item.url,
        })),
    };
}
