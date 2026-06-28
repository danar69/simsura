import { Link } from '@inertiajs/react';
import GuestLayout from '@/Layouts/GuestLayout';
import Button from '@/Components/Button';
import Card from '@/Components/Card';

export default function Welcome() {
    return (
        <GuestLayout title="Selamat Datang">
            <Card className="p-8 md:p-10">
                <div className="text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-100 border-2 border-brand-200 text-brand-800 font-semibold text-sm mb-6">
                        <span aria-hidden>✨</span> Pelayanan Surat RT Online
                    </div>
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-ink-950 leading-tight mb-4">
                        Urus Surat RT
                        <br />
                        <span className="text-brand-600">Tanpa Repot, Dari Rumah</span>
                    </h1>
                    <p className="text-lg text-ink-600 max-w-xl mx-auto">
                        Ajukan surat pengantar, keterangan, atau izin langsung dari HP/komputer.
                        Tinggal tunggu persetujuan Pak/Bu RT, lalu unduh PDF-nya.
                    </p>
                </div>

                <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Feature icon="📝" title="20+ Jenis Surat" desc="Domisili, SKTM, SKU, KTP, SKCK, dan banyak lagi" />
                    <Feature icon="⚡" title="Cepat & Mudah" desc="Cukup NIK + tanggal lahir untuk masuk" />
                    <Feature icon="📥" title="Download PDF" desc="Setelah di-ACC RT, unduh surat kapan saja" />
                </div>

                <div className="mt-8 flex flex-col md:flex-row gap-3 md:justify-center">
                    <Button href="/login" size="xl" className="w-full md:w-auto">
                        <span aria-hidden>🔑</span> Masuk Sekarang
                    </Button>
                    <Button href="/daftar" variant="secondary" size="xl" className="w-full md:w-auto">
                        <span aria-hidden>📝</span> Daftar Akun Baru
                    </Button>
                </div>
            </Card>
        </GuestLayout>
    );
}

function Feature({ icon, title, desc }) {
    return (
        <div className="text-center p-4 rounded-xl border-2 border-ink-100 bg-ink-50/50">
            <div className="text-3xl mb-2" aria-hidden>{icon}</div>
            <div className="font-bold text-ink-900 text-lg">{title}</div>
            <div className="text-sm text-ink-600 mt-1">{desc}</div>
        </div>
    );
}
