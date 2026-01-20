import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { AppDownloadCTA } from '@/components/ui/AppDownloadCTA';
import { ActivationStepper } from '@/components/sections/ActivationStepper';
import { generateMetadata as generateMeta, generateFAQSchema } from '@/lib/seo';

/**
 * Personas Page
 *
 * For individual vehicle owners (B2C).
 *
 * Structure:
 * 1. Hero: "Tu carro, resuelto" + two paths (convenio vs sin convenio)
 * 2. 4-step activation flow (visual stepper)
 * 3. Benefits overview
 * 4. Coverage module (cities)
 * 5. FAQs
 */

export const metadata = generateMeta({
    title: 'Personas - Mantenimiento para tu vehículo personal',
    description:
        'Activa tu convenio con Mapfre, Zurich o Itaú. O usa Alfred sin convenio. Mantenimiento, lavado, SOAT y más para tu carro.',
    path: '/personas',
});

// FAQs for Personas
const faqs = [
    {
        question: '¿Cómo activo mi convenio?',
        answer:
            'Descarga la app, regístrate con tu correo, registra tu vehículo (solo la placa), y en la sección Prime activa tu convenio seleccionando tu aseguradora.',
    },
    {
        question: '¿Qué convenios están disponibles?',
        answer:
            'Actualmente tenemos convenios activos con Mapfre, Zurich e Itaú. Cada uno ofrece diferentes beneficios como descuentos en servicios, mantenimientos incluidos, y más.',
    },
    {
        question: '¿Puedo usar Alfred sin convenio?',
        answer:
            '¡Por supuesto! Puedes usar Alfred y acceder a nuestra red de proveedores verificados sin tener un convenio. Los convenios te dan beneficios adicionales, pero no son obligatorios.',
    },
    {
        question: '¿En qué ciudades está disponible?',
        answer:
            'Operamos en Bogotá, Medellín, Cali, Barranquilla, Cartagena, Bucaramanga, y otras ciudades principales de Colombia. Pronto estaremos en México.',
    },
    {
        question: '¿Qué necesito para registrarme?',
        answer:
            'Solo necesitas tu correo electrónico y la placa de tu vehículo. El registro toma menos de 2 minutos.',
    },
    {
        question: '¿Los servicios tienen garantía?',
        answer:
            'Sí. Todos los servicios realizados a través de Alfred tienen garantía respaldada. Si algo sale mal, te ayudamos a resolverlo.',
    },
];

// Benefits for Personas
const benefits = [
    {
        title: 'Red de proveedores verificados',
        description: 'Talleres y servicios con garantía y respaldo Alfred.',
        icon: '🛡️',
    },
    {
        title: 'Precios transparentes',
        description: 'Cotiza antes de pagar. Sin sorpresas.',
        icon: '💰',
    },
    {
        title: 'Todo en la app',
        description: 'Historial, recordatorios, facturas. Todo organizado.',
        icon: '📱',
    },
    {
        title: 'Soporte 24/7',
        description: 'Equipo listo para ayudarte cuando lo necesites.',
        icon: '💬',
    },
];

