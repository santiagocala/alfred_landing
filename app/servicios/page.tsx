import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { services } from '@/lib/services';
import { generateMetadata as generateMeta } from '@/lib/seo';

/**
 * Servicios Hub Page
 *
 * SEO hub showcasing all Alfred services with links to individual pages.
 */

export const metadata = generateMeta({
    title: 'Servicios - Todos los servicios de mantenimiento vehicular',
    description:
        'Lavado, cambio de aceite, llantas, grúas, SOAT, latonería y más. Todos los servicios que tu vehículo necesita en un solo lugar.',
    path: '/servicios',
});

// Group services by category
const categories = [
    { id: 'mantenimiento', name: 'Mantenimiento', icon: '🔧' },
    { id: 'limpieza', name: 'Limpieza', icon: '✨' },
    { id: 'documentos', name: 'Documentos', icon: '📋' },
    { id: 'emergencia', name: 'Emergencia', icon: '🚨' },
    { id: 'reparacion', name: 'Reparación', icon: '🔨' },
];

export default function ServiciosPage() {
    return (
        <div className="min-h-screen">
            {/* ==================== HERO ==================== */}
            <section className="relative py-16 md:py-24 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-navy-radial pointer-events-none" />

                <div className="container-lg relative z-10">
                    <div className="max-w-3xl mx-auto text-center">
                        <h1 className="text-4xl md:text-5xl font-black text-white mb-6">
                            Todos los servicios para tu{' '}
                            <span className="text-gradient-lime">vehículo</span>
                        </h1>
                        <p className="text-lg text-white/70 mb-8">
                            Desde lavado hasta mecánica completa. Proveedores verificados, precios
                            transparentes, y garantía en todo.
                        </p>
                    </div>
                </div>
            </section>

            {/* ==================== SERVICES BY CATEGORY ==================== */}
            <section className="py-16 md:py-24 bg-[var(--color-navy)]">
                <div className="container-lg">
                    {categories.map((category) => {
                        const categoryServices = services.filter((s) => s.category === category.id);
                        if (categoryServices.length === 0) return null;

                        return (
                            <div key={category.id} className="mb-12 last:mb-0">
                                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                                    <span className="text-3xl">{category.icon}</span>
                                    {category.name}
                                </h2>

                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                                    {categoryServices.map((service) => (
                                        <Link
                                            key={service.slug}
                                            href={`/servicios/${service.slug}`}
                                            className="group p-5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all"
                                        >
                                            <div className="flex items-start gap-4">
                                                <span className="text-3xl group-hover:scale-110 transition-transform">
                                                    {service.emoji}
                                                </span>
                                                <div className="flex-1 min-w-0">
                                                    <h3 className="text-lg font-bold text-white mb-1 group-hover:text-[var(--color-lime)] transition-colors">
                                                        {service.name}
                                                    </h3>
                                                    <p className="text-white/60 text-sm line-clamp-2">
                                                        {service.shortDescription}
                                                    </p>
                                                </div>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* ==================== ALL SERVICES GRID ==================== */}
            <section className="py-16 md:py-24">
                <div className="container-lg">
                    <h2 className="text-3xl font-black text-white text-center mb-12">
                        Todos los servicios
                    </h2>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                        {services.map((service) => (
                            <Link
                                key={service.slug}
                                href={`/servicios/${service.slug}`}
                                className="group p-4 rounded-xl bg-white/5 border border-white/10 text-center hover:bg-white/10 transition-all"
                            >
                                <span className="text-3xl mb-2 block group-hover:scale-110 transition-transform">
                                    {service.emoji}
                                </span>
                                <span className="text-sm text-white/80 group-hover:text-white transition-colors">
                                    {service.name}
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* ==================== CTA ==================== */}
            <section className="py-16 md:py-24 bg-[var(--color-navy)]">
                <div className="container-lg">
                    <div className="max-w-2xl mx-auto text-center">
                        <h2 className="text-3xl font-black text-white mb-4">
                            ¿Listo para empezar?
                        </h2>
                        <p className="text-white/60 mb-8">
                            Descarga la app y solicita el servicio que necesitas.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <a href="https://onelink.to/mvpcd5" target="_blank" rel="noopener noreferrer">
                                <Button variant="primary" size="lg">
                                    Descargar app
                                </Button>
                            </a>
                            <Link href="/empresas">
                                <Button variant="outline" size="lg">
                                    Soy empresa
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
