'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { AppDownloadCTA } from '@/components/ui/AppDownloadCTA';
import { ActivationStepper } from '@/components/sections/ActivationStepper';
import { cn } from '@/lib/utils';

/**
 * Convenios Page
 *
 * Partner-specific activation pages with tabs:
 * - Mapfre
 * - Zurich
 * - Itaú
 *
 * Each partner shows:
 * - Benefits
 * - Activation steps (same 4 steps with partner notes)
 * - Download CTA
 * - Link to FAQs
 */

interface PartnerInfo {
    id: string;
    name: string;
    logo: string; // Placeholder path
    tagline: string;
    benefits: string[];
    activationNote: string;
    color: string;
}

const partners: PartnerInfo[] = [
    {
        id: 'mapfre',
        name: 'Mapfre',
        logo: '/assets/logos/mapfre.png',
        tagline: 'Beneficios exclusivos para asegurados Mapfre',
        benefits: [
            'Descuentos en cambio de aceite',
            'Lavado mensual incluido',
            'Revisión pre-técnico mecánica gratis',
            'Descuentos en red de talleres',
            'Grúa incluida (según póliza)',
        ],
        activationNote: 'Debes tener una póliza de auto activa con Mapfre. Usa el mismo correo registrado en tu póliza.',
        color: 'red',
    },
    {
        id: 'zurich',
        name: 'Zurich',
        logo: '/assets/logos/zurich.png',
        tagline: 'Beneficios Prime para clientes Zurich',
        benefits: [
            'Mantenimiento preventivo con descuento',
            'Cambio de llantas a precio preferencial',
            'Descuentos en latonería y pintura',
            'Acceso prioritario a talleres',
            'Asistencia en carretera mejorada',
        ],
        activationNote: 'Necesitas el número de tu póliza Zurich para completar la activación.',
        color: 'blue',
    },
    {
        id: 'itau',
        name: 'Itaú',
        logo: '/assets/logos/itau.png',
        tagline: 'Beneficios para clientes tarjetahabientes Itaú',
        benefits: [
            'Descuentos especiales en todos los servicios',
            'Facilidades de pago con tarjeta Itaú',
            'Cuotas sin interés en servicios mayores',
            'Descuentos adicionales acumulables',
            'Soporte premium',
        ],
        activationNote: 'Activa con el correo registrado en tu tarjeta Itaú.',
        color: 'orange',
    },
];

export default function ConveniosPage() {
    const [activePartner, setActivePartner] = useState<string>('mapfre');

    const currentPartner = partners.find((p) => p.id === activePartner) || partners[0];

    return (
        <div className="min-h-screen">
            {/* ==================== HERO ==================== */}
            <section className="relative py-12 md:py-20 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-navy-radial pointer-events-none" />

                <div className="container-lg relative z-10">
                    <div className="max-w-3xl mx-auto text-center mb-12">
                        <Link
                            href="/personas"
                            className="inline-flex items-center text-white/60 hover:text-white text-sm mb-6 transition-colors"
                        >
                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                            Volver a Personas
                        </Link>

                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4">
                            Activa tu convenio{' '}
                            <span className="text-gradient-lime">Prime</span>
                        </h1>

                        <p className="text-lg text-white/70">
                            Selecciona tu convenio y sigue los pasos para activar tus beneficios.
                        </p>
                    </div>

                    {/* Partner Tabs */}
                    <div className="flex flex-wrap justify-center gap-3 mb-12">
                        {partners.map((partner) => (
                            <button
                                key={partner.id}
                                onClick={() => setActivePartner(partner.id)}
                                className={cn(
                                    'px-6 py-3 rounded-xl font-semibold transition-all',
                                    activePartner === partner.id
                                        ? 'bg-[var(--color-lime)] text-[var(--color-navy-deep)] shadow-lg'
                                        : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white'
                                )}
                            >
                                {partner.name}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* ==================== PARTNER CONTENT ==================== */}
            <section className="py-12 md:py-16 bg-[var(--color-navy)]">
                <div className="container-lg">
                    <div className="max-w-4xl mx-auto">
                        {/* Partner Header */}
                        <div className="text-center mb-12">
                            {/* TODO: Replace with actual partner logo */}
                            <div className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-white/10 flex items-center justify-center text-white/40 text-sm">
                                Logo
                            </div>
                            <h2 className="text-2xl md:text-3xl font-black text-white mb-2">
                                {currentPartner.name}
                            </h2>
                            <p className="text-white/60">{currentPartner.tagline}</p>
                        </div>

                        {/* Benefits */}
                        <div className="mb-12">
                            <h3 className="text-xl font-bold text-white mb-6 text-center">
                                ¿Qué incluye tu convenio?
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {currentPartner.benefits.map((benefit, index) => (
                                    <div
                                        key={index}
                                        className="flex items-start gap-3 p-4 rounded-lg bg-white/5 border border-white/10"
                                    >
                                        <svg
                                            className="w-5 h-5 text-[var(--color-lime)] shrink-0 mt-0.5"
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

                        {/* Activation Steps */}
                        <div className="mb-12">
                            <h3 className="text-xl font-bold text-white mb-6 text-center">
                                Pasos para activar
                            </h3>
                            <ActivationStepper partnerNotes={currentPartner.activationNote} />
                        </div>

                        {/* CTA Section */}
                        <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-[var(--color-lime)]/10 to-transparent border border-[var(--color-lime)]/20">
                            <h3 className="text-2xl font-bold text-white mb-4">
                                ¿Listo para activar?
                            </h3>
                            <p className="text-white/60 mb-6">
                                Descarga la app y sigue los pasos. Toma menos de 5 minutos.
                            </p>
                            <AppDownloadCTA variant="hero" location={`convenios-${currentPartner.id}`} />
                        </div>

                        {/* QR Section */}
                        <div className="mt-12 p-8 rounded-2xl bg-white/5 border border-white/10">
                            <div className="flex flex-col md:flex-row items-center gap-8">
                                <div className="flex-1 text-center md:text-left">
                                    <h3 className="text-xl font-bold text-white mb-2">
                                        Escanea para descargar
                                    </h3>
                                    <p className="text-white/60">
                                        Apunta la cámara de tu celular al código QR y descarga la app directamente.
                                    </p>
                                </div>
                                <div className="w-32 h-32 bg-white rounded-xl p-3">
                                    {/* TODO: Replace with actual QR image */}
                                    <div className="w-full h-full bg-gray-200 rounded flex items-center justify-center">
                                        <span className="text-gray-500 text-xs text-center">
                                            QR Code
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Link to FAQs */}
                        <div className="mt-8 text-center">
                            <Link
                                href="/personas#faqs"
                                className="inline-flex items-center text-[var(--color-blue)] hover:underline"
                            >
                                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                Ver preguntas frecuentes
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ==================== OTHER PARTNERS ==================== */}
            <section className="py-12 md:py-16">
                <div className="container-lg">
                    <div className="text-center mb-8">
                        <h3 className="text-xl font-bold text-white">
                            ¿Tienes otro convenio?
                        </h3>
                    </div>
                    <div className="flex flex-wrap justify-center gap-4">
                        {partners
                            .filter((p) => p.id !== activePartner)
                            .map((partner) => (
                                <button
                                    key={partner.id}
                                    onClick={() => setActivePartner(partner.id)}
                                    className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white/70 hover:bg-white/10 hover:text-white transition-all"
                                >
                                    {partner.name}
                                </button>
                            ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
