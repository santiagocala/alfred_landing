/**
 * Utility functions for the Alfred marketing site
 */

import { clsx, type ClassValue } from 'clsx';

/**
 * Merge Tailwind classes with clsx
 * Note: If you add tailwind-merge later, integrate it here
 */
export function cn(...inputs: ClassValue[]): string {
    return clsx(inputs);
}

/**
 * Format a number with locale-specific formatting
 */
export function formatNumber(num: number, locale = 'es-CO'): string {
    return new Intl.NumberFormat(locale).format(num);
}

/**
 * Format currency (COP)
 */
export function formatCurrency(
    amount: number,
    currency = 'COP',
    locale = 'es-CO'
): string {
    return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency,
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);
}

/**
 * Format a date in Spanish
 */
export function formatDate(date: string | Date, locale = 'es-CO'): string {
    const d = typeof date === 'string' ? new Date(date) : date;
    return d.toLocaleDateString(locale, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
}

/**
 * Slugify a string
 */
export function slugify(str: string): string {
    return str
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '') // Remove accents
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');
}

/**
 * Truncate text to a max length
 */
export function truncate(str: string, maxLength: number): string {
    if (str.length <= maxLength) return str;
    return str.slice(0, maxLength).trim() + '...';
}

/**
 * Check if running on server
 */
export const isServer = typeof window === 'undefined';

/**
 * Check if running on client
 */
export const isClient = !isServer;

/**
 * OneLink URL for app downloads
 */
export const ONELINK_URL = 'https://onelink.to/mvpcd5';

/**
 * Delay utility for animations
 */
export function delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Generate random ID
 */
export function generateId(): string {
    return Math.random().toString(36).substring(2, 9);
}

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Validate Colombian phone number
 */
export function isValidPhoneNumber(phone: string): boolean {
    // Colombian mobile numbers: 10 digits starting with 3
    const cleanPhone = phone.replace(/\D/g, '');
    return /^3\d{9}$/.test(cleanPhone);
}

/**
 * Format phone number for display
 */
export function formatPhoneNumber(phone: string): string {
    const clean = phone.replace(/\D/g, '');
    if (clean.length === 10) {
        return `${clean.slice(0, 3)} ${clean.slice(3, 6)} ${clean.slice(6)}`;
    }
    return phone;
}
