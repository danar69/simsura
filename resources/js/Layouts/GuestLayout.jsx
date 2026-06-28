import { Head } from '@inertiajs/react';
import Logo from '@/Components/Logo';
import AccessibilityBar from '@/Components/AccessibilityBar';

export default function GuestLayout({ children, title = 'Masuk' }) {
    return (
        <>
            <Head title={title} />
            <div className="min-h-screen bg-paper flex flex-col">
                <AccessibilityBar />
                <header className="px-6 md:px-10 pt-8">
                    <Logo size="md" />
                </header>

                <main className="flex-1 flex items-center justify-center p-6">
                    <div className="w-full max-w-xl">{children}</div>
                </main>

                <footer className="px-6 md:px-10 pb-6 text-center text-base text-ink-500">
                    © {new Date().getFullYear()} SIMSURA RT. Melayani warga dengan mudah dan cepat.
                </footer>
            </div>
        </>
    );
}
