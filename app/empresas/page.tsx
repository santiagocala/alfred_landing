'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { EmpresasForm } from '@/components/forms/EmpresasForm';
import { ROICalculator } from '@/components/sections/ROICalculator';
import { trackCalendlyView } from '@/lib/analytics';
import { cn } from '@/lib/utils';

/**
 * Empresas Page
 *
 * B2B Fleet Management landing page.
 *
 * Sections:
 * 1. Hero: "Control total de tu flota"
 * 2. Value props modules
 * 3. Proof points
 * 4. Social proof logos
 * 5. ROI Calculator section
 * 6. Lead form
 * 7. Calendly embed (post-submit)
 */

// Value proposition modules
const valueProps = [
    {
        id: 'software',
        title: 'Software de flota',
        description:
            'Registro de vehículos, planes de mantenimiento, recordatorios automáticos, guantera digital, dashboards en tiempo real.',
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2"
                />
            </svg>
        ),
        features: [
            'Registro centralizado de vehículos',
            'Planes de mantenimiento preventivo',
            'Recordatorios automáticos',
            'Guantera digital (documentos)',
            'Dashboards e informes',
            'GPS y kilometraje en tiempo real',
        ],
    },
    {
        id: 'red',
        title: 'Red de proveedores',
        description:
            'Talleres y servicios con garantía, precios negociados, y soporte cuando hay problemas. Sin riesgo de garantías injustas.',
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
            </svg>
        ),
        features: [
            'Aceite y lubricantes',
            'Lavado y polichado',
            'Grúas y asistencia',
            'Llantas',
            'Reparaciones mecánicas',
            'Garantías respaldadas',
        ],
    },
    {
        id: 'operaciones',
        title: 'Excelencia operativa',
        description:
            'Prioridad en talleres, enrutamiento inteligente a disponibilidad, y movilización de conductores cuando se necesita.',
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                />
            </svg>
        ),
        features: [
            'Prioridad en red de talleres',
            'Rutas a talleres con disponibilidad',
            'Movilización de conductores',
            'Grúas en la red',
            'Soporte operativo 24/7',
        ],
    },
    {
        id: 'cumplimiento',
        title: 'Reportes y cumplimiento',
        description:
            'Informes detallados, integración con PESV, y todo lo que necesitas para auditorías y compliance.',
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
            </svg>
        ),
        features: [
            'Reportes de costos por vehículo',
            'Historial completo de servicios',
            'Integración PESV',
            'Alertas de vencimientos',
            'Exportación de datos',
        ],
    },
];

// Proof points with claims
const proofPoints = [
    {
        metric: '~10%',
        description: 'Ahorro en costos de mantenimiento con nuestra red',
        icon: '💰',
    },
    {
        metric: '~40%',
        description: 'Reducción de tiempo de vehículos en taller',
        icon: '⏱️',
    },
    {
        metric: '100%',
        description: 'Visibilidad de tu flota en un solo lugar',
        icon: '📊',
    },
];

// Social proof logos (placeholders)
const socialProofLogos = [
    'Empresa 1',
    'Empresa 2',
    'Empresa 3',
    'Empresa 4',
    'Empresa 5',
];

