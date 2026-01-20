'use client';

import { cn } from '@/lib/utils';

/**
 * Activation Stepper Component
 *
 * Visual 4-step activation flow:
 * 1. Descarga la app (OneLink)
 * 2. Regístrate y registra tu(s) vehículo(s)
 * 3. Activa tu convenio en Prime
 * 4. Disfruta los beneficios
 *
 * Variants:
 * - default: Full size with descriptions
 * - compact: Smaller for inline use
 */

interface ActivationStep {
    number: number;
    title: string;
    description: string;
    icon: React.ReactNode;
}

const defaultSteps: ActivationStep[] = [
    {
        number: 1,
        title: 'Descarga la app',
        description: 'Disponible para iOS y Android. Un clic y listo.',
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
        ),
    },
    {
        number: 2,
        title: 'Regístrate',
        description: 'Tu correo y la placa de tu vehículo. Solo eso.',
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
        ),
    },
    {
        number: 3,
        title: 'Activa tu convenio',
        description: 'En la sección Prime, selecciona tu convenio (Mapfre, Zurich, Itaú).',
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
        ),
    },
    {
        number: 4,
        title: 'Disfruta',
        description: 'Accede a todos los beneficios de tu convenio. ¡Listo!',
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
    },
];

interface ActivationStepperProps {
    steps?: ActivationStep[];
    variant?: 'default' | 'compact';
    className?: string;
    partnerNotes?: string;
}

export function ActivationStepper({
    steps = defaultSteps,
    variant = 'default',
    className = '',
    partnerNotes,
}: ActivationStepperProps) {
    if (variant === 'compact') {
        return (
            <div className={cn('flex flex-wrap justify-center gap-4', className)}>
                {steps.map((step, index) => (
                    <div
                        key={step.number}
                        className="flex items-center gap-2"
                    >
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[var(--color-lime)] text-[var(--color-navy-deep)] text-sm font-bold">
                            {step.number}
                        </div>
                        <span className="text-white/80 text-sm">{step.title}</span>
                        {index < steps.length - 1 && (
                            <svg className="w-4 h-4 text-white/30 mx-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        )}
                    </div>
                ))}
            </div>
        );
    }

    return (
        <div className={cn('', className)}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {steps.map((step, index) => (
                    <div
                        key={step.number}
                        className={cn(
                            'relative p-6 rounded-xl bg-white/5 border border-white/10',
                            'hover:bg-white/10 transition-colors',
                            'animate-slide-up',
                            `delay-${(index + 1) * 100}`
                        )}
                    >
                        {/* Step number badge */}
                        <div className="absolute -top-3 -left-3 flex items-center justify-center w-10 h-10 rounded-full bg-[var(--color-lime)] text-[var(--color-navy-deep)] font-black text-lg shadow-lg">
                            {step.number}
                        </div>

                        {/* Icon */}
                        <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-[var(--color-lime)]/20 text-[var(--color-lime)] mb-4 mt-2">
                            {step.icon}
                        </div>

                        {/* Content */}
                        <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                        <p className="text-white/60 text-sm leading-relaxed">{step.description}</p>

                        {/* Connector line (except last) */}
                        {index < steps.length - 1 && (
                            <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-white/20 to-transparent" />
                        )}
                    </div>
                ))}
            </div>

            {/* Partner-specific notes */}
            {partnerNotes && (
                <div className="mt-6 p-4 rounded-lg bg-[var(--color-blue)]/10 border border-[var(--color-blue)]/20">
                    <p className="text-[var(--color-blue)] text-sm">
                        <strong>Nota:</strong> {partnerNotes}
                    </p>
                </div>
            )}
        </div>
    );
}

export default ActivationStepper;
