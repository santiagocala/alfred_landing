import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { generateMetadata as generateMeta } from '@/lib/seo';

/**
 * Nosotros Page
 *
 * Culture and talent attraction page.
 * Tone: High bar, "difícil entrar", exclusive.
 */

export const metadata = generateMeta({
    title: 'Nosotros - Conoce al equipo Alfred',
    description:
        'Somos un equipo apasionado construyendo el futuro del mantenimiento vehicular. Conoce nuestra cultura y únete a nosotros.',
    path: '/nosotros',
});

const values = [
    {
        icon: '🚀',
        title: 'Movemos rápido',
        description: 'Preferimos lanzar e iterar que esperar la perfección. Aprendemos haciendo.',
    },
    {
        icon: '🎯',
        title: 'Obsesión por el usuario',
        description: 'Cada decisión empieza con: ¿esto mejora la vida de nuestros usuarios?',
    },
    {
        icon: '🤝',
        title: 'Confianza radical',
        description: 'Contratamos adultos. Confiamos y damos autonomía. Esperamos resultados.',
    },
    {
        icon: '📈',
        title: 'Barra alta',
        description: 'Buscamos gente excepcional. No todo el mundo entra. Y eso está bien.',
    },
    {
        icon: '💡',
        title: 'Curiosidad infinita',
        description: 'Preguntamos "por qué" todo el tiempo. Nunca dejamos de aprender.',
    },
    {
        icon: '🏆',
        title: 'Ownership total',
        description: 'Si ves un problema, es tu problema. Actuamos como dueños.',
    },
];

const benefits = [
    'Trabajo remoto (o híbrido si estás en Bogotá)',
    'Equipos pequeños, impacto grande',
    'Stock options',
    'Salud complementaria',
    'Desarrollo profesional',
    'Vacaciones flexibles',
];

export default function NosotrosPage() {
    // Notion jobs URL from env or placeholder
    const notionJobsUrl = process.env.NEXT_PUBLIC_NOTION_JOBS_URL || '#';

    return (
        <div className="min-h-screen">
            {/* ==================== HERO ==================== */}
            <section className="relative py-20 md:py-32 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-navy-radial pointer-events-none" />

                <div className="container-lg relative z-10">
                    <div className="max-w-3xl mx-auto text-center">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
                            Construimos el futuro del{' '}
                            <span className="text-gradient-lime">mantenimiento vehicular</span>
                        </h1>

                        <p className="text-lg md:text-xl text-white/70 mb-8">
                            Somos un equipo pequeño haciendo cosas grandes. Si buscas un lugar donde
                            tu trabajo importe de verdad, sigue leyendo.
                        </p>

                        <a href={notionJobsUrl} target="_blank" rel="noopener noreferrer">
                            <Button variant="primary" size="lg">
                                Ver vacantes
                            </Button>
                        </a>
                    </div>
                </div>
            </section>

            {/* ==================== MISSION ==================== */}
            <section className="py-16 md:py-24 bg-[var(--color-navy)]">
                <div className="container-lg">
                    <div className="max-w-3xl mx-auto text-center">
                        <h2 className="text-3xl md:text-4xl font-black text-white mb-6">
                            Nuestra misión
                        </h2>
                        <p className="text-xl text-white/70 leading-relaxed">
                            Hacer que mantener un vehículo sea tan fácil como pedir comida a domicilio.
                            Sin estrés, sin sorpresas, sin perder tiempo.
                        </p>
                    </div>
                </div>
            </section>

            {/* ==================== VALUES ==================== */}
            <section className="py-16 md:py-24">
                <div className="container-lg">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
                            Cómo trabajamos
                        </h2>
                        <p className="text-white/60 max-w-xl mx-auto">
                            Estos son los principios que guían todo lo que hacemos.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {values.map((value, index) => (
                            <div
                                key={index}
                                className="p-6 rounded-2xl bg-white/5 border border-white/10"
                            >
                                <span className="text-4xl mb-4 block">{value.icon}</span>
                                <h3 className="text-lg font-bold text-white mb-2">{value.title}</h3>
                                <p className="text-white/60 text-sm">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ==================== HIGH BAR ==================== */}
            <section className="py-16 md:py-24 bg-[var(--color-navy)]">
                <div className="container-lg">
                    <div className="max-w-3xl mx-auto">
                        <div className="p-8 rounded-2xl bg-gradient-to-br from-[var(--color-lime)]/10 to-transparent border border-[var(--color-lime)]/20">
                            <h2 className="text-2xl md:text-3xl font-black text-white mb-4">
                                No es fácil entrar
                            </h2>
                            <p className="text-white/70 mb-6">
                                Y es intencional. Buscamos personas excepcionales que eleven el nivel
                                del equipo. Nuestro proceso es exigente porque queremos asegurarnos de
                                que sea un match para ambos lados.
                            </p>
                            <p className="text-white/70">
                                Si te gustan los retos, te frustras con la mediocridad, y quieres trabajar
                                con gente que te empuje a ser mejor, probablemente encajes bien.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ==================== BENEFITS ==================== */}
            <section className="py-16 md:py-24">
                <div className="container-lg">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
                            Lo que ofrecemos
                        </h2>
                    </div>

                    <div className="max-w-2xl mx-auto">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {benefits.map((benefit, index) => (
                                <div
                                    key={index}
                                    className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10"
                                >
                                    <svg
                                        className="w-5 h-5 text-[var(--color-lime)]"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M5 13l4 4L19 7"
                                        />
                                    </svg>
                                    <span className="text-white/80">{benefit}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ==================== CTA ==================== */}
            <section className="py-16 md:py-24 bg-[var(--color-navy)]">
                <div className="container-lg">
                    <div className="max-w-2xl mx-auto text-center">
                        <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
                            ¿Te interesa?
                        </h2>
                        <p className="text-white/60 mb-8">
                            Revisa nuestras vacantes abiertas. Si no hay algo para ti ahora,
                            déjanos tu correo y te avisamos cuando haya.
                        </p>
                        <a href={notionJobsUrl} target="_blank" rel="noopener noreferrer">
                            <Button variant="primary" size="lg">
                                Ver vacantes
                            </Button>
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
