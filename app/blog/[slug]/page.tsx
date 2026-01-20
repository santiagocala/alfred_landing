import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { blogPosts, getBlogPostBySlug, getRelatedPosts } from '@/lib/blog';
import { generateMetadata as generateMeta, generateArticleSchema } from '@/lib/seo';
import { formatDate } from '@/lib/utils';

/**
 * Dynamic Blog Post Page
 */

interface BlogPostPageProps {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return blogPosts.map((post) => ({
        slug: post.slug,
    }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
    const { slug } = await params;
    const post = getBlogPostBySlug(slug);

    if (!post) {
        return generateMeta({
            title: 'Artículo no encontrado',
            description: 'El artículo que buscas no existe.',
            path: `/blog/${slug}`,
            noIndex: true,
        });
    }

    return generateMeta({
        title: post.title,
        description: post.excerpt,
        path: `/blog/${slug}`,
    });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
    const { slug } = await params;
    const post = getBlogPostBySlug(slug);

    if (!post) {
        notFound();
    }

    const relatedPosts = getRelatedPosts(post);
    const articleSchema = generateArticleSchema({
        title: post.title,
        description: post.excerpt,
        publishedAt: post.publishedAt,
        author: post.author,
        slug: post.slug,
    });

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />

            <article className="min-h-screen">
                {/* ==================== HEADER ==================== */}
                <section className="relative py-16 md:py-24 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-navy-radial pointer-events-none" />

                    <div className="container-lg relative z-10">
                        {/* Breadcrumb */}
                        <nav className="mb-8">
                            <ol className="flex items-center gap-2 text-sm text-white/60">
                                <li>
                                    <Link href="/" className="hover:text-white transition-colors">
                                        Inicio
                                    </Link>
                                </li>
                                <li>/</li>
                                <li>
                                    <Link href="/blog" className="hover:text-white transition-colors">
                                        Blog
                                    </Link>
                                </li>
                                <li>/</li>
                                <li className="text-white line-clamp-1">{post.title}</li>
                            </ol>
                        </nav>

                        <div className="max-w-3xl">
                            <span className="inline-block px-3 py-1 rounded-full bg-[var(--color-lime)]/20 text-[var(--color-lime)] text-xs font-medium mb-4 capitalize">
                                {post.category}
                            </span>

                            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-6">
                                {post.title}
                            </h1>

                            <div className="flex items-center gap-4 text-white/60 text-sm">
                                <span>{post.author}</span>
                                <span>•</span>
                                <span>{formatDate(post.publishedAt)}</span>
                                <span>•</span>
                                <span>{post.readTime} lectura</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ==================== CONTENT ==================== */}
                <section className="py-12 md:py-16">
                    <div className="container-lg">
                        <div className="max-w-3xl mx-auto">
                            <div
                                className="prose prose-invert prose-lg max-w-none
                  prose-headings:font-bold prose-headings:text-white
                  prose-p:text-white/70 prose-p:leading-relaxed
                  prose-strong:text-white
                  prose-ul:text-white/70 prose-ol:text-white/70
                  prose-li:marker:text-[var(--color-lime)]
                  prose-a:text-[var(--color-lime)] prose-a:no-underline hover:prose-a:underline"
                            >
                                {/* Simple content rendering - in production use MDX */}
                                {post.content.split('\n\n').map((paragraph, index) => {
                                    if (paragraph.startsWith('## ')) {
                                        return (
                                            <h2 key={index} className="text-2xl font-bold text-white mt-8 mb-4">
                                                {paragraph.replace('## ', '')}
                                            </h2>
                                        );
                                    }
                                    if (paragraph.startsWith('### ')) {
                                        return (
                                            <h3 key={index} className="text-xl font-bold text-white mt-6 mb-3">
                                                {paragraph.replace('### ', '')}
                                            </h3>
                                        );
                                    }
                                    if (paragraph.startsWith('- ')) {
                                        const items = paragraph.split('\n').filter((l) => l.startsWith('- '));
                                        return (
                                            <ul key={index} className="list-disc pl-6 my-4 space-y-2">
                                                {items.map((item, i) => (
                                                    <li key={i}>{item.replace('- ', '')}</li>
                                                ))}
                                            </ul>
                                        );
                                    }
                                    if (paragraph.match(/^\d+\./)) {
                                        const items = paragraph.split('\n').filter((l) => l.match(/^\d+\./));
                                        return (
                                            <ol key={index} className="list-decimal pl-6 my-4 space-y-2">
                                                {items.map((item, i) => (
                                                    <li key={i}>{item.replace(/^\d+\.\s*/, '')}</li>
                                                ))}
                                            </ol>
                                        );
                                    }
                                    if (paragraph.trim()) {
                                        return <p key={index}>{paragraph}</p>;
                                    }
                                    return null;
                                })}
                            </div>

                            {/* CTA */}
                            <div className="mt-12 p-6 rounded-2xl bg-[var(--color-lime)]/10 border border-[var(--color-lime)]/20 text-center">
                                <h3 className="text-xl font-bold text-white mb-2">
                                    ¿Te gustó este artículo?
                                </h3>
                                <p className="text-white/60 mb-4">
                                    Descarga la app de Alfred y cuida tu carro como se merece.
                                </p>
                                <a href="https://onelink.to/mvpcd5" target="_blank" rel="noopener noreferrer">
                                    <Button variant="primary">
                                        Descargar app
                                    </Button>
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ==================== RELATED POSTS ==================== */}
                {relatedPosts.length > 0 && (
                    <section className="py-12 md:py-16 bg-[var(--color-navy)]">
                        <div className="container-lg">
                            <h2 className="text-2xl font-bold text-white mb-6">
                                Artículos relacionados
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {relatedPosts.map((related) => (
                                    <Link
                                        key={related.slug}
                                        href={`/blog/${related.slug}`}
                                        className="group p-5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
                                    >
                                        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[var(--color-lime)] transition-colors line-clamp-2">
                                            {related.title}
                                        </h3>
                                        <p className="text-white/60 text-sm line-clamp-2">{related.excerpt}</p>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </section>
                )}
            </article>
        </>
    );
}
