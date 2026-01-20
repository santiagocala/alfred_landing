'use client';

import { useState, useMemo } from 'react';
import { cn, formatCurrency } from '@/lib/utils';

/**
 * ROI Calculator Component
 *
 * Two tabs:
 * 1. Cotizador - Pricing/Quote calculator
 * 2. Ahorro en Mantenimientos - Savings calculator
 *
 * Based on user screenshots.
 */

// Pricing tiers
const PLAN_TIERS = [
    {
        id: 'basico',
        level: 1,
        name: 'Gestión y Admin. de Flota',
        subtitle: 'GESTIÓN ESENCIAL',
        price: 500000, // Base price
        pricePerVehicle: 0,
        features: ['Mi Garaje', 'Solicitar Servicio', 'Mis Servicios'],
    },
    {
        id: 'pro',
        level: 2,
        name: 'Plan Pro',
        subtitle: 'PREVENCIÓN ACTIVA',
        price: 500000,
        pricePerVehicle: 42000,
        features: [
            'Incluye todo lo del Básico +',
            'Guantera Virtual',
            'Multas y Vencimientos',
            'Mapa en vivo',
            'Planes de Mantenimiento',
            'Dashboards Estándar',
        ],
    },
    {
        id: 'enterprise',
        level: 3,
        name: 'Enterprise',
        subtitle: 'INTELIGENCIA TOTAL',
        price: 500000,
        pricePerVehicle: 65000,
        features: [
            'Incluye todo lo del Pro +',
            'Inspecciones Vehiculares',
            'Dashboards Personalizados',
        ],
    },
];

// In-plant advisor pricing
const IN_PLANT_ADVISOR_PRICE = 3500000;

// Savings calculation constants
const SAVINGS_PREVENTIVE_PERCENT = 0.1; // 10% savings on preventive
const SAVINGS_CORRECTIVE_PERCENT = 0.2; // 20% savings on corrective

export function ROICalculator() {
    const [activeTab, setActiveTab] = useState<'cotizador' | 'ahorro'>('cotizador');

    return (
        <div className="rounded-2xl overflow-hidden bg-[var(--color-navy)] border border-white/10">
            {/* Tab Headers */}
            <div className="flex justify-center p-4 border-b border-white/10">
                <div className="inline-flex rounded-full bg-[var(--color-navy-deep)] p-1">
                    <button
                        onClick={() => setActiveTab('cotizador')}
                        className={cn(
                            'px-6 py-2 rounded-full text-sm font-medium transition-all',
                            activeTab === 'cotizador'
                                ? 'bg-[var(--color-lime)] text-[var(--color-navy-deep)]'
                                : 'text-white/60 hover:text-white'
                        )}
                    >
                        <span className="flex items-center gap-2">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                            </svg>
                            Cotizador
                        </span>
                    </button>
                    <button
                        onClick={() => setActiveTab('ahorro')}
                        className={cn(
                            'px-6 py-2 rounded-full text-sm font-medium transition-all',
                            activeTab === 'ahorro'
                                ? 'bg-[var(--color-lime)] text-[var(--color-navy-deep)]'
                                : 'text-white/60 hover:text-white'
                        )}
                    >
                        <span className="flex items-center gap-2">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            Ahorro en Mantenimientos
                        </span>
                    </button>
                </div>
            </div>

            {/* Tab Content */}
            <div className="p-6">
                {activeTab === 'cotizador' ? <CotizadorTab /> : <AhorroTab />}
            </div>
        </div>
    );
}

/**
 * Cotizador Tab - Pricing Calculator
 */
