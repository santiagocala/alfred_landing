import Link from 'next/link';
import { blogPosts } from '@/lib/blog';
import { generateMetadata as generateMeta } from '@/lib/seo';
import { formatDate } from '@/lib/utils';

/**
 * Blog List Page
 */

export const metadata = generateMeta({
    title: 'Blog - Consejos y guías de mantenimiento vehicular',
    description:
        'Aprende sobre mantenimiento de carros, tips de ahorro, y todo lo que necesitas saber para cuidar tu vehículo.',
    path: '/blog',
});

export default function BlogPage() {
    return (
        <div className="min-h-screen">
            {/* ==================== HERO ==================== */}
            <section className="relative py-16 md:py-24 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-navy-radial pointer-events-none" />

                <div className="container-lg relative z-10">
                    <div className="max-w-3xl mx-auto text-center">
                        <h1 className="text-4xl md:text-5xl font-black text-white mb-6">
                            Blog Alfred
                        </h1>
                        <p className="text-lg text-white/70">
                            Consejos, guías e información para que cuides tu carro como se merece.
                        </p>
                    </div>
                </div>
            </section>

            {/* ==================== POSTS ==================== */}
            <section className="py-16 md:py-24 bg-[var(--color-navy)]">
                <div className="container-lg">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {blogPosts.map((post) => (
                            <Link
                                key={post.slug}
                                href={`/blog/${post.slug}`}
                                className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all"
                            >
                                {/* Category Badge */}
                                <span className="inline-block px-3 py-1 rounded-full bg-[var(--color-lime)]/20 text-[var(--color-lime)] text-xs font-medium mb-4 capitalize">
                                    {post.category}
                                </span>

                                <h2 className="text-xl font-bold text-white mb-3 group-hover:text-[var(--color-lime)] transition-colors line-clamp-2">
                                    {post.title}
                                </h2>

                                <p className="text-white/60 text-sm mb-4 line-clamp-3">
                                    {post.excerpt}
                                </p>

                                <div className="flex items-center justify-between text-white/40 text-xs">
                                    <span>{formatDate(post.publishedAt)}</span>
                                    <span>{post.readTime} lectura</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
