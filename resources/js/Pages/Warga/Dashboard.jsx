import { Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Card from '@/Components/Card';
import Button from '@/Components/Button';
import StatCard from '@/Components/StatCard';
import Badge from '@/Components/Badge';

export default function Dashboard({ stats, suratTerbaru, auth }) {
    return (
        <AuthenticatedLayout title="Beranda">
            <div className="space-y-8">
                {/* Greeting */}
                <Card className="p-8 bg-gradient-to-br from-brand-500 to-brand-700 text-white border-brand-800">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                        <div>
                            <p className="text-brand-100 font-semibold">Selamat datang,</p>
                            <h1 className="text-3xl md:text-4xl font-display font-bold text-white mt-1">
                                {auth?.user?.nama} 👋
                            </h1>
                            <p className="text-brand-100 mt-2 text-lg max-w-xl">
                                Mau urus surat apa hari ini? Pilih tombol di bawah untuk mulai.
                            </p>
                        </div>
                        <Button href={route('warga.surat.pilih')} variant="secondary" size="xl">
                            ➕ Buat Surat Baru
                        </Button>
                    </div>
                </Card>

                {/* Stats */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <StatCard label="Total Pengajuan" value={stats.total}    icon="📄" color="brand" />
                    <StatCard label="Menunggu RT"      value={stats.menunggu} icon="⏳" color="amber" />
                    <StatCard label="Disetujui"        value={stats.diterima} icon="✅" color="emerald" />
                    <StatCard label="Ditolak"          value={stats.ditolak}  icon="❌" color="rose" />
                </div>

                {/* Riwayat Terbaru */}
                <Card>
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-2xl font-display font-bold text-ink-950">Surat Terbaru Saya</h2>
                        <Link href={route('warga.surat.index')} className="text-brand-600 font-semibold hover:underline">
                            Lihat semua →
                        </Link>
                    </div>

                    {suratTerbaru.length === 0 ? (
                        <EmptyState />
                    ) : (
                        <ul className="divide-y-2 divide-ink-100">
                            {suratTerbaru.map((s) => (
                                <li key={s.id} className="py-4 flex items-start gap-4">
                                    <div className="h-12 w-12 rounded-xl bg-brand-50 border-2 border-brand-200 flex items-center justify-center text-2xl shrink-0">
                                        {s.icon || '📄'}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className="font-semibold text-ink-900 text-lg">{s.jenis}</span>
                                            <Badge label={s.status_badge.label} variant={s.status_badge.class} />
                                        </div>
                                        <p className="text-ink-600 text-sm mt-1 truncate">{s.keperluan}</p>
                                        <p className="text-xs text-ink-400 mt-1">Diajukan {s.dibuat}</p>
                                    </div>
                                    <Link href={route('warga.surat.show', s.id)} className="text-brand-600 font-semibold hover:underline self-center shrink-0">
                                        Lihat
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    )}
                </Card>
            </div>
        </AuthenticatedLayout>
    );
}

function EmptyState() {
    return (
        <div className="text-center py-12">
            <div className="text-5xl mb-3" aria-hidden>📭</div>
            <p className="text-ink-600 text-lg">Anda belum pernah mengajukan surat.</p>
            <p className="text-ink-500 text-sm mt-1">Klik tombol "Buat Surat Baru" di atas untuk mulai.</p>
        </div>
    );
}
