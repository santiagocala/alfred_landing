'use client';

import { forwardRef, ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

/**
 * Button Component
 *
 * Variants:
 * - primary: Lime green with dark text (use on dark backgrounds)
 * - secondary: Blue outline/fill
 * - outline: Transparent with white border
 * - ghost: Minimal styling
 *
 * BRAND RULE: Primary (lime) buttons MUST only appear on dark blue backgrounds.
 */

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    size?: ButtonSize;
    isLoading?: boolean;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    fullWidth?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
    primary: `
    bg-[var(--color-lime)] text-[var(--color-navy-deep)]
    hover:bg-[var(--color-lime-dark)]
    focus-visible:ring-[var(--color-lime)]
    shadow-lg hover:shadow-xl
    font-semibold
  `,
    secondary: `
    bg-[var(--color-blue)] text-white
    hover:bg-[var(--color-blue-dark)]
    focus-visible:ring-[var(--color-blue)]
    shadow-lg hover:shadow-xl
    font-semibold
  `,
    outline: `
    bg-transparent border-2 border-white/30 text-white
    hover:bg-white/10 hover:border-white/50
    focus-visible:ring-white
    font-medium
  `,
    ghost: `
    bg-transparent text-white/80
    hover:text-white hover:bg-white/10
    focus-visible:ring-white
    font-medium
  `,
};

const sizeStyles: Record<ButtonSize, string> = {
    sm: 'px-4 py-2 text-sm rounded-lg',
    md: 'px-6 py-3 text-base rounded-xl',
    lg: 'px-8 py-4 text-lg rounded-xl',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    (
        {
            className,
            variant = 'primary',
            size = 'md',
            isLoading = false,
            leftIcon,
            rightIcon,
            fullWidth = false,
            disabled,
            children,
            ...props
        },
        ref
    ) => {
        return (
            <button
                ref={ref}
                className={cn(
                    // Base styles
                    'inline-flex items-center justify-center gap-2',
                    'transition-all duration-200 ease-out',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
                    'focus-visible:ring-offset-[var(--color-navy-deep)]',
                    'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
                    // Variant and size
                    variantStyles[variant],
                    sizeStyles[size],
                    // Full width
                    fullWidth && 'w-full',
                    // Custom classes
                    className
                )}
                disabled={disabled || isLoading}
                {...props}
            >
                {isLoading ? (
                    <svg
                        className="animate-spin h-5 w-5"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                    >
                        <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                        />
                        <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                    </svg>
                ) : leftIcon ? (
                    <span className="shrink-0">{leftIcon}</span>
                ) : null}

                {children}

                {rightIcon && !isLoading && (
                    <span className="shrink-0">{rightIcon}</span>
                )}
            </button>
        );
    }
);

Button.displayName = 'Button';

export default Button;
