import { useForm } from '@inertiajs/react';
import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Card from '@/Components/Card';
import Button from '@/Components/Button';
import Badge from '@/Components/Badge';
import Modal from '@/Components/Modal';
import Textarea from '@/Components/Textarea';
import InputLabel from '@/Components/InputLabel';
import InputError from '@/Components/InputError';

export default function Show({ surat }) {
    const [mode, setMode] = useState(null); // 'terima' | 'tolak' | null

    const form = useForm({ catatan: '' });

    const close = () => {
        setMode(null);
        form.reset();
        form.clearErrors();
    };

    const submit = (e) => {
        e.preventDefault();
        const url = mode === 'terima'
            ? route('admin.surat.terima', surat.id)
            : route('admin.surat.tolak', surat.id);
        form.post(url, { onSuccess: close });
    };

    const pending = surat.status === 'menunggu';

    return (
        <AuthenticatedLayout
            title={`Surat - ${surat.pemohon?.nama}`}
            header={
                <div className="flex items-start gap-4">
                    <div className="h-14 w-14 rounded-2xl bg-brand-50 border-2 border-brand-200 flex items-center justify-center text-3xl shrink-0">
                        {surat.jenis?.icon || '📄'}
                    </div>
                    <div>
                        <div className="flex flex-wrap items-center gap-2">
                            <h1 className="text-2xl md:text-3xl font-display font-bold text-ink-950">{surat.jenis?.nama}</h1>
                            <Badge label={surat.status_badge.label} variant={surat.status_badge.class} />
                        </div>
                        {surat.nomor_surat && <p className="text-sm font-mono text-ink-500 mt-1">No. {surat.nomor_surat}</p>}
                    </div>
                </div>
            }
        >
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <Card>
                        <h2 className="text-xl font-display font-bold mb-4">📝 Detail Pengajuan</h2>
                        <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Field label="Keperluan" value={surat.keperluan} full />
                            <Field label="Diajukan" value={surat.dibuat} />
                            {surat.diproses && <Field label="Diproses" value={surat.diproses} />}
                            {surat.pemroses && <Field label="Diproses oleh" value={surat.pemroses.nama} />}
                        </dl>

                        {surat.data_tambahan && Object.keys(surat.data_tambahan).length > 0 && (
                            <div className="mt-6 pt-6 border-t-2 border-ink-100">
                                <h3 className="font-bold text-ink-900 mb-3">Informasi Tambahan</h3>
                                <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {Object.entries(surat.data_tambahan).map(([k, v]) => (
                                        <Field key={k} label={k.replace(/_/g, ' ')} value={v || '-'} />
                                    ))}
                                </dl>
                            </div>
                        )}

                        {surat.lampiran && surat.lampiran.length > 0 && (
                            <div className="mt-6 pt-6 border-t-2 border-ink-100">
                                <h3 className="font-bold text-ink-900 mb-3">📎 Lampiran Berkas</h3>
                                <ul className="space-y-2">
                                    {surat.lampiran.map((f, i) => (
                                        <li key={i}>
                                            <a href={f.url} target="_blank" rel="noreferrer"
                                                className="flex items-center gap-2 text-brand-600 hover:underline font-semibold">
                                                <span aria-hidden>📄</span> {f.nama} <span className="text-ink-400">(buka)</span>
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {surat.catatan_rt && (
                            <div className="mt-6 p-4 bg-ink-50 border-2 border-ink-200 rounded-xl">
                                <p className="text-sm font-semibold text-ink-700 mb-1">📌 Catatan RT:</p>
                                <p className="text-ink-800">{surat.catatan_rt}</p>
                            </div>
                        )}
                    </Card>
                </div>

                <div className="space-y-6">
                    {/* Data pemohon */}
                    <Card>
                        <h2 className="text-xl font-display font-bold mb-4">👤 Data Pemohon</h2>
                        <dl className="space-y-3">
                            <SmallField label="Nama" value={surat.pemohon?.nama} />
                            <SmallField label="NIK" value={surat.pemohon?.nik} />
                            <SmallField label="TTL" value={`${surat.pemohon?.tempat_lahir || '-'}, ${surat.pemohon?.tanggal_lahir || '-'}`} />
                            <SmallField label="Jenis Kelamin" value={surat.pemohon?.jenis_kelamin} />
                            <SmallField label="Agama" value={surat.pemohon?.agama} />
                            <SmallField label="Pekerjaan" value={surat.pemohon?.pekerjaan} />
                            <SmallField label="Alamat" value={surat.pemohon?.alamat} />
                            <SmallField label="RT/RW" value={`${surat.pemohon?.rt}/${surat.pemohon?.rw}`} />
                            <SmallField label="No. HP" value={surat.pemohon?.no_hp} />
                        </dl>
                    </Card>

                    {/* Aksi */}
                    {pending && (
                        <Card className="bg-amber-50 border-amber-200">
                            <h2 className="text-lg font-display font-bold mb-3">⚡ Tindakan</h2>
                            <div className="space-y-2">
                                <Button onClick={() => setMode('terima')} variant="success" size="lg" className="w-full">
                                    ✅ Setujui Surat
                                </Button>
                                <Button onClick={() => setMode('tolak')} variant="danger" size="lg" className="w-full">
                                    ❌ Tolak Pengajuan
                                </Button>
                            </div>
                        </Card>
                    )}

                    <Button href={route('admin.surat.index')} variant="secondary" size="lg" className="w-full">
                        ← Kembali ke Daftar
                    </Button>
                </div>
            </div>

            {/* Modal ACC/Tolak */}
            <Modal show={!!mode} onClose={close} maxWidth="lg">
                <form onSubmit={submit} className="p-6">
                    <h3 className="text-2xl font-display font-bold mb-2">
                        {mode === 'terima' ? '✅ Setujui Surat' : '❌ Tolak Pengajuan'}
                    </h3>
                    <p className="text-ink-600 mb-4">
                        {mode === 'terima'
                            ? 'Surat akan disetujui dan nomor surat akan otomatis dibuat. Warga bisa langsung mengunduh PDF.'
                            : 'Mohon jelaskan alasan penolakan agar warga tahu apa yang perlu diperbaiki.'}
                    </p>

                    <InputLabel value={mode === 'terima' ? 'Catatan (opsional)' : 'Alasan Penolakan'} required={mode === 'tolak'} />
                    <Textarea
                        value={form.data.catatan}
                        onChange={(e) => form.setData('catatan', e.target.value)}
                        rows={4}
                        placeholder={mode === 'terima' ? 'Contoh: Surat disetujui, silakan diambil...' : 'Contoh: Data alamat pada pengajuan tidak sesuai dengan KTP...'}
                    />
                    <InputError message={form.errors.catatan} />

                    <div className="mt-5 flex gap-2">
                        <Button type="submit" variant={mode === 'terima' ? 'success' : 'danger'} size="lg" className="flex-1" disabled={form.processing}>
                            {form.processing ? 'Memproses...' : mode === 'terima' ? '✅ Ya, Setujui' : '❌ Ya, Tolak'}
                        </Button>
                        <Button type="button" onClick={close} variant="secondary" size="lg">
                            Batal
                        </Button>
                    </div>
                </form>
            </Modal>
        </AuthenticatedLayout>
    );
}

function Field({ label, value, full = false }) {
    return (
        <div className={full ? 'md:col-span-2' : ''}>
            <dt className="text-xs font-semibold text-ink-500 uppercase tracking-wide">{label}</dt>
            <dd className="text-ink-900 mt-0.5 font-medium capitalize">{value || '-'}</dd>
        </div>
    );
}

function SmallField({ label, value }) {
    return (
        <div className="flex justify-between gap-3 text-sm">
            <dt className="text-ink-500 font-medium shrink-0">{label}</dt>
            <dd className="text-ink-900 font-semibold text-right">{value || '-'}</dd>
        </div>
    );
}
