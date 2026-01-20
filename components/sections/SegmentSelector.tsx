'use client';

import Link from 'next/link';
import { cn } from '@/lib/utils';
import { trackSegmentSelected } from '@/lib/analytics';

/**
 * Segment Selector Component
 *
 * Three interactive cards for:
 * - Personas (B2C)
 * - Empresas (B2B fleets)
 * - Talleres (workshops)
 *
 * Each card links to the respective page and tracks analytics.
 */

interface SegmentCard {
    id: 'persona' | 'empresa' | 'taller';
    title: string;
    description: string;
    href: string;
    icon: React.ReactNode;
    color: 'lime' | 'blue';
}

const segments: SegmentCard[] = [
    {
        id: 'persona',
        title: 'Personas',
        description: 'Mantenimiento para tu vehículo personal. Activa tu convenio o usa Alfred sin compromiso.',
        href: '/personas',
        color: 'lime',
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
        ),
    },
    {
        id: 'empresa',
        title: 'Empresas',
        description: 'Control total de tu flota. Software, proveedores confiables, y reportes en un solo lugar.',
        href: '/empresas',
        color: 'blue',
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
        ),
    },
    {
        id: 'taller',
        title: 'Talleres',
        description: 'Únete a nuestra red de aliados. Más clientes, pagos seguros, y herramientas digitales.',
        href: '/talleres',
        color: 'blue',
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        ),
    },
];

export function SegmentSelector() {
    const handleSegmentClick = (segmentId: 'persona' | 'empresa' | 'taller') => {
        trackSegmentSelected(segmentId);
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {segments.map((segment, index) => (
                <Link
                    key={segment.id}
                    href={segment.href}
                    onClick={() => handleSegmentClick(segment.id)}
                    className={cn(
                        'group relative overflow-hidden rounded-2xl p-6 md:p-8',
                        'border border-white/10 bg-white/5',
                        'transition-all duration-300 ease-out',
                        'hover:border-white/20 hover:bg-white/10',
                        'hover:scale-[1.02] hover:shadow-xl',
                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
                        segment.color === 'lime'
                            ? 'focus-visible:ring-[var(--color-lime)] hover:shadow-[var(--shadow-glow-lime)]'
                            : 'focus-visible:ring-[var(--color-blue)] hover:shadow-[var(--shadow-glow-blue)]',
                        'animate-slide-up',
                        index === 0 ? 'delay-100' : index === 1 ? 'delay-200' : 'delay-300'
                    )}
                >
                    {/* Icon */}
                    <div
                        className={cn(
                            'inline-flex items-center justify-center w-14 h-14 rounded-xl mb-4',
                            'transition-transform duration-300 group-hover:scale-110',
                            segment.color === 'lime'
                                ? 'bg-[var(--color-lime)]/20 text-[var(--color-lime)]'
                                : 'bg-[var(--color-blue)]/20 text-[var(--color-blue)]'
                        )}
                    >
                        {segment.icon}
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-gradient-lime transition-all">
                        {segment.title}
                    </h3>
                    <p className="text-white/60 text-sm leading-relaxed">
                        {segment.description}
                    </p>

                    {/* Arrow indicator */}
                    <div className="absolute bottom-6 right-6 opacity-0 transform translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
                        <svg
                            className={cn(
                                'w-6 h-6',
                                segment.color === 'lime'
                                    ? 'text-[var(--color-lime)]'
                                    : 'text-[var(--color-blue)]'
                            )}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M17 8l4 4m0 0l-4 4m4-4H3"
                            />
                        </svg>
                    </div>

                    {/* Gradient overlay on hover */}
                    <div
                        className={cn(
                            'absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none',
                            segment.color === 'lime'
                                ? 'bg-gradient-to-br from-[var(--color-lime)]/5 to-transparent'
                                : 'bg-gradient-to-br from-[var(--color-blue)]/5 to-transparent'
                        )}
                    />
                </Link>
            ))}
        </div>
    );
}

export default SegmentSelector;
