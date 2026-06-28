import { Link } from '@inertiajs/react';

export default function Pagination({ links }) {
    if (!links || links.length < 4) return null;

    return (
        <nav className="flex flex-wrap items-center justify-center gap-2 mt-6" aria-label="Paginasi">
            {links.map((link, i) => (
                <Link
                    key={i}
                    href={link.url || '#'}
                    preserveScroll
                    className={
                        'px-4 py-2 rounded-lg text-base font-semibold border-2 transition ' +
                        (link.active
                            ? 'bg-brand-500 text-white border-brand-700 shadow-pop'
                            : link.url
                                ? 'bg-white text-ink-700 border-ink-200 hover:border-brand-300 hover:bg-brand-50'
                                : 'bg-ink-100 text-ink-400 border-ink-200 cursor-not-allowed pointer-events-none')
                    }
                    dangerouslySetInnerHTML={{ __html: link.label }}
                />
            ))}
        </nav>
    );
}
