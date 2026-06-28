import { Link, router } from '@inertiajs/react';
import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Card from '@/Components/Card';
import Badge from '@/Components/Badge';
import Pagination from '@/Components/Pagination';
import TextInput from '@/Components/TextInput';

export default function Index({ surat, statusAktif, q: initialQ }) {
    const [q, setQ] = useState(initialQ || '');

    const tabs = [
        { key: 'menunggu', label: 'Menunggu ACC', icon: '⏳' },
        { key: 'diterima', label: 'Disetujui',    icon: '✅' },
        { key: 'ditolak',  label: 'Ditolak',      icon: '❌' },
    ];

    const filter = (key) => {
        router.get(route('admin.surat.index'), { status: key, q: q || undefined }, { preserveScroll: true });
    };

    const search = (e) => {
        e.preventDefault();
        router.get(route('admin.surat.index'), { status: statusAktif, q: q || undefined });
    };

    return (
        <AuthenticatedLayout
            title="Kelola Surat"
            header={
                <div>
                    <h1 className="text-3xl font-display font-bold text-ink-950">Pengajuan Surat Warga</h1>
                    <p className="text-ink-600 mt-1">Periksa, setujui, atau tolak pengajuan surat dari warga.</p>
                </div>
            }
        >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-5">
                <div className="flex flex-wrap gap-2">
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

                <form onSubmit={search} className="flex gap-2">
                    <TextInput
                        value={q}
                        onChange={(e) => setQ(e.target.value)}
                        placeholder="Cari nama / NIK / nomor surat..."
                        className="w-full md:w-72"
                    />
                    <button type="submit" className="px-4 rounded-xl bg-ink-800 text-white font-semibold">🔍</button>
                </form>
            </div>

            {surat.data.length === 0 ? (
                <Card>
                    <div className="text-center py-12">
                        <div className="text-5xl mb-3">🎉</div>
                        <p className="text-lg text-ink-700">Tidak ada surat dengan status ini.</p>
                    </div>
                </Card>
            ) : (
                <div className="space-y-3">
                    {surat.data.map((s) => (
                        <Link key={s.id} href={route('admin.surat.show', s.id)}>
                            <Card className="hover:border-brand-400 hover:shadow-pop transition cursor-pointer">
                                <div className="flex items-start gap-4">
                                    <div className="h-14 w-14 rounded-xl bg-brand-50 border-2 border-brand-200 flex items-center justify-center text-2xl shrink-0">
                                        {s.icon || '📄'}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <h3 className="font-bold text-ink-950 text-lg">{s.pemohon}</h3>
                                            <Badge label={s.status_badge.label} variant={s.status_badge.class} />
                                        </div>
                                        <p className="text-sm text-ink-500">NIK: {s.nik}</p>
                                        {s.nomor_surat && <p className="text-xs font-mono text-ink-500">No. {s.nomor_surat}</p>}
                                        <p className="text-ink-700 mt-1.5"><strong>{s.jenis}</strong> — {s.keperluan}</p>
                                        <p className="text-xs text-ink-400 mt-1">📅 {s.dibuat} · {s.diffHumans}</p>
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
