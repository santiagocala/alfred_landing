'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { AlianzasForm } from '@/components/forms/AlianzasForm';
import { trackCalendlyView } from '@/lib/analytics';

/**
 * Alianzas Page (B2B2C Partners)
 *
 * For partners like insurers, banks, leasing companies.
 * Qualification: >10,000 exposed vehicles/users in Colombia.
 */

const benefits = [
    {
        icon: '🎁',
        title: 'Beneficios de valor',
        description: 'Ofrece servicios de mantenimiento con descuentos exclusivos a tus clientes.',
    },
    {
        icon: '😊',
        title: 'Satisfacción del cliente',
        description: 'Tus clientes reciben valor agregado real que usan y agradecen.',
    },
    {
        icon: '📊',
        title: 'Datos y reportes',
        description: 'Visibilidad del uso de beneficios y métricas de engagement.',
    },
    {
        icon: '🔧',
        title: 'Operación simple',
        description: 'Nosotros gestionamos toda la red de proveedores y el soporte.',
    },
];

const partnerTypes = [
    { name: 'Aseguradoras', logo: '🏢', example: 'Mapfre, Zurich, Sura' },
    { name: 'Bancos', logo: '🏦', example: 'Itaú, Bancolombia, Davivienda' },
    { name: 'Leasing/Renting', logo: '🚗', example: 'Finanzauto, Renting Colombia' },
    { name: 'Corporativos', logo: '🏗️', example: 'Empresas con +500 empleados' },
];

export default function AlianzasPage() {
    const [showForm, setShowForm] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleFormSuccess = () => {
        setIsSubmitted(true);
        trackCalendlyView();
    };

    const calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_URL;

    return (
        <div className="min-h-screen">
            {/* ==================== HERO ==================== */}
            <section className="relative py-16 md:py-24 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-navy-radial pointer-events-none" />

                <div className="container-lg relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-blue)]/10 border border-[var(--color-blue)]/30 text-sm text-[var(--color-blue)] mb-6">
                            <span>B2B2C</span>
                            <span>•</span>
                            <span>+10,000 usuarios</span>
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
                            Lleva beneficios de{' '}
                            <span className="text-gradient-blue">movilidad y mantenimiento</span>{' '}
                            a tus usuarios
                        </h1>

                        <p className="text-lg md:text-xl text-white/70 mb-8 max-w-2xl mx-auto">
                            Ofrece a tus clientes acceso a servicios de mantenimiento con descuentos,
                            asistencia, y más. Nosotros lo operamos, tú ganas en satisfacción.
                        </p>

                        <Button
                            variant="secondary"
                            size="lg"
                            onClick={() => {
                                setShowForm(true);
                                document.getElementById('form-section')?.scrollIntoView({ behavior: 'smooth' });
                            }}
                        >
                            Explorar alianza
                        </Button>
                    </div>
                </div>
            </section>

            {/* ==================== QUALIFICATION NOTE ==================== */}
            <section className="py-8 bg-[var(--color-navy)] border-y border-white/10">
                <div className="container-lg">
                    <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-center md:text-left">
                        <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[var(--color-blue)]/20 text-[var(--color-blue)]">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <p className="text-white/60">
                            <strong className="text-white">Nota de calificación:</strong> Actualmente
                            priorizamos alianzas con organizaciones que tengan{' '}
                            <span className="text-[var(--color-blue)]">+10,000 usuarios o vehículos</span>{' '}
                            expuestos en Colombia.
                        </p>
                    </div>
                </div>
            </section>

            {/* ==================== PARTNER TYPES ==================== */}
            <section className="py-16 md:py-24">
                <div className="container-lg">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
                            ¿Con quién trabajamos?
                        </h2>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                        {partnerTypes.map((type, index) => (
                            <div
                                key={index}
                                className="p-6 rounded-2xl bg-white/5 border border-white/10 text-center hover:bg-white/10 transition-colors"
                            >
                                <span className="text-4xl mb-3 block">{type.logo}</span>
                                <h3 className="text-lg font-bold text-white mb-1">{type.name}</h3>
                                <p className="text-white/50 text-xs">{type.example}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ==================== BENEFITS ==================== */}
            <section className="py-16 md:py-24 bg-[var(--color-navy)]">
                <div className="container-lg">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
                            ¿Por qué aliarse con Alfred?
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {benefits.map((benefit, index) => (
                            <div
                                key={index}
                                className="p-6 rounded-2xl bg-white/5 border border-white/10"
                            >
                                <span className="text-4xl mb-4 block">{benefit.icon}</span>
                                <h3 className="text-lg font-bold text-white mb-2">{benefit.title}</h3>
                                <p className="text-white/60 text-sm">{benefit.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ==================== FORM SECTION ==================== */}
            <section id="form-section" className="py-16 md:py-24">
                <div className="container-lg">
                    <div className="max-w-2xl mx-auto">
                        {!isSubmitted ? (
                            <>
                                <div className="text-center mb-8">
                                    <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
                                        {showForm ? 'Cuéntanos de tu organización' : 'Exploremos una alianza'}
                                    </h2>
                                    <p className="text-white/60">
                                        {showForm
                                            ? 'Completa el formulario y nos pondremos en contacto.'
                                            : 'Agenda una conversación exploratoria con nuestro equipo de alianzas.'}
                                    </p>
                                </div>

                                {showForm ? (
                                    <div className="p-6 md:p-8 rounded-2xl bg-[var(--color-navy)] border border-white/10">
                                        <AlianzasForm onSuccess={handleFormSuccess} />
                                    </div>
                                ) : (
                                    <div className="text-center">
                                        <Button variant="secondary" size="lg" onClick={() => setShowForm(true)}>
                                            Iniciar conversación
                                        </Button>
                                    </div>
                                )}
                            </>
                        ) : (
                            /* Success State with Calendly */
                            <div className="text-center">
                                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[var(--color-blue)]/20 flex items-center justify-center">
                                    <svg
                                        className="w-10 h-10 text-[var(--color-blue)]"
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
                                <h2 className="text-3xl font-black text-white mb-4">¡Gracias por tu interés!</h2>
                                <p className="text-white/60 mb-8">
                                    Nuestro equipo de alianzas te contactará pronto. Si prefieres, agenda directamente:
                                </p>

                                {/* Calendly Placeholder */}
                                <div className="p-6 rounded-2xl bg-[var(--color-navy)] border border-white/10">
                                    {calendlyUrl ? (
                                        <iframe
                                            src={calendlyUrl}
                                            width="100%"
                                            height="600"
                                            frameBorder="0"
                                            title="Agendar llamada"
                                        />
                                    ) : (
                                        <div className="py-12 text-center">
                                            <p className="text-white/60 mb-4">
                                                Te contactaremos en los próximos días hábiles.
                                            </p>
                                            <p className="text-white/40 text-xs">
                                                ¿Preguntas? Escribe a{' '}
                                                <a
                                                    href="mailto:alianzas@alfred.co"
                                                    className="text-[var(--color-blue)] hover:underline"
                                                >
                                                    alianzas@alfred.co
                                                </a>
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
}