function CotizadorTab() {
    const [vehiculos, setVehiculos] = useState(20);
    const [talleresPropios, setTalleresPropios] = useState(0);
    const [selectedPlan, setSelectedPlan] = useState('pro');
    const [includeInPlant, setIncludeInPlant] = useState(false);

    const selectedPlanData = PLAN_TIERS.find((p) => p.id === selectedPlan)!;

    // Calculate pricing
    const pricing = useMemo(() => {
        const gestionFlota = 500000; // Base fleet management
        const tecnologiaFlota = selectedPlanData.pricePerVehicle * vehiculos;
        const inPlantCost = includeInPlant ? IN_PLANT_ADVISOR_PRICE : 0;
        const totalMensual = gestionFlota + tecnologiaFlota + inPlantCost;

        // Estimated annual impact (rough estimate: ~60x monthly)
        const impactoAnual = totalMensual * 60;

        return {
            gestionFlota,
            tecnologiaFlota,
            inPlantCost,
            totalMensual,
            impactoAnual,
        };
    }, [vehiculos, selectedPlanData, includeInPlant]);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column - Configuration */}
            <div className="space-y-6">
                <div>
                    <h3 className="text-[var(--color-lime)] font-bold mb-4 flex items-center gap-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        Configuración de Flota
                    </h3>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-white/60 text-sm block mb-2">Número de Vehículos</label>
                            <input
                                type="number"
                                min="1"
                                max="1000"
                                value={vehiculos}
                                onChange={(e) => setVehiculos(Math.max(1, parseInt(e.target.value) || 1))}
                                className="w-full px-4 py-3 rounded-xl bg-[var(--color-navy-deep)] border border-white/20 text-white focus:outline-none focus:border-[var(--color-lime)]"
                            />
                        </div>
                        <div>
                            <label className="text-white/60 text-sm block mb-2">Talleres Propios</label>
                            <div className="flex items-center gap-2">
                                <input
                                    type="number"
                                    min="0"
                                    max="100"
                                    value={talleresPropios}
                                    onChange={(e) => setTalleresPropios(Math.max(0, parseInt(e.target.value) || 0))}
                                    className="w-full px-4 py-3 rounded-xl bg-[var(--color-navy-deep)] border border-white/20 text-white focus:outline-none focus:border-[var(--color-lime)]"
                                />
                                <span className="text-white/40 text-sm">Talleres</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Plan Selection */}
                <div>
                    <label className="text-white/60 text-sm block mb-3">Nivel de Tecnología</label>
                    <div className="grid grid-cols-3 gap-3">
                        {PLAN_TIERS.map((plan) => (
                            <div
                                key={plan.id}
                                onClick={() => setSelectedPlan(plan.id)}
                                className={cn(
                                    'p-4 rounded-xl border cursor-pointer transition-all relative',
                                    selectedPlan === plan.id
                                        ? 'bg-[var(--color-blue)]/10 border-[var(--color-blue)]'
                                        : 'bg-[var(--color-navy-deep)] border-white/10 hover:border-white/20'
                                )}
                            >
                                {selectedPlan === plan.id && (
                                    <div className="absolute top-2 right-2 w-5 h-5 bg-[var(--color-blue)] rounded-full flex items-center justify-center">
                                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                )}
                                <span className="text-white/40 text-xs">NIVEL {plan.level}</span>
                                <h4 className="text-white font-bold text-sm mt-1">{plan.name}</h4>
                                <p className="text-white/40 text-xs mt-1">{plan.subtitle}</p>

                                {plan.features.length > 0 && (
                                    <ul className="mt-3 space-y-1">
                                        {plan.features.slice(0, 4).map((feature, i) => (
                                            <li key={i} className="text-white/50 text-xs flex items-start gap-1">
                                                <svg className="w-3 h-3 text-[var(--color-lime)] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                </svg>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                )}

                                <button
                                    className={cn(
                                        'w-full mt-4 py-2 rounded-lg text-xs font-medium transition-all',
                                        selectedPlan === plan.id
                                            ? 'bg-[var(--color-lime)] text-[var(--color-navy-deep)]'
                                            : 'bg-white/10 text-white/60 hover:bg-white/20'
                                    )}
                                >
                                    {selectedPlan === plan.id ? 'Seleccionado' : 'Elegir'}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* In-Plant Advisor Toggle */}
                <div className="p-4 rounded-xl bg-[var(--color-navy-deep)] border border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                            <svg className="w-5 h-5 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                        </div>
                        <div>
                            <h4 className="text-white font-medium text-sm">¿Incluir Asesor In-Plant?</h4>
                            <p className="text-white/40 text-xs">Experto dedicado en tus instalaciones.</p>
                        </div>
                    </div>
                    <button
                        onClick={() => setIncludeInPlant(!includeInPlant)}
                        className={cn(
                            'w-12 h-6 rounded-full transition-all relative',
                            includeInPlant ? 'bg-[var(--color-lime)]' : 'bg-white/20'
                        )}
                    >
                        <div
                            className={cn(
                                'w-5 h-5 rounded-full bg-white absolute top-0.5 transition-all',
                                includeInPlant ? 'right-0.5' : 'left-0.5'
                            )}
                        />
                    </button>
                </div>
            </div>

            {/* Right Column - Results */}
            <div className="p-6 rounded-2xl bg-[var(--color-navy-deep)] border border-white/10">
                <h3 className="text-white text-xl font-bold mb-6">Resumen de Inversión</h3>

                <div className="space-y-4 mb-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <svg className="w-4 h-4 text-[var(--color-lime)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span className="text-white/70 text-sm">Gestión y Admin. de Flota</span>
                        </div>
                        <span className="text-white font-medium">{formatCurrency(pricing.gestionFlota)}</span>
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <svg className="w-4 h-4 text-[var(--color-blue)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <div>
                                <span className="text-white/70 text-sm">Tecnología Flota</span>
                                <p className="text-white/40 text-xs">{vehiculos} veh. x {formatCurrency(selectedPlanData.pricePerVehicle)}</p>
                            </div>
                        </div>
                        <span className="text-white font-medium">{formatCurrency(pricing.tecnologiaFlota)}</span>
                    </div>

                    {includeInPlant && (
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <svg className="w-4 h-4 text-[var(--color-lime)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span className="text-white/70 text-sm">Asesor In-Plant</span>
                            </div>
                            <span className="text-white font-medium">{formatCurrency(pricing.inPlantCost)}</span>
                        </div>
                    )}
                </div>

                {/* Impact Box */}
                <div className="p-4 rounded-xl bg-gradient-to-br from-[var(--color-lime)]/10 to-transparent border border-[var(--color-lime)]/20 mb-6">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-white/60 text-xs uppercase tracking-wide">Impacto Financiero Proyectado</span>
                        <svg className="w-8 h-8 text-[var(--color-lime)]/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                        </svg>
                    </div>
                    <div className="text-3xl font-black text-[var(--color-lime)]">
                        {formatCurrency(pricing.impactoAnual)} <span className="text-lg font-normal text-white/60">/año</span>
                    </div>
                    <p className="text-white/50 text-xs mt-2">
                        Este sistema tiene un potencial de generar este ahorro anual. Su inversión representa aprox. el <span className="text-[var(--color-lime)]">20%</span> del beneficio total proyectado.
                    </p>
                </div>

                {/* Monthly Total */}
                <div className="text-center">
                    <span className="text-white/40 text-xs uppercase tracking-wide">Total Mensual</span>
                    <div className="text-4xl font-black text-[var(--color-lime)] mt-1">
                        {formatCurrency(pricing.totalMensual)}
                    </div>
                    <p className="text-white/40 text-xs mt-1">* Valores antes de IVA</p>
                </div>

                {/* Info Note */}
                <div className="mt-6 p-4 rounded-xl bg-[var(--color-blue)]/10 border border-[var(--color-blue)]/20 flex items-start gap-3">
                    <svg className="w-5 h-5 text-[var(--color-blue)] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-white/60 text-xs">
                        Plan estándar con soporte remoto. Considera agregar un asesor In-Plant para flotas grandes.
                    </p>
                </div>
            </div>
        </div>
    );
}

/**
 * Ahorro Tab - Savings Calculator
 */
function AhorroTab() {
    const [vehiculos, setVehiculos] = useState(20);
    const [gastoPreventivo, setGastoPreventivo] = useState(125000);
    const [gastoCorrectivo, setGastoCorrectivo] = useState(200000);

    // Calculate savings
    const savings = useMemo(() => {
        const gastoActualAnual = (gastoPreventivo + gastoCorrectivo) * vehiculos * 12;
        const ahorroPreventivo = gastoPreventivo * vehiculos * 12 * SAVINGS_PREVENTIVE_PERCENT;
        const ahorroCorrectivo = gastoCorrectivo * vehiculos * 12 * SAVINGS_CORRECTIVE_PERCENT;
        const totalAhorrado = ahorroPreventivo + ahorroCorrectivo;
        const gastoOptimizado = gastoActualAnual - totalAhorrado;

        return {
            gastoActualAnual,
            ahorroPreventivo,
            ahorroCorrectivo,
            totalAhorrado,
            gastoOptimizado,
        };
    }, [vehiculos, gastoPreventivo, gastoCorrectivo]);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column - Inputs */}
            <div className="space-y-6">
                <div>
                    <h3 className="text-[var(--color-lime)] font-bold mb-4 flex items-center gap-2">
                        <span>$</span>
                        Datos Actuales
                    </h3>

                    <div className="space-y-4">
                        <div>
                            <label className="text-white/60 text-sm block mb-2">Vehículos en Flota</label>
                            <input
                                type="number"
                                min="1"
                                max="1000"
                                value={vehiculos}
                                onChange={(e) => setVehiculos(Math.max(1, parseInt(e.target.value) || 1))}
                                className="w-full px-4 py-3 rounded-xl bg-[var(--color-navy-deep)] border border-white/20 text-white focus:outline-none focus:border-[var(--color-lime)]"
                            />
                        </div>

                        <div>
                            <label className="text-white/60 text-sm block mb-2">
                                Gasto Promedio MENSUAL en Preventivos (por vehículo)
                            </label>
                            <input
                                type="number"
                                min="0"
                                step="1000"
                                value={gastoPreventivo}
                                onChange={(e) => setGastoPreventivo(Math.max(0, parseInt(e.target.value) || 0))}
                                className="w-full px-4 py-3 rounded-xl bg-[var(--color-navy-deep)] border border-white/20 text-white focus:outline-none focus:border-[var(--color-lime)]"
                            />
                            <p className="text-white/40 text-xs mt-1">
                                Se proyecta al año (x12) y se calcula un ahorro del 10%.
                            </p>
                        </div>

                        <div>
                            <label className="text-white/60 text-sm block mb-2">
                                Gasto Promedio MENSUAL en Correctivos (por vehículo)
                            </label>
                            <input
                                type="number"
                                min="0"
                                step="1000"
                                value={gastoCorrectivo}
                                onChange={(e) => setGastoCorrectivo(Math.max(0, parseInt(e.target.value) || 0))}
                                className="w-full px-4 py-3 rounded-xl bg-[var(--color-navy-deep)] border border-white/20 text-white focus:outline-none focus:border-[var(--color-lime)]"
                            />
                            <p className="text-white/40 text-xs mt-1">
                                Se proyecta al año (x12) y se calcula un ahorro del 20%.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Savings Breakdown */}
                <div className="p-4 rounded-xl bg-[var(--color-navy-deep)] border border-white/10">
                    <h4 className="text-white/60 text-xs uppercase tracking-wide mb-4">
                        Desglose de Ahorro Anual
                    </h4>

                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <span className="text-white/70 text-sm">En Preventivos (10%)</span>
                            <span className="text-[var(--color-lime)] font-medium">
                                {formatCurrency(savings.ahorroPreventivo)}
                            </span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-white/70 text-sm">En Correctivos (20%)</span>
                            <span className="text-[var(--color-lime)] font-medium">
                                {formatCurrency(savings.ahorroCorrectivo)}
                            </span>
                        </div>
                        <div className="border-t border-white/10 pt-3 flex items-center justify-between">
                            <span className="text-white font-bold">Total Ahorrado al Año</span>
                            <span className="text-[var(--color-lime)] font-bold text-xl">
                                {formatCurrency(savings.totalAhorrado)}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Column - Results */}
            <div className="space-y-6">
                {/* Main Savings Display */}
                <div className="p-6 rounded-2xl bg-[var(--color-navy-deep)] border border-white/10">
                    <div className="flex items-start justify-between mb-4">
                        <div>
                            <h3 className="text-white/60 text-sm">Ahorro Anual Proyectado</h3>
                            <div className="text-4xl md:text-5xl font-black text-[var(--color-lime)] mt-2">
                                {formatCurrency(savings.totalAhorrado)}
                            </div>
                        </div>
                        {/* Piggy Bank Icon */}
                        <div className="w-16 h-16 text-[var(--color-lime)]/30">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                                <path d="M19 10c0 3.5-3.5 6-7.5 6S4 13.5 4 10s3.5-6 7.5-6 7.5 2.5 7.5 6z" />
                                <path d="M15 8.5c.5 0 1 .5 1 1s-.5 1-1 1" />
                                <path d="M2 10l2 1" />
                                <path d="M6 16v3" />
                                <path d="M14 16v3" />
                                <path d="M19 10c1.5.5 2.5 1.5 2.5 2.5S20.5 14 19 14.5" />
                            </svg>
                        </div>
                    </div>

                    <p className="text-white/60 text-sm">
                        Optimizando tu gestión con Alfred, tu empresa podría liberar este capital para reinversión estratégica.
                    </p>
                </div>

                {/* Cost Comparison */}
                <div className="p-6 rounded-2xl bg-[var(--color-navy-deep)] border border-white/10">
                    <h4 className="text-white font-bold mb-4">Comparativa de Costos Anuales</h4>

                    <div className="space-y-4">
                        {/* Current Cost Bar */}
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <span className="text-white/60 text-sm">Gasto Actual</span>
                            </div>
                            <div className="h-4 rounded-full bg-white/20 w-full" />
                        </div>

                        {/* Optimized Cost Bar */}
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <span className="text-white/60 text-sm">Gasto con Alfred</span>
                            </div>
                            <div
                                className="h-4 rounded-full bg-[var(--color-blue)]"
                                style={{
                                    width: `${Math.max(20, (savings.gastoOptimizado / savings.gastoActualAnual) * 100)}%`,
                                }}
                            />
                        </div>
                    </div>

                    {/* Comparison Numbers */}
                    <div className="grid grid-cols-2 gap-4 mt-6">
                        <div className="p-4 rounded-xl bg-[var(--color-blue)] text-white">
                            <span className="text-white/70 text-xs uppercase">Gasto Actual (Año)</span>
                            <div className="text-xl font-bold mt-1">{formatCurrency(savings.gastoActualAnual)}</div>
                        </div>
                        <div className="p-4 rounded-xl bg-[var(--color-blue-dark)] text-white">
                            <span className="text-white/70 text-xs uppercase">Gasto Optimizado (Año)</span>
                            <div className="text-xl font-bold mt-1">{formatCurrency(savings.gastoOptimizado)}</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ROICalculator;
