'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { ONELINK_URL } from '@/lib/utils';
import { trackActivateConvenioClick } from '@/lib/analytics';

/**
 * Header Navigation Component
 *
 * Features:
 * - Responsive with mobile menu
 * - Fixed/sticky on scroll
 * - Primary CTA: "Activar convenio"
 */

const navLinks = [
    { href: '/personas', label: 'Personas' },
    { href: '/empresas', label: 'Empresas' },
    { href: '/talleres', label: 'Talleres' },
    { href: '/servicios', label: 'Servicios' },
    { href: '/nosotros', label: 'Nosotros' },
    { href: '/blog', label: 'Blog' },
];

export function Header() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const handleActivateClick = () => {
        trackActivateConvenioClick('header');
    };

    return (
        <header className="fixed top-0 left-0 right-0 z-50 glass">
            <nav className="container-lg">
                <div className="flex items-center justify-between h-16 md:h-20">
                    {/* Logo */}
                    <Link
                        href="/"
                        className="flex items-center gap-2 text-xl font-black tracking-tight"
                    >
                        {/* TODO: Replace with actual logo - see docs/SETUP.md */}
                        <span className="text-2xl">🚗</span>
                        <span className="text-gradient-lime">Alfred</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="text-sm font-medium text-white/80 hover:text-white transition-colors"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* Desktop CTA */}
                    <div className="hidden lg:flex items-center gap-4">
                        <Link href="/personas/convenios">
                            <Button
                                variant="primary"
                                size="sm"
                                onClick={handleActivateClick}
                            >
                                Activar convenio
                            </Button>
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="lg:hidden p-2 text-white"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
                        aria-expanded={isMobileMenuOpen}
                    >
                        {isMobileMenuOpen ? (
                            <svg
                                className="w-6 h-6"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            </svg>
                        ) : (
                            <svg
                                className="w-6 h-6"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            </svg>
                        )}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="lg:hidden pb-6 animate-fade-in">
                        <div className="flex flex-col gap-2 py-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="px-4 py-3 text-base font-medium text-white/80 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                        <div className="pt-4 border-t border-white/10">
                            <Link
                                href="/personas/convenios"
                                onClick={() => {
                                    setIsMobileMenuOpen(false);
                                    handleActivateClick();
                                }}
                            >
                                <Button variant="primary" fullWidth>
                                    Activar convenio
                                </Button>
                            </Link>
                        </div>
                    </div>
                )}
            </nav>
        </header>
    );
}

export default Header;
