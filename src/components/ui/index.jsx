import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export const Button = ({ children, variant = 'primary', className, ...props }) => {
    const variants = {
        primary: 'bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white shadow-lg shadow-primary/20',
        outline: 'border border-primary/50 text-sky-100 hover:bg-primary/10',
        ghost: 'text-zinc-400 hover:text-white hover:bg-white/5',
        danger: 'bg-red-500/20 text-red-200 border border-red-500/50 hover:bg-red-500/30'
    };

    return (
        <button
            className={cn(
                'px-4 py-2 rounded-lg font-medium transition-all duration-200 active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50 disabled:pointer-events-none',
                variants[variant],
                className
            )}
            {...props}
        >
            {children}
        </button>
    );
};

export const Card = ({ children, className, ...props }) => (
    <div className={cn('glass-card p-6', className)} {...props}>
        {children}
    </div>
);

export const Input = ({ className, ...props }) => (
    <input
        className={cn(
            'w-full px-4 py-3 rounded-lg bg-black/20 border border-white/10 text-white placeholder:text-zinc-500 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all',
            className
        )}
        {...props}
    />
);

export const Badge = ({ children, variant = 'default', className }) => {
    const variants = {
        default: 'bg-zinc-800 text-zinc-300',
        success: 'bg-green-500/20 text-green-300 border border-green-500/20',
        warning: 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/20',
        danger: 'bg-red-500/20 text-red-300 border border-red-500/20',
        primary: 'bg-primary/20 text-indigo-200 border border-primary/20'
    };

    return (
        <span className={cn('px-2 py-0.5 text-xs rounded-full border', variants[variant], className)}>
            {children}
        </span>
    );
};
