'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { ONELINK_URL } from '@/lib/utils';
import { trackDownloadAppClick } from '@/lib/analytics';

/**
 * App Download CTA Component
 *
 * Features:
 * - Primary download button linking to OneLink
 * - QR code modal for scanning
 * - Multiple variants: default, compact, hero
 *
 * OneLink URL: https://onelink.to/mvpcd5
 */

interface AppDownloadCTAProps {
    variant?: 'default' | 'compact' | 'hero';
    location?: string;
    className?: string;
}

export function AppDownloadCTA({
    variant = 'default',
    location = 'footer',
    className = '',
}: AppDownloadCTAProps) {
    const [isQRModalOpen, setIsQRModalOpen] = useState(false);

    const handleDownloadClick = () => {
        trackDownloadAppClick(location);
    };

    const handleQRClick = () => {
        setIsQRModalOpen(true);
    };

    const closeModal = () => {
        setIsQRModalOpen(false);
    };

    if (variant === 'compact') {
        return (
            <div className={`flex items-center gap-3 ${className}`}>
                <a
                    href={ONELINK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleDownloadClick}
                >
                    <Button variant="primary" size="sm">
                        Descargar app
                    </Button>
                </a>
                <button
                    onClick={handleQRClick}
                    className="text-sm text-white/60 hover:text-white transition-colors underline"
                >
                    Escanear QR
                </button>

                {/* QR Modal */}
                {isQRModalOpen && (
                    <QRCodeModal onClose={closeModal} />
                )}
            </div>
        );
    }

    if (variant === 'hero') {
        return (
            <div className={`flex flex-col sm:flex-row items-center gap-4 ${className}`}>
                <a
                    href={ONELINK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleDownloadClick}
                >
                    <Button variant="primary" size="lg">
                        <svg
                            className="w-5 h-5 mr-2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                            />
                        </svg>
                        Descargar app
                    </Button>
                </a>
                <button
                    onClick={handleQRClick}
                    className="flex items-center gap-2 text-white/70 hover:text-white transition-colors"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"
                        />
                    </svg>
                    Escanear QR
                </button>

                {/* QR Modal */}
                {isQRModalOpen && (
                    <QRCodeModal onClose={closeModal} />
                )}
            </div>
        );
    }

    // Default variant
    return (
        <div className={`flex flex-col gap-4 ${className}`}>
            <p className="text-sm text-white/60">Descarga la app y empieza hoy</p>
            <div className="flex items-center gap-4">
                <a
                    href={ONELINK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleDownloadClick}
                >
                    <Button variant="primary" size="md">
                        Descargar app
                    </Button>
                </a>
                <button
                    onClick={handleQRClick}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg border border-white/20 text-white/70 hover:text-white hover:border-white/40 transition-colors"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"
                        />
                    </svg>
                    QR
                </button>
            </div>

            {/* QR Modal */}
            {isQRModalOpen && (
                <QRCodeModal onClose={closeModal} />
            )}
        </div>
    );
}

/**
 * QR Code Modal Component
 */
function QRCodeModal({ onClose }: { onClose: () => void }) {
    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in"
            onClick={onClose}
        >
            <div
                className="relative max-w-sm w-full bg-[var(--color-navy)] rounded-2xl p-8 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors"
                    aria-label="Cerrar"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M6 18L18 6M6 6l12 12"
                        />
                    </svg>
                </button>

                {/* Content */}
                <div className="text-center">
                    <h3 className="text-xl font-bold text-white mb-2">
                        Escanea para descargar
                    </h3>
                    <p className="text-white/60 text-sm mb-6">
                        Apunta la cámara de tu teléfono al código QR
                    </p>

                    {/* QR Code Image Placeholder */}
                    <div className="w-48 h-48 mx-auto bg-white rounded-xl p-4 mb-6">
                        {/* TODO: Replace with actual QR code image at /public/assets/qr-onelink.png */}
                        {/* See docs/SETUP.md for instructions */}
                        <div className="w-full h-full bg-gray-200 rounded flex items-center justify-center">
                            <span className="text-gray-500 text-xs text-center px-4">
                                QR Code<br />
                                (placeholder)
                            </span>
                        </div>
                    </div>

                    <p className="text-white/40 text-xs">
                        Compatible con iOS y Android
                    </p>
                </div>
            </div>
        </div>
    );
}

export default AppDownloadCTA;