export default function EmpresasPage() {
    const [showForm, setShowForm] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [activeModule, setActiveModule] = useState<string | null>(null);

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
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-white/70 mb-6">
                            <span className="w-2 h-2 rounded-full bg-[var(--color-blue)] animate-pulse" />
                            Para flotas de 10+ vehículos
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
                            Control total de tu flota{' '}
                            <span className="text-gradient-blue">+ red de proveedores confiable</span>
                        </h1>

                        <p className="text-lg md:text-xl text-white/70 mb-8 max-w-2xl mx-auto">
                            Software de gestión, talleres con garantía, y todo lo que tu operación necesita.
                            Menos costos, menos tiempo parado, más control.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Button
                                variant="secondary"
                                size="lg"
                                onClick={() => {
                                    setShowForm(true);
                                    document.getElementById('form-section')?.scrollIntoView({ behavior: 'smooth' });
                                }}
                            >
                                Solicitar demo
                            </Button>
                            <a href="#calculadora">
                                <Button variant="outline" size="lg">
                                    Calcular ahorro
                                </Button>
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* ==================== VALUE PROPS ==================== */}
            <section className="py-16 md:py-24 bg-[var(--color-navy)]">
                <div className="container-lg">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
                            Todo lo que tu flota necesita
                        </h2>
                        <p className="text-white/60 max-w-xl mx-auto">
                            Módulos integrados para cubrir cada aspecto de la gestión de tu flota.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {valueProps.map((prop) => (
                            <div
                                key={prop.id}
                                className={cn(
                                    'p-6 rounded-2xl border transition-all cursor-pointer',
                                    activeModule === prop.id
                                        ? 'bg-[var(--color-blue)]/10 border-[var(--color-blue)]'
                                        : 'bg-white/5 border-white/10 hover:bg-white/10'
                                )}
                                onClick={() => setActiveModule(activeModule === prop.id ? null : prop.id)}
                            >
                                <div className="flex items-start gap-4">
                                    <div className="flex-shrink-0 w-14 h-14 flex items-center justify-center rounded-xl bg-[var(--color-blue)]/20 text-[var(--color-blue)]">
                                        {prop.icon}
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-xl font-bold text-white mb-2">{prop.title}</h3>
                                        <p className="text-white/60 text-sm">{prop.description}</p>

                                        {/* Expanded features */}
                                        {activeModule === prop.id && (
                                            <ul className="mt-4 space-y-2">
                                                {prop.features.map((feature, i) => (
                                                    <li key={i} className="flex items-center gap-2 text-white/70 text-sm">
                                                        <svg
                                                            className="w-4 h-4 text-[var(--color-lime)]"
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
                                                        {feature}
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>

                                    <svg
                                        className={cn(
                                            'w-5 h-5 text-white/40 transition-transform',
                                            activeModule === prop.id && 'rotate-180'
                                        )}
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ==================== PROOF POINTS ==================== */}
            <section className="py-16 md:py-20">
                <div className="container-lg">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {proofPoints.map((point, index) => (
                            <div
                                key={index}
                                className="p-6 rounded-2xl bg-white/5 border border-white/10 text-center"
                            >
                                <span className="text-4xl mb-4 block">{point.icon}</span>
                                <div className="text-4xl md:text-5xl font-black text-[var(--color-lime)] mb-2">
                                    {point.metric}
                                </div>
                                <p className="text-white/60 text-sm">{point.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ==================== SOCIAL PROOF ==================== */}
            <section className="py-12 bg-[var(--color-navy)] border-y border-white/10">
                <div className="container-lg">
                    <p className="text-center text-white/40 text-sm mb-6">
                        Empresas que confían en Alfred
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-8">
                        {socialProofLogos.map((logo, index) => (
                            <div
                                key={index}
                                className="w-24 h-12 flex items-center justify-center rounded bg-white/5 text-white/30 text-xs"
                            >
                                {/* TODO: Replace with actual logos */}
                                {logo}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ==================== ROI CALCULATOR ==================== */}
            <section id="calculadora" className="py-16 md:py-24">
                <div className="container-lg">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
                            Cotizador & ROI B2B
                        </h2>
                        <p className="text-white/60 max-w-2xl mx-auto">
                            Calcula tu inversión y estima cuánto podrías ahorrar con Alfred según el tamaño de tu flota.
                        </p>
                    </div>

                    <ROICalculator />
                </div>
            </section>

            {/* ==================== LEAD FORM ==================== */}
            <section id="form-section" className="py-16 md:py-24 bg-[var(--color-navy)]">
                <div className="container-lg">
                    <div className="max-w-2xl mx-auto">
                        {!isSubmitted ? (
                            <>
                                <div className="text-center mb-8">
                                    <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
                                        {showForm ? 'Cuéntanos de tu flota' : '¿Listo para empezar?'}
                                    </h2>
                                    <p className="text-white/60">
                                        {showForm
                                            ? 'Completa el formulario y te contactaremos en menos de 24 horas.'
                                            : 'Solicita una demo personalizada y te mostramos cómo Alfred puede ayudarte.'}
                                    </p>
                                </div>

                                {showForm ? (
                                    <div className="p-6 md:p-8 rounded-2xl bg-white/5 border border-white/10">
                                        <EmpresasForm onSuccess={handleFormSuccess} />
                                    </div>
                                ) : (
                                    <div className="text-center">
                                        <Button variant="secondary" size="lg" onClick={() => setShowForm(true)}>
                                            Solicitar demo
                                        </Button>
                                    </div>
                                )}
                            </>
                        ) : (
                            /* Success State with Calendly */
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
                                <h2 className="text-3xl font-black text-white mb-4">¡Recibimos tu solicitud!</h2>
                                <p className="text-white/60 mb-8">
                                    Uno de nuestros especialistas te contactará pronto. Si quieres, agenda
                                    directamente una llamada:
                                </p>

                                {/* Calendly Embed Placeholder */}
                                <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                                    {calendlyUrl ? (
                                        <iframe
                                            src={calendlyUrl}
                                            width="100%"
                                            height="600"
                                            frameBorder="0"
                                            title="Agendar demo"
                                        />
                                    ) : (
                                        <div className="py-12 text-center">
                                            <p className="text-white/60 mb-4">
                                                Agenda una llamada directamente con nuestro equipo.
                                            </p>
                                            <Button variant="secondary" disabled>
                                                Calendly no configurado
                                            </Button>
                                            <p className="text-white/40 text-xs mt-4">
                                                Te contactaremos pronto por correo o WhatsApp.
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
