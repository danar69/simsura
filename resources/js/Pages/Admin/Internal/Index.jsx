import { Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Card from '@/Components/Card';
import Pagination from '@/Components/Pagination';
import Badge from '@/Components/Badge';

export default function Index({ jenis, surat }) {
    return (
        <AuthenticatedLayout
            title="Surat Internal RT"
            header={
                <div>
                    <h1 className="text-3xl font-display font-bold text-ink-950">Surat Internal RT</h1>
                    <p className="text-ink-600 mt-1">Undangan rapat, pengumuman, dan edaran untuk warga.</p>
                </div>
            }
        >
            <div className="space-y-8">
                <section>
                    <h2 className="text-xl font-display font-bold text-ink-800 mb-3 flex items-center gap-2">
                        <span className="h-1 w-8 bg-brand-500 rounded-full" /> Buat Surat Baru
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {jenis.map((j) => (
                            <Link key={j.id} href={route('admin.internal.create', j.id)}>
                                <Card className="h-full hover:border-brand-400 hover:shadow-pop transition cursor-pointer">
                                    <div className="flex items-start gap-4">
                                        <div className="h-14 w-14 rounded-2xl bg-brand-50 border-2 border-brand-200 flex items-center justify-center text-3xl shrink-0">
                                            {j.icon || '📢'}
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-ink-950">{j.nama}</h3>
                                            {j.deskripsi && <p className="text-sm text-ink-600 mt-1">{j.deskripsi}</p>}
                                        </div>
                                    </div>
                                </Card>
                            </Link>
                        ))}
                    </div>
                </section>

                <section>
                    <h2 className="text-xl font-display font-bold text-ink-800 mb-3 flex items-center gap-2">
                        <span className="h-1 w-8 bg-brand-500 rounded-full" /> Riwayat Surat Internal
                    </h2>
                    {surat.data.length === 0 ? (
                        <Card><p className="text-center py-8 text-ink-500">Belum ada surat internal.</p></Card>
                    ) : (
                        <div className="space-y-3">
                            {surat.data.map((s) => (
                                <Card key={s.id}>
                                    <div className="flex items-start gap-4">
                                        <div className="h-12 w-12 rounded-xl bg-brand-50 border-2 border-brand-200 flex items-center justify-center text-2xl shrink-0">
                                            {s.icon || '📢'}
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <h3 className="font-bold text-ink-950">{s.jenis}</h3>
                                                <Badge label={s.status_badge.label} variant={s.status_badge.class} />
                                            </div>
                                            {s.nomor_surat && <p className="text-xs font-mono text-ink-500">No. {s.nomor_surat}</p>}
                                            <p className="text-ink-700 mt-1">{s.keperluan}</p>
                                            <p className="text-xs text-ink-400 mt-1">{s.dibuat}</p>
                                        </div>
                                    </div>
                                </Card>
                            ))}
                            <Pagination links={surat.links} />
                        </div>
                    )}
                </section>
            </div>
        </AuthenticatedLayout>
    );
}
