import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Card from '@/Components/Card';
import Button from '@/Components/Button';
import Badge from '@/Components/Badge';

export default function Show({ surat }) {
    const canDownload = surat.status === 'diterima';

    return (
        <AuthenticatedLayout
            title="Detail Surat"
            header={
                <div className="flex items-start gap-4">
                    <div className="h-14 w-14 rounded-2xl bg-brand-50 border-2 border-brand-200 flex items-center justify-center text-3xl shrink-0">
                        {surat.jenis?.icon || '📄'}
                    </div>
                    <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                            <h1 className="text-2xl md:text-3xl font-display font-bold text-ink-950">{surat.jenis?.nama}</h1>
                            <Badge label={surat.status_badge.label} variant={surat.status_badge.class} />
                        </div>
                        {surat.nomor_surat && <p className="text-sm font-mono text-ink-500 mt-1">No. {surat.nomor_surat}</p>}
                    </div>
                </div>
            }
        >
            <div className="space-y-6 max-w-3xl">
                {/* Status banner */}
                {surat.status === 'menunggu' && (
                    <div className="bg-amber-50 border-2 border-amber-200 rounded-xl p-5 text-amber-900">
                        <div className="flex gap-3">
                            <span className="text-3xl" aria-hidden>⏳</span>
                            <div>
                                <p className="font-bold text-lg">Menunggu Persetujuan RT</p>
                                <p className="text-sm mt-1">Pengajuan Anda sedang diperiksa oleh Pak/Bu RT. Mohon tunggu.</p>
                            </div>
                        </div>
                    </div>
                )}

                {surat.status === 'diterima' && (
                    <div className="bg-emerald-50 border-2 border-emerald-200 rounded-xl p-5 text-emerald-900">
                        <div className="flex gap-3">
                            <span className="text-3xl" aria-hidden>✅</span>
                            <div className="flex-1">
                                <p className="font-bold text-lg">Surat Telah Disetujui</p>
                                <p className="text-sm mt-1">Surat Anda sudah di-ACC Pak/Bu RT dan siap diunduh.</p>
                                {surat.catatan_rt && <p className="text-sm mt-2"><strong>Catatan RT:</strong> {surat.catatan_rt}</p>}
                            </div>
                            <Button href={route('warga.surat.download', surat.id)} variant="success" size="lg">
                                📥 Unduh PDF
                            </Button>
                        </div>
                    </div>
                )}

                {surat.status === 'ditolak' && (
                    <div className="bg-rose-50 border-2 border-rose-200 rounded-xl p-5 text-rose-900">
                        <div className="flex gap-3">
                            <span className="text-3xl" aria-hidden>❌</span>
                            <div>
                                <p className="font-bold text-lg">Pengajuan Ditolak</p>
                                {surat.catatan_rt && <p className="text-sm mt-1"><strong>Alasan:</strong> {surat.catatan_rt}</p>}
                                <p className="text-sm mt-2">Anda dapat mengajukan surat baru dengan data yang sudah diperbaiki.</p>
                            </div>
                        </div>
                    </div>
                )}

                <Card>
                    <h2 className="text-xl font-display font-bold text-ink-950 mb-4">Informasi Surat</h2>
                    <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Field label="Jenis Surat" value={surat.jenis?.nama} />
                        <Field label="Keperluan" value={surat.keperluan} full />
                        <Field label="Diajukan pada" value={surat.dibuat} />
                        {surat.diproses && <Field label="Diproses pada" value={surat.diproses} />}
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
                                            className="flex items-center gap-2 text-brand-600 hover:underline font-semibold text-lg">
                                            <span aria-hidden>📄</span> {f.nama}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </Card>

                <Button href={route('warga.surat.index')} variant="secondary" size="lg">
                    ← Kembali ke Riwayat
                </Button>
            </div>
        </AuthenticatedLayout>
    );
}

function Field({ label, value, full = false }) {
    return (
        <div className={full ? 'md:col-span-2' : ''}>
            <dt className="text-xs font-semibold text-ink-500 uppercase tracking-wide">{label}</dt>
            <dd className="text-ink-900 mt-0.5 font-medium">{value || '-'}</dd>
        </div>
    );
}
