import { Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Card from '@/Components/Card';
import Button from '@/Components/Button';
import Badge from '@/Components/Badge';
import Pagination from '@/Components/Pagination';

export default function Index({ surat, statusAktif }) {
    const tabs = [
        { key: 'semua',    label: 'Semua',         icon: '📋' },
        { key: 'menunggu', label: 'Menunggu',      icon: '⏳' },
        { key: 'diterima', label: 'Disetujui',     icon: '✅' },
        { key: 'ditolak',  label: 'Ditolak',       icon: '❌' },
    ];

    const filter = (key) => {
        router.get(route('warga.surat.index'), key === 'semua' ? {} : { status: key }, { preserveScroll: true });
    };

    return (
        <AuthenticatedLayout
            title="Riwayat Surat"
            header={
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                    <div>
                        <h1 className="text-3xl font-display font-bold text-ink-950">Riwayat Surat Saya</h1>
                        <p className="text-ink-600 mt-1">Semua surat yang pernah Anda ajukan.</p>
                    </div>
                    <Button href={route('warga.surat.pilih')} size="lg">➕ Buat Surat Baru</Button>
                </div>
            }
        >
            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2 mb-5">
                {tabs.map((t) => (
                    <button
                        key={t.key}
                        onClick={() => filter(t.key)}
                        className={
                            'px-4 py-2.5 rounded-xl font-semibold border-2 transition ' +
                            (statusAktif === t.key
                                ? 'bg-brand-500 text-white border-brand-700 shadow-pop'
                                : 'bg-white text-ink-700 border-ink-200 hover:border-brand-300')
                        }
                    >
                        <span aria-hidden className="mr-1">{t.icon}</span> {t.label}
                    </button>
                ))}
            </div>

            {surat.data.length === 0 ? (
                <Card>
                    <div className="text-center py-12">
                        <div className="text-5xl mb-3" aria-hidden>📭</div>
                        <p className="text-lg text-ink-700">Belum ada surat dengan status ini.</p>
                    </div>
                </Card>
            ) : (
                <div className="space-y-3">
                    {surat.data.map((s) => (
                        <Link key={s.id} href={route('warga.surat.show', s.id)}>
                            <Card className="hover:border-brand-400 hover:shadow-pop transition cursor-pointer">
                                <div className="flex items-start gap-4">
                                    <div className="h-14 w-14 rounded-xl bg-brand-50 border-2 border-brand-200 flex items-center justify-center text-2xl shrink-0">
                                        {s.icon || '📄'}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <h3 className="font-bold text-ink-950 text-lg">{s.jenis}</h3>
                                            <Badge label={s.status_badge.label} variant={s.status_badge.class} />
                                        </div>
                                        {s.nomor_surat && <p className="text-xs font-mono text-ink-500 mt-0.5">No. {s.nomor_surat}</p>}
                                        <p className="text-ink-700 mt-1.5">{s.keperluan}</p>
                                        <div className="flex flex-wrap gap-3 mt-2 text-xs text-ink-500">
                                            <span>📅 Diajukan: {s.dibuat}</span>
                                            {s.diproses && <span>✓ Diproses: {s.diproses}</span>}
                                        </div>
                                        {s.status === 'ditolak' && s.catatan_rt && (
                                            <div className="mt-2 p-2 bg-rose-50 border border-rose-200 rounded text-sm text-rose-800">
                                                <strong>Alasan:</strong> {s.catatan_rt}
                                            </div>
                                        )}
                                    </div>
                                    <span className="text-brand-600 font-semibold shrink-0 self-center">→</span>
                                </div>
                            </Card>
                        </Link>
                    ))}
                </div>
            )}

            <Pagination links={surat.links} />
        </AuthenticatedLayout>
    );
}
