import { Link, router } from '@inertiajs/react';
import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Card from '@/Components/Card';
import Button from '@/Components/Button';
import TextInput from '@/Components/TextInput';
import Textarea from '@/Components/Textarea';
import Pagination from '@/Components/Pagination';
import Modal from '@/Components/Modal';

const STATUS_TABS = [
    { key: 'menunggu', label: '⏳ Menunggu Persetujuan' },
    { key: 'aktif',    label: '✅ Aktif' },
    { key: 'ditolak',  label: '❌ Ditolak' },
    { key: 'semua',    label: '📋 Semua' },
];

function StatusBadge({ status }) {
    const map = {
        menunggu: ['bg-amber-100 text-amber-800 border-amber-300', '⏳ Menunggu'],
        aktif:    ['bg-emerald-100 text-emerald-800 border-emerald-300', '✅ Aktif'],
        ditolak:  ['bg-rose-100 text-rose-800 border-rose-300', '❌ Ditolak'],
    };
    const [cls, txt] = map[status] || ['bg-ink-100 text-ink-700 border-ink-300', status];
    return <span className={`inline-block px-3 py-1 rounded-full text-sm font-bold border-2 ${cls}`}>{txt}</span>;
}

export default function Index({ warga, q: initialQ, statusAktif, jumlahMenunggu }) {
    const [q, setQ] = useState(initialQ || '');
    const [confirmDelete, setConfirmDelete] = useState(null);
    const [tolakTarget, setTolakTarget] = useState(null);
    const [alasanTolak, setAlasanTolak] = useState('');

    const status = statusAktif || 'semua';

    const search = (e) => {
        e.preventDefault();
        router.get(route('admin.warga.index'), { q, status: status === 'semua' ? undefined : status });
    };

    const gantiTab = (key) => {
        router.get(route('admin.warga.index'), { status: key === 'semua' ? undefined : key, q: q || undefined });
    };

    const setujui = (w) => {
        router.post(route('admin.warga.setujui', w.id));
    };

    const tolak = () => {
        router.post(route('admin.warga.tolak', tolakTarget.id), { catatan: alasanTolak }, {
            onSuccess: () => { setTolakTarget(null); setAlasanTolak(''); },
        });
    };

    const hapus = () => {
        router.delete(route('admin.warga.destroy', confirmDelete.id), {
            onSuccess: () => setConfirmDelete(null),
        });
    };

    return (
        <AuthenticatedLayout
            title="Data Warga"
            header={
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                    <div>
                        <h1 className="text-3xl font-display font-bold text-ink-950">Data Warga</h1>
                        <p className="text-lg text-ink-600 mt-1">Setujui pendaftaran & kelola data warga.</p>
                    </div>
                    <Button href={route('admin.warga.create')} size="lg">➕ Tambah Warga</Button>
                </div>
            }
        >
            {/* Pemberitahuan ada yang menunggu */}
            {jumlahMenunggu > 0 && status !== 'menunggu' && (
                <div className="mb-4 p-4 rounded-xl bg-amber-50 border-2 border-amber-200 text-amber-900 text-lg flex items-center justify-between gap-3">
                    <span>🔔 Ada <b>{jumlahMenunggu}</b> warga menunggu persetujuan akun.</span>
                    <button onClick={() => gantiTab('menunggu')} className="font-bold underline">Lihat Sekarang →</button>
                </div>
            )}

            {/* Tab status */}
            <div className="flex flex-wrap gap-2 mb-4">
                {STATUS_TABS.map((t) => (
                    <button
                        key={t.key}
                        onClick={() => gantiTab(t.key)}
                        className={`px-4 py-2.5 rounded-xl text-base font-semibold border-2 transition ${
                            status === t.key
                                ? 'bg-brand-500 text-white border-brand-600 shadow-pop'
                                : 'bg-white text-ink-700 border-ink-200 hover:border-ink-300'
                        }`}
                    >
                        {t.label}
                        {t.key === 'menunggu' && jumlahMenunggu > 0 && (
                            <span className="ml-2 inline-block px-2 py-0.5 rounded-full bg-rose-500 text-white text-sm">{jumlahMenunggu}</span>
                        )}
                    </button>
                ))}
            </div>

            <form onSubmit={search} className="flex gap-2 mb-4">
                <TextInput value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari nama atau NIK..." className="max-w-md" />
                <button type="submit" className="px-5 rounded-xl bg-ink-800 text-white font-semibold">🔍 Cari</button>
            </form>

            <Card padding="p-0">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-ink-50 border-b-2 border-ink-100">
                            <tr>
                                <Th>Nama</Th>
                                <Th>NIK</Th>
                                <Th>No. HP</Th>
                                <Th>Status</Th>
                                <Th className="text-right">Aksi</Th>
                            </tr>
                        </thead>
                        <tbody>
                            {warga.data.length === 0 ? (
                                <tr><td colSpan={5} className="text-center py-12 text-lg text-ink-500">Tidak ada data warga.</td></tr>
                            ) : warga.data.map((w) => (
                                <tr key={w.id} className="border-b border-ink-100 hover:bg-ink-50">
                                    <Td>
                                        <span className="font-semibold text-ink-900 text-lg">{w.nama}</span>
                                        <div className="text-sm text-ink-500">{w.tanggal_lahir} · {w.jenis_kelamin}</div>
                                    </Td>
                                    <Td><span className="font-mono text-sm">{w.nik}</span></Td>
                                    <Td>{w.no_hp || '-'}</Td>
                                    <Td><StatusBadge status={w.status_akun} /></Td>
                                    <Td className="text-right whitespace-nowrap">
                                        {w.status_akun === 'menunggu' ? (
                                            <div className="flex gap-2 justify-end">
                                                <button onClick={() => setujui(w)}
                                                    className="px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm">
                                                    ✅ Setujui
                                                </button>
                                                <button onClick={() => setTolakTarget(w)}
                                                    className="px-3 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-semibold text-sm">
                                                    ❌ Tolak
                                                </button>
                                            </div>
                                        ) : (
                                            <>
                                                <Link href={route('admin.warga.edit', w.id)} className="text-brand-600 hover:underline font-semibold mr-3">
                                                    ✏️ Edit
                                                </Link>
                                                <button onClick={() => setConfirmDelete(w)} className="text-rose-600 hover:underline font-semibold">
                                                    🗑 Hapus
                                                </button>
                                            </>
                                        )}
                                    </Td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>

            <Pagination links={warga.links} />

            {/* Modal Tolak Pendaftaran */}
            <Modal show={!!tolakTarget} onClose={() => setTolakTarget(null)} maxWidth="md">
                <div className="p-6">
                    <h3 className="text-2xl font-display font-bold mb-2">Tolak Pendaftaran?</h3>
                    <p className="text-ink-600 mb-4 text-lg">
                        Tolak pendaftaran <strong>{tolakTarget?.nama}</strong>? Warga akan diberi tahu lewat WhatsApp.
                    </p>
                    <Textarea value={alasanTolak} onChange={(e) => setAlasanTolak(e.target.value)}
                        placeholder="Alasan penolakan (opsional)" rows={3} />
                    <div className="flex gap-2 mt-4">
                        <Button onClick={tolak} variant="danger" size="lg" className="flex-1">❌ Ya, Tolak</Button>
                        <Button onClick={() => setTolakTarget(null)} variant="secondary" size="lg">Batal</Button>
                    </div>
                </div>
            </Modal>

            {/* Modal Hapus */}
            <Modal show={!!confirmDelete} onClose={() => setConfirmDelete(null)} maxWidth="md">
                <div className="p-6">
                    <h3 className="text-2xl font-display font-bold mb-2">Hapus Data Warga?</h3>
                    <p className="text-ink-600 mb-4 text-lg">
                        Anda akan menghapus data <strong>{confirmDelete?.nama}</strong> (NIK: {confirmDelete?.nik}).
                        Tindakan ini tidak bisa dibatalkan.
                    </p>
                    <div className="flex gap-2">
                        <Button onClick={hapus} variant="danger" size="lg" className="flex-1">🗑 Ya, Hapus</Button>
                        <Button onClick={() => setConfirmDelete(null)} variant="secondary" size="lg">Batal</Button>
                    </div>
                </div>
            </Modal>
        </AuthenticatedLayout>
    );
}

const Th = ({ children, className = '' }) => <th className={`px-4 py-3 text-sm font-bold text-ink-700 uppercase tracking-wide ${className}`}>{children}</th>;
const Td = ({ children, className = '' }) => <td className={`px-4 py-3 ${className}`}>{children}</td>;
