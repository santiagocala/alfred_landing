import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { AppDownloadCTA } from '@/components/ui/AppDownloadCTA';
import { services, getServiceBySlug, getRelatedServices } from '@/lib/services';
import { generateMetadata as generateMeta, generateFAQSchema, generateServiceSchema } from '@/lib/seo';

/**
 * Dynamic Service Page
 *
 * Individual page for each service with:
 * - Description
 * - Who it's for (Personas vs Empresas)
 * - How to request
 * - FAQs with schema
 * - Related services
 */

interface ServicePageProps {
    params: Promise<{ slug: string }>;
}

// Generate static params for all services
export async function generateStaticParams() {
    return services.map((service) => ({
        slug: service.slug,
    }));
}

// Generate metadata for each service
export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
    const { slug } = await params;
    const service = getServiceBySlug(slug);

    if (!service) {
        return generateMeta({
            title: 'Servicio no encontrado',
            description: 'El servicio que buscas no existe.',
            path: `/servicios/${slug}`,
            noIndex: true,
        });
    }

    return generateMeta({
        title: `${service.name} - Servicio de ${service.name.toLowerCase()}`,
        description: service.fullDescription,
        path: `/servicios/${slug}`,
    });
}

export default async function ServicePage({ params }: ServicePageProps) {
    const { slug } = await params;
    const service = getServiceBySlug(slug);

    if (!service) {
        notFound();
    }

    const relatedServices = getRelatedServices(service);
    const faqSchema = service.faqs.length > 0 ? generateFAQSchema(service.faqs) : null;
    const serviceSchema = generateServiceSchema({
        name: service.name,
        description: service.fullDescription,
        slug: service.slug,
    });

    return (
        <>
            {/* JSON-LD Schemas */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
            />
            {faqSchema && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
                />
            )}

            <div className="min-h-screen">
                {/* ==================== HERO ==================== */}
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
                                    <Link href="/servicios" className="hover:text-white transition-colors">
                                        Servicios
                                    </Link>
                                </li>
                                <li>/</li>
                                <li className="text-white">{service.name}</li>
                            </ol>
                        </nav>

                        <div className="max-w-3xl">
                            <span className="text-6xl mb-6 block">{service.emoji}</span>
                            <h1 className="text-4xl md:text-5xl font-black text-white mb-6">
                                {service.name}
                            </h1>
                            <p className="text-lg text-white/70 mb-8">{service.fullDescription}</p>

                            <AppDownloadCTA variant="hero" location={`service-${service.slug}`} />
                        </div>
                    </div>
                </section>

                {/* ==================== WHO IT'S FOR ==================== */}
                <section className="py-12 md:py-16 bg-[var(--color-navy)]">
                    <div className="container-lg">
                        <h2 className="text-2xl font-bold text-white mb-6">¿Para quién es?</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {service.forPersonas && (
                                <div className="p-6 rounded-xl bg-white/5 border border-white/10">
                                    <div className="flex items-center gap-4 mb-4">
                                        <span className="text-3xl">👤</span>
                                        <h3 className="text-xl font-bold text-white">Personas</h3>
                                    </div>
                                    <p className="text-white/60 mb-4">
                                        Solicita este servicio directamente desde la app. Elige un proveedor
                                        cercano, agenda, y listo.
                                    </p>
                                    <a href="https://onelink.to/mvpcd5" target="_blank" rel="noopener noreferrer">
                                        <Button variant="primary" size="sm">
                                            Solicitar en app
                                        </Button>
                                    </a>
                                </div>
                            )}

                            {service.forEmpresas && (
                                <div className="p-6 rounded-xl bg-white/5 border border-white/10">
                                    <div className="flex items-center gap-4 mb-4">
                                        <span className="text-3xl">🏢</span>
                                        <h3 className="text-xl font-bold text-white">Empresas</h3>
                                    </div>
                                    <p className="text-white/60 mb-4">
                                        Gestiona este servicio para toda tu flota. Precios corporativos,
                                        facturación consolidada, y reportes.
                                    </p>
                                    <Link href="/empresas">
                                        <Button variant="secondary" size="sm">
                                            Contactar ventas
                                        </Button>
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                {/* ==================== HOW TO REQUEST ==================== */}
                <section className="py-12 md:py-16">
                    <div className="container-lg">
                        <h2 className="text-2xl font-bold text-white mb-6">¿Cómo pedirlo?</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="p-6 rounded-xl bg-white/5 border border-white/10">
                                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[var(--color-lime)] text-[var(--color-navy-deep)] font-bold text-xl mb-4">
                                    1
                                </div>
                                <h3 className="text-lg font-bold text-white mb-2">Descarga la app</h3>
                                <p className="text-white/60 text-sm">
                                    Disponible en iOS y Android. Registro en menos de 2 minutos.
                                </p>
                            </div>

                            <div className="p-6 rounded-xl bg-white/5 border border-white/10">
                                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[var(--color-lime)] text-[var(--color-navy-deep)] font-bold text-xl mb-4">
                                    2
                                </div>
                                <h3 className="text-lg font-bold text-white mb-2">Busca el servicio</h3>
                                <p className="text-white/60 text-sm">
                                    Encuentra "{service.name}" y elige un proveedor cercano.
                                </p>
                            </div>

                            <div className="p-6 rounded-xl bg-white/5 border border-white/10">
                                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[var(--color-lime)] text-[var(--color-navy-deep)] font-bold text-xl mb-4">
                                    3
                                </div>
                                <h3 className="text-lg font-bold text-white mb-2">Agenda y listo</h3>
                                <p className="text-white/60 text-sm">
                                    Confirma fecha y hora. El proveedor se encarga del resto.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ==================== FAQs ==================== */}
                {service.faqs.length > 0 && (
                    <section className="py-12 md:py-16 bg-[var(--color-navy)]">
                        <div className="container-lg">
                            <div className="max-w-3xl mx-auto">
                                <h2 className="text-2xl font-bold text-white mb-6">
                                    Preguntas frecuentes
                                </h2>
                                <div className="space-y-4">
                                    {service.faqs.map((faq, index) => (
                                        <details
                                            key={index}
                                            className="group p-5 rounded-xl bg-white/5 border border-white/10"
                                        >
                                            <summary className="flex items-center justify-between cursor-pointer list-none">
                                                <h3 className="text-lg font-semibold text-white pr-4">
                                                    {faq.question}
                                                </h3>
                                                <svg
                                                    className="w-5 h-5 text-white/60 transition-transform group-open:rotate-180"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M19 9l-7 7-7-7"
                                                    />
                                                </svg>
                                            </summary>
                                            <p className="mt-4 text-white/60">{faq.answer}</p>
                                        </details>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {/* ==================== RELATED SERVICES ==================== */}
                {relatedServices.length > 0 && (
                    <section className="py-12 md:py-16">
                        <div className="container-lg">
                            <h2 className="text-2xl font-bold text-white mb-6">
                                Servicios relacionados
                            </h2>
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                {relatedServices.map((related) => (
                                    <Link
                                        key={related.slug}
                                        href={`/servicios/${related.slug}`}
                                        className="group p-4 rounded-xl bg-white/5 border border-white/10 text-center hover:bg-white/10 transition-all"
                                    >
                                        <span className="text-3xl mb-2 block group-hover:scale-110 transition-transform">
                                            {related.emoji}
                                        </span>
                                        <span className="text-sm text-white/80 group-hover:text-white">
                                            {related.name}
                                        </span>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </section>
                )}

                {/* ==================== CTA ==================== */}
                <section className="py-12 md:py-16 bg-[var(--color-navy)]">
                    <div className="container-lg">
                        <div className="max-w-2xl mx-auto text-center">
                            <h2 className="text-3xl font-black text-white mb-4">
                                ¿Necesitas {service.name.toLowerCase()}?
                            </h2>
                            <p className="text-white/60 mb-8">
                                Descarga la app y solicítalo ahora. Proveedores cercanos, precios
                                transparentes, garantía incluida.
                            </p>
                            <a href="https://onelink.to/mvpcd5" target="_blank" rel="noopener noreferrer">
                                <Button variant="primary" size="lg">
                                    Descargar app
                                </Button>
                            </a>
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
}
