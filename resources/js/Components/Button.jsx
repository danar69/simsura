import { Link } from '@inertiajs/react';

const BASE = 'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition focus:outline-none active:translate-y-px disabled:opacity-50 disabled:cursor-not-allowed';

const SIZES = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-5 py-3 text-base',
    lg: 'px-6 py-4 text-lg',
    xl: 'px-8 py-5 text-xl',
};

const VARIANTS = {
    primary:   'bg-brand-500 hover:bg-brand-600 text-white shadow-pop border-b-4 border-brand-700 hover:border-brand-800',
    secondary: 'bg-white hover:bg-ink-50 text-ink-800 border-2 border-ink-200 hover:border-ink-300 shadow-soft',
    danger:    'bg-rose-600 hover:bg-rose-700 text-white shadow-pop border-b-4 border-rose-800',
    success:   'bg-emerald-600 hover:bg-emerald-700 text-white shadow-pop border-b-4 border-emerald-800',
    ghost:     'bg-transparent hover:bg-ink-100 text-ink-700',
};

export default function Button({
    type = 'button',
    variant = 'primary',
    size = 'md',
    href,
    method,
    as,
    className = '',
    children,
    ...rest
}) {
    const cls = `${BASE} ${SIZES[size]} ${VARIANTS[variant]} ${className}`;

    if (href) {
        return (
            <Link href={href} method={method} as={as} className={cls} {...rest}>
                {children}
            </Link>
        );
    }

    return (
        <button type={type} className={cls} {...rest}>
            {children}
        </button>
    );
}
