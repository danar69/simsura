import { Head, Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import Logo from '@/Components/Logo';
import FlashMessage from '@/Components/FlashMessage';
import AccessibilityBar from '@/Components/AccessibilityBar';

export default function AuthenticatedLayout({ title, header, children }) {
    const { auth } = usePage().props;
    const user = auth.user;
    const isRt = user?.role === 'rt';

    const [menuOpen, setMenuOpen] = useState(false);

    const menuItems = isRt
        ? [
            { label: 'Beranda',          href: route('admin.dashboard'), icon: '🏠' },
            { label: 'Pengajuan Surat',  href: route('admin.surat.index'), icon: '📥' },
            { label: 'Surat Internal RT',href: route('admin.internal.index'), icon: '📢' },
            { label: 'Data Warga',       href: route('admin.warga.index'), icon: '👥' },
        ]
        : [
            { label: 'Beranda',          href: route('warga.dashboard'), icon: '🏠' },
            { label: 'Buat Surat Baru',  href: route('warga.surat.pilih'), icon: '➕' },
            { label: 'Riwayat Surat',    href: route('warga.surat.index'), icon: '📋' },
        ];

    const logout = (e) => {
        e.preventDefault();
        router.post(route('logout'));
    };

    return (
        <>
            <Head title={title} />

            <div className="min-h-screen bg-ink-50">
                <AccessibilityBar />
                {/* ================ TOP BAR ================ */}
                <header className="bg-white border-b-2 border-ink-100 sticky top-0 z-30 shadow-soft">
                    <div className="mx-auto max-w-7xl px-4 md:px-6">
                        <div className="flex items-center justify-between h-20">
                            <Link href={isRt ? route('admin.dashboard') : route('warga.dashboard')}>
                                <Logo size="sm" />
                            </Link>

                            {/* Desktop nav */}
                            <nav className="hidden lg:flex items-center gap-1">
                                {menuItems.map((item) => (
                                    <NavLink key={item.href} {...item} />
                                ))}
                            </nav>

                            {/* User area */}
                            <div className="flex items-center gap-3">
                                <div className="hidden md:flex flex-col items-end leading-tight">
                                    <span className="font-semibold text-ink-900">{user?.nama}</span>
                                    <span className="text-xs text-ink-500 uppercase tracking-wide font-semibold">
                                        {isRt ? `Ketua RT ${user?.rt}/${user?.rw}` : `Warga RT ${user?.rt}/${user?.rw}`}
                                    </span>
                                </div>
                                <Link
                                    href={route('profile.edit')}
                                    className="h-12 w-12 rounded-full bg-brand-100 border-2 border-brand-300 flex items-center justify-center font-bold text-brand-800 hover:bg-brand-200 transition"
                                    title="Profil saya"
                                >
                                    {user?.nama?.charAt(0).toUpperCase()}
                                </Link>
                                <button
                                    onClick={logout}
                                    className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-xl border-2 border-ink-200 bg-white hover:bg-rose-50 hover:border-rose-300 text-ink-700 hover:text-rose-700 font-semibold transition"
                                >
                                    <span aria-hidden>🚪</span> Keluar
                                </button>
                                <button
                                    className="lg:hidden h-12 w-12 rounded-xl border-2 border-ink-200 flex items-center justify-center text-2xl"
                                    onClick={() => setMenuOpen(!menuOpen)}
                                    aria-label="Menu"
                                >
                                    {menuOpen ? '✕' : '☰'}
                                </button>
                            </div>
                        </div>

                        {/* Mobile nav */}
                        {menuOpen && (
                            <nav className="lg:hidden pb-4 flex flex-col gap-2">
                                {menuItems.map((item) => (
                                    <NavLink key={item.href} {...item} block />
                                ))}
                                <button
                                    onClick={logout}
                                    className="flex items-center gap-3 px-4 py-3 rounded-xl border-2 border-ink-200 text-left font-semibold text-ink-700 hover:bg-rose-50 hover:border-rose-300"
                                >
                                    <span aria-hidden>🚪</span> Keluar
                                </button>
                            </nav>
                        )}
                    </div>
                </header>

                {header && (
                    <div className="bg-white border-b-2 border-ink-100">
                        <div className="mx-auto max-w-7xl px-4 md:px-6 py-6">{header}</div>
                    </div>
                )}

                <main className="mx-auto max-w-7xl px-4 md:px-6 py-8">
                    {children}
                </main>

                <footer className="mx-auto max-w-7xl px-4 md:px-6 pb-8 pt-4 text-center text-sm text-ink-500">
                    SIMSURA RT · Sistem Pelayanan Surat Menyurat Warga
                </footer>
            </div>

            <FlashMessage />
        </>
    );
}

function NavLink({ href, label, icon, block = false }) {
    const current = typeof window !== 'undefined' && window.location.pathname === new URL(href, window.location.origin).pathname;

    const base = 'px-4 py-3 rounded-xl text-base font-semibold transition flex items-center gap-2 ';
    const active = current
        ? 'bg-brand-100 text-brand-800 border-2 border-brand-300'
        : 'text-ink-700 hover:bg-ink-100 border-2 border-transparent';

    return (
        <Link href={href} className={base + active + (block ? ' w-full' : '')}>
            <span aria-hidden>{icon}</span>
            <span>{label}</span>
        </Link>
    );
}
