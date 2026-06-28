import { Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Card from '@/Components/Card';
import Button from '@/Components/Button';
import StatCard from '@/Components/StatCard';
import Badge from '@/Components/Badge';

export default function Dashboard({ stats, suratMenunggu, aktivitasTerakhir, auth }) {
    return (
        <AuthenticatedLayout title="Beranda Admin">
            <div className="space-y-8">
                {/* Greeting */}
                <Card className="p-8 bg-gradient-to-br from-ink-800 to-ink-950 text-white border-ink-950">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                        <div>
                            <p className="text-ink-300 font-semibold uppercase tracking-wide text-sm">Panel Ketua RT</p>
                            <h1 className="text-3xl md:text-4xl font-display font-bold text-white mt-1">
                                Assalamu'alaikum, {auth?.user?.nama} 🙏
                            </h1>
                            <p className="text-ink-200 mt-2 text-lg">
                                RT {auth?.user?.rt} / RW {auth?.user?.rw} · Sistem Pelayanan Surat Warga
                            </p>
                        </div>
                        {stats.menunggu > 0 && (
                            <Button href={route('admin.surat.index') + '?status=menunggu'} variant="primary" size="xl">
                                📥 {stats.menunggu} Surat Menunggu
                            </Button>
                        )}
                    </div>
                </Card>

                {/* Stats */}
                <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                    <StatCard label="Menunggu"    value={stats.menunggu}    icon="⏳" color="amber" />
                    <StatCard label="Disetujui"   value={stats.diterima}    icon="✅" color="emerald" />
                    <StatCard label="Ditolak"     value={stats.ditolak}     icon="❌" color="rose" />
                    <StatCard label="Total Surat" value={stats.total}       icon="📄" color="brand" />
                    <StatCard label="Total Warga" value={stats.total_warga} icon="👥" color="ink" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Menunggu ACC */}
                    <Card>
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-xl font-display font-bold text-ink-950">⏳ Menunggu ACC</h2>
                            <Link href={route('admin.surat.index') + '?status=menunggu'} className="text-brand-600 font-semibold hover:underline text-sm">
                                Lihat semua →
                            </Link>
                        </div>
                        {suratMenunggu.length === 0 ? (
                            <div className="text-center py-8">
                                <div className="text-4xl mb-2">🎉</div>
                                <p className="text-ink-600">Semua surat sudah diproses!</p>
                            </div>
                        ) : (
                            <ul className="divide-y-2 divide-ink-100">
                                {suratMenunggu.map((s) => (
                                    <li key={s.id} className="py-3">
                                        <Link href={route('admin.surat.show', s.id)} className="flex items-start gap-3 hover:bg-ink-50 -mx-3 px-3 py-2 rounded-lg transition">
                                            <div className="h-10 w-10 rounded-lg bg-amber-50 border-2 border-amber-200 flex items-center justify-center text-xl shrink-0">
                                                {s.icon || '📄'}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="font-semibold text-ink-900 truncate">{s.pemohon}</p>
                                                <p className="text-sm text-ink-600 truncate">{s.jenis}</p>
                                                <p className="text-xs text-ink-400 mt-0.5">{s.diffHumans}</p>
                                            </div>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </Card>

                    {/* Aktivitas terakhir */}
                    <Card>
                        <h2 className="text-xl font-display font-bold text-ink-950 mb-4">📝 Aktivitas Terakhir</h2>
                        {aktivitasTerakhir.length === 0 ? (
                            <p className="text-ink-500 text-center py-8">Belum ada aktivitas.</p>
                        ) : (
                            <ul className="divide-y-2 divide-ink-100">
                                {aktivitasTerakhir.map((s) => (
                                    <li key={s.id} className="py-3 flex items-start gap-3">
                                        <div className="flex-1 min-w-0">
                                            <p className="font-semibold text-ink-900 truncate">{s.pemohon}</p>
                                            <p className="text-sm text-ink-600 truncate">{s.jenis}</p>
                                            <p className="text-xs text-ink-400 mt-0.5">{s.diproses}</p>
                                        </div>
                                        <Badge label={s.status_badge.label} variant={s.status_badge.class} />
                                    </li>
                                ))}
                            </ul>
                        )}
                    </Card>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
