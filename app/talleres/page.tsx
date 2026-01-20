'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { TalleresForm } from '@/components/forms/TalleresForm';

/**
 * Talleres Page
 *
 * Workshop recruitment/application page.
 *
 * Narrative:
 * - Exclusivity ("Sello de Aliado Alfred")
 * - Training and digital platform
 * - Reliable payments (no cartera risk)
 * - Protection against unfair warranties
 */

const benefits = [
    {
        icon: '🏆',
        title: 'Sello de Aliado Alfred',
        description:
            'Exclusividad y reconocimiento. Los clientes buscan talleres con nuestro sello de confianza.',
    },
    {
        icon: '📱',
        title: 'Plataforma digital',
        description:
            'Gestiona citas, historial de clientes, y facturación desde una sola app. Todo organizado.',
    },
    {
        icon: '💰',
        title: 'Pagos seguros',
        description:
            'Olvídate de la cartera. Nosotros te pagamos directo, puntual, sin riesgo de impago.',
    },
    {
        icon: '🛡️',
        title: 'Protección en garantías',
        description:
            'Respaldamos tus garantías justas. No más clientes abusando del sistema.',
    },
    {
        icon: '📈',
        title: 'Más clientes',
        description:
            'Accede a una base creciente de usuarios que buscan talleres de confianza.',
    },
    {
        icon: '🎓',
        title: 'Capacitación',
        description:
            'Acceso a entrenamientos y recursos para mejorar tu operación y servicio.',
    },
];

const requirements = [
    'Mínimo 1 año de operación',
    'Capacidad para ofrecer garantía escrita',
    'Disposición para usar nuestra plataforma',
    'Compromiso con la calidad del servicio',
];

export default function TalleresPage() {
    const [showForm, setShowForm] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleFormSuccess = () => {
        setIsSubmitted(true);
    };

    return (
        <div className="min-h-screen">
            {/* ==================== HERO ==================== */}
            <section className="relative py-16 md:py-24 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-navy-radial pointer-events-none" />

                <div className="container-lg relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-white/70 mb-6">
                            <span className="w-2 h-2 rounded-full bg-[var(--color-lime)] animate-pulse" />
                            Red exclusiva de talleres
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
                            Únete a la red de{' '}
                            <span className="text-gradient-lime">talleres aliados Alfred</span>
                        </h1>

                        <p className="text-lg md:text-xl text-white/70 mb-8 max-w-2xl mx-auto">
                            Más clientes, pagos seguros, herramientas digitales, y el respaldo de una marca
                            que tus clientes ya conocen y confían.
                        </p>

                        <Button
                            variant="primary"
                            size="lg"
                            onClick={() => {
                                setShowForm(true);
                                document.getElementById('form-section')?.scrollIntoView({ behavior: 'smooth' });
                            }}
                        >
                            Quiero ser aliado
                        </Button>
                    </div>
                </div>
            </section>

            {/* ==================== BENEFITS ==================== */}
            <section className="py-16 md:py-24 bg-[var(--color-navy)]">
                <div className="container-lg">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
                            Beneficios de ser Aliado Alfred
                        </h2>
                        <p className="text-white/60 max-w-xl mx-auto">
                            No solo conseguirás más clientes. Transformarás cómo operas tu taller.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {benefits.map((benefit, index) => (
                            <div
                                key={index}
                                className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                            >
                                <span className="text-4xl mb-4 block">{benefit.icon}</span>
                                <h3 className="text-lg font-bold text-white mb-2">{benefit.title}</h3>
                                <p className="text-white/60 text-sm">{benefit.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ==================== EXCLUSIVITY SECTION ==================== */}
            <section className="py-16 md:py-24">
                <div className="container-lg">
                    <div className="max-w-4xl mx-auto">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                            <div>
                                <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
                                    El Sello de Aliado Alfred
                                </h2>
                                <p className="text-white/60 mb-6">
                                    No aceptamos a cualquier taller. Nuestros aliados pasan por un proceso
                                    de verificación y se comprometen con estándares de calidad. Por eso el
                                    sello significa algo para tus clientes.
                                </p>

                                <h4 className="text-lg font-bold text-white mb-3">Requisitos básicos:</h4>
                                <ul className="space-y-2">
                                    {requirements.map((req, index) => (
                                        <li key={index} className="flex items-center gap-2 text-white/70">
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
                                            {req}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Seal Placeholder */}
                            <div className="flex justify-center">
                                <div className="w-64 h-64 rounded-full bg-gradient-to-br from-[var(--color-lime)]/20 to-[var(--color-lime)]/5 border-4 border-[var(--color-lime)]/30 flex items-center justify-center">
                                    <div className="text-center">
                                        <div className="text-6xl mb-2">🔧</div>
                                        <div className="text-[var(--color-lime)] font-black text-lg">
                                            ALIADO
                                        </div>
                                        <div className="text-white text-sm font-bold">ALFRED</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ==================== APPLICATION FORM ==================== */}
            <section id="form-section" className="py-16 md:py-24 bg-[var(--color-navy)]">
                <div className="container-lg">
                    <div className="max-w-2xl mx-auto">
                        {!isSubmitted ? (
                            <>
                                <div className="text-center mb-8">
                                    <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
                                        {showForm ? 'Cuéntanos de tu taller' : 'Aplica para ser Aliado'}
                                    </h2>
                                    <p className="text-white/60">
                                        {showForm
                                            ? 'Completa el formulario y te contactaremos para los siguientes pasos.'
                                            : 'Inicia tu proceso de aplicación hoy. Te respondemos en menos de 48 horas.'}
                                    </p>
                                </div>

                                {showForm ? (
                                    <div className="p-6 md:p-8 rounded-2xl bg-white/5 border border-white/10">
                                        <TalleresForm onSuccess={handleFormSuccess} />
                                    </div>
                                ) : (
                                    <div className="text-center">
                                        <Button variant="primary" size="lg" onClick={() => setShowForm(true)}>
                                            Empezar aplicación
                                        </Button>
                                    </div>
                                )}
                            </>
                        ) : (
                            /* Success State */
                            <div className="text-center">
                                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[var(--color-lime)]/20 flex items-center justify-center">
                                    <svg
                                        className="w-10 h-10 text-[var(--color-lime)]"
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
                                </div>
                                <h2 className="text-3xl font-black text-white mb-4">
                                    ¡Aplicación recibida!
                                </h2>
                                <p className="text-white/60 mb-8 max-w-md mx-auto">
                                    Nuestro equipo revisará tu aplicación y te contactaremos en los próximos
                                    días para los siguientes pasos.
                                </p>
                                <p className="text-white/40 text-sm">
                                    ¿Tienes preguntas? Escríbenos a{' '}
                                    <a href="mailto:talleres@alfred.co" className="text-[var(--color-lime)] hover:underline">
                                        talleres@alfred.co
                                    </a>
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
}