export default function PersonasPage() {
    const faqSchema = generateFAQSchema(faqs);

    return (
        <>
            {/* FAQ Schema */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />

            <div className="min-h-screen">
                {/* ==================== HERO ==================== */}
                <section className="relative py-16 md:py-24 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-navy-radial pointer-events-none" />

                    <div className="container-lg relative z-10">
                        <div className="max-w-4xl mx-auto text-center">
                            {/* Headline */}
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
                                Tu carro,{' '}
                                <span className="text-gradient-lime">resuelto</span>{' '}
                                en un solo lugar
                            </h1>

                            <p className="text-lg md:text-xl text-white/70 mb-10 max-w-2xl mx-auto">
                                Mantenimiento fácil, proveedores confiables, y beneficios exclusivos
                                si tienes convenio. Todo desde la app.
                            </p>

                            {/* Two Paths */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
                                {/* Path A: With Convenio */}
                                <Link
                                    href="/personas/convenios"
                                    className="group p-6 rounded-xl bg-[var(--color-lime)]/10 border-2 border-[var(--color-lime)] hover:bg-[var(--color-lime)]/20 transition-all"
                                >
                                    <div className="text-[var(--color-lime)] text-4xl mb-4">🎁</div>
                                    <h3 className="text-xl font-bold text-white mb-2">
                                        Tengo convenio
                                    </h3>
                                    <p className="text-white/60 text-sm mb-4">
                                        Activa tus beneficios Prime con Mapfre, Zurich o Itaú.
                                    </p>
                                    <span className="inline-flex items-center text-[var(--color-lime)] font-semibold group-hover:gap-2 transition-all">
                                        Activar convenio
                                        <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </span>
                                </Link>

                                {/* Path B: Without Convenio */}
                                <Link
                                    href="#sin-convenio"
                                    className="group p-6 rounded-xl bg-white/5 border border-white/20 hover:bg-white/10 hover:border-white/30 transition-all"
                                >
                                    <div className="text-white/60 text-4xl mb-4">🚗</div>
                                    <h3 className="text-xl font-bold text-white mb-2">
                                        Sin convenio
                                    </h3>
                                    <p className="text-white/60 text-sm mb-4">
                                        Usa Alfred y accede a toda nuestra red de servicios.
                                    </p>
                                    <span className="inline-flex items-center text-white/70 font-semibold group-hover:text-white group-hover:gap-2 transition-all">
                                        Descargar app
                                        <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ==================== ACTIVATION STEPS ==================== */}
                <section className="py-16 md:py-24 bg-[var(--color-navy)]">
                    <div className="container-lg">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
                                Activación en 4 pasos
                            </h2>
                            <p className="text-white/60 max-w-xl mx-auto">
                                En menos de 5 minutos estarás disfrutando de todos los beneficios.
                            </p>
                        </div>

                        <ActivationStepper />

                        <div className="text-center mt-10">
                            <AppDownloadCTA variant="hero" location="personas-steps" />
                        </div>
                    </div>
                </section>

                {/* ==================== BENEFITS ==================== */}
                <section className="py-16 md:py-24">
                    <div className="container-lg">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
                                ¿Por qué Alfred?
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {benefits.map((benefit, index) => (
                                <div
                                    key={index}
                                    className="p-6 rounded-xl bg-white/5 border border-white/10 text-center hover:bg-white/10 transition-colors"
                                >
                                    <span className="text-4xl mb-4 block">{benefit.icon}</span>
                                    <h3 className="text-lg font-bold text-white mb-2">
                                        {benefit.title}
                                    </h3>
                                    <p className="text-white/60 text-sm">{benefit.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ==================== WITHOUT CONVENIO SECTION ==================== */}
                <section id="sin-convenio" className="py-16 md:py-24 bg-[var(--color-navy)]">
                    <div className="container-lg">
                        <div className="max-w-3xl mx-auto text-center">
                            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
                                ¿No tienes convenio? No hay problema
                            </h2>
                            <p className="text-white/60 text-lg mb-8">
                                Usa Alfred y accede a nuestra red de proveedores verificados.
                                Servicios de calidad, precios transparentes, y todo desde la app.
                            </p>

                            <AppDownloadCTA variant="hero" location="personas-sin-convenio" />
                        </div>
                    </div>
                </section>

                {/* ==================== FAQs ==================== */}
                <section className="py-16 md:py-24">
                    <div className="container-lg">
                        <div className="max-w-3xl mx-auto">
                            <h2 className="text-3xl md:text-4xl font-black text-white text-center mb-12">
                                Preguntas frecuentes
                            </h2>

                            <div className="space-y-4">
                                {faqs.map((faq, index) => (
                                    <details
                                        key={index}
                                        className="group p-6 rounded-xl bg-white/5 border border-white/10"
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
                                        <p className="mt-4 text-white/60 leading-relaxed">{faq.answer}</p>
                                    </details>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* ==================== FINAL CTA ==================== */}
                <section className="py-16 md:py-24 bg-[var(--color-navy)]">
                    <div className="container-lg">
                        <div className="max-w-3xl mx-auto text-center">
                            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
                                ¿Listo para empezar?
                            </h2>
                            <p className="text-white/60 text-lg mb-8">
                                Descarga la app y activa tu convenio en minutos.
                            </p>
                            <Link href="/personas/convenios">
                                <Button variant="primary" size="lg">
                                    Activar mi convenio
                                </Button>
                            </Link>
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
}
