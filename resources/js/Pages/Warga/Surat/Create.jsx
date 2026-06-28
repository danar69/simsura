import { useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Card from '@/Components/Card';
import Button from '@/Components/Button';
import TextInput from '@/Components/TextInput';
import Textarea from '@/Components/Textarea';
import SelectInput from '@/Components/SelectInput';
import InputLabel from '@/Components/InputLabel';
import InputError from '@/Components/InputError';

export default function Create({ jenis, user }) {
    const fields = jenis.field_tambahan || [];

    const initial = fields.reduce((acc, f) => ({ ...acc, [f.name]: '' }), {});

    const { data, setData, post, processing, errors } = useForm({
        keperluan: '',
        data_tambahan: initial,
        lampiran: [],
    });

    const setField = (name, value) => setData('data_tambahan', { ...data.data_tambahan, [name]: value });

    const tambahLampiran = (e) => {
        const files = Array.from(e.target.files || []);
        setData('lampiran', [...data.lampiran, ...files].slice(0, 5));
        e.target.value = '';
    };

    const hapusLampiran = (idx) => {
        setData('lampiran', data.lampiran.filter((_, i) => i !== idx));
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('warga.surat.store', jenis.id), { forceFormData: true });
    };

    return (
        <AuthenticatedLayout
            title={jenis.nama}
            header={
                <div className="flex items-start gap-4">
                    <div className="h-14 w-14 rounded-2xl bg-brand-50 border-2 border-brand-200 flex items-center justify-center text-3xl shrink-0">
                        {jenis.icon || '📄'}
                    </div>
                    <div>
                        <h1 className="text-2xl md:text-3xl font-display font-bold text-ink-950">{jenis.nama}</h1>
                        {jenis.deskripsi && <p className="text-ink-600 mt-1">{jenis.deskripsi}</p>}
                    </div>
                </div>
            }
        >
            <form onSubmit={submit} className="space-y-6 max-w-3xl">
                {/* Data diri (readonly) */}
                <Card>
                    <h2 className="text-xl font-display font-bold text-ink-950 mb-4 flex items-center gap-2">
                        <span aria-hidden>👤</span> Data Diri Anda
                    </h2>
                    <p className="text-sm text-ink-500 mb-4">
                        Data ini diambil dari profil Anda. Jika ada yang salah, hubungi Pak/Bu RT untuk diperbaiki.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-ink-50 p-4 rounded-xl">
                        <ReadonlyField label="Nama" value={user.nama} />
                        <ReadonlyField label="NIK" value={user.nik} />
                        <ReadonlyField label="Alamat" value={user.alamat} />
                        <ReadonlyField label="RT / RW" value={`${user.rt} / ${user.rw}`} />
                    </div>
                </Card>

                {/* Keperluan */}
                <Card>
                    <h2 className="text-xl font-display font-bold text-ink-950 mb-4 flex items-center gap-2">
                        <span aria-hidden>📝</span> Keperluan Surat
                    </h2>
                    <div>
                        <InputLabel htmlFor="keperluan" value="Untuk keperluan apa surat ini?" required />
                        <Textarea
                            id="keperluan"
                            value={data.keperluan}
                            onChange={(e) => setData('keperluan', e.target.value)}
                            placeholder="Contoh: Melamar pekerjaan, pengurusan BPJS, pendaftaran sekolah anak, dll."
                            rows={3}
                            required
                        />
                        <InputError message={errors.keperluan} />
                    </div>
                </Card>

                {/* Field tambahan */}
                {fields.length > 0 && (
                    <Card>
                        <h2 className="text-xl font-display font-bold text-ink-950 mb-4 flex items-center gap-2">
                            <span aria-hidden>📋</span> Informasi Tambahan
                        </h2>
                        <div className="space-y-4">
                            {fields.map((f) => (
                                <DynamicField
                                    key={f.name}
                                    field={f}
                                    value={data.data_tambahan[f.name] || ''}
                                    onChange={(v) => setField(f.name, v)}
                                />
                            ))}
                        </div>
                    </Card>
                )}

                {/* Lampiran berkas */}
                <Card>
                    <h2 className="text-xl font-display font-bold text-ink-950 mb-2 flex items-center gap-2">
                        <span aria-hidden>📎</span> Lampiran Berkas <span className="text-base font-normal text-ink-500">(jika diperlukan)</span>
                    </h2>
                    <p className="text-base text-ink-600 mb-4">
                        Lampirkan foto/scan dokumen pendukung bila diperlukan (misalnya: KTP, Kartu Keluarga, Surat Pengantar).
                        Boleh berupa foto (JPG/PNG) atau PDF. Maksimal 5 berkas, tiap berkas maksimal 2 MB.
                    </p>

                    <label className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-brand-300 rounded-xl py-8 px-4 cursor-pointer hover:bg-brand-50 transition">
                        <span className="text-4xl" aria-hidden>📂</span>
                        <span className="text-lg font-semibold text-brand-700">Klik untuk pilih berkas</span>
                        <span className="text-base text-ink-500">atau ambil foto langsung dari kamera HP</span>
                        <input
                            type="file"
                            multiple
                            accept="image/jpeg,image/png,application/pdf"
                            onChange={tambahLampiran}
                            className="hidden"
                        />
                    </label>

                    {data.lampiran.length > 0 && (
                        <ul className="mt-4 space-y-2">
                            {data.lampiran.map((f, i) => (
                                <li key={i} className="flex items-center justify-between gap-3 bg-ink-50 rounded-xl px-4 py-3">
                                    <span className="flex items-center gap-2 text-ink-800 truncate">
                                        <span aria-hidden>{f.type === 'application/pdf' ? '📄' : '🖼️'}</span>
                                        <span className="truncate">{f.name}</span>
                                    </span>
                                    <button type="button" onClick={() => hapusLampiran(i)}
                                        className="text-rose-600 font-semibold text-base shrink-0">✕ Hapus</button>
                                </li>
                            ))}
                        </ul>
                    )}
                    <InputError message={errors.lampiran || errors['lampiran.0']} />
                </Card>

                <div className="flex flex-col md:flex-row gap-3">
                    <Button type="submit" variant="primary" size="xl" disabled={processing} className="flex-1">
                        {processing ? 'Mengirim...' : '📨 Kirim Pengajuan'}
                    </Button>
                    <Button href={route('warga.surat.pilih')} variant="secondary" size="xl">
                        Batal
                    </Button>
                </div>

                <div className="bg-amber-50 border-2 border-amber-200 rounded-xl p-4 text-amber-900">
                    <div className="flex items-start gap-3">
                        <span className="text-2xl" aria-hidden>💡</span>
                        <div className="text-sm">
                            <p className="font-semibold">Setelah dikirim:</p>
                            <ol className="list-decimal list-inside mt-1 space-y-0.5">
                                <li>Pak/Bu RT akan memeriksa pengajuan Anda.</li>
                                <li>Jika disetujui, Anda bisa unduh surat PDF langsung dari halaman Riwayat.</li>
                                <li>Jika ditolak, Anda akan melihat catatan dari RT.</li>
                            </ol>
                        </div>
                    </div>
                </div>
            </form>
        </AuthenticatedLayout>
    );
}

function ReadonlyField({ label, value }) {
    return (
        <div>
            <div className="text-xs font-semibold text-ink-500 uppercase tracking-wide">{label}</div>
            <div className="text-ink-900 font-medium mt-0.5">{value || '-'}</div>
        </div>
    );
}

function DynamicField({ field, value, onChange }) {
    return (
        <div>
            <InputLabel htmlFor={field.name} value={field.label} />
            {field.type === 'textarea' ? (
                <Textarea id={field.name} value={value} onChange={(e) => onChange(e.target.value)} />
            ) : field.type === 'select' ? (
                <SelectInput id={field.name} value={value} onChange={(e) => onChange(e.target.value)}>
                    <option value="">-- Pilih --</option>
                    {field.options?.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                    ))}
                </SelectInput>
            ) : (
                <TextInput
                    id={field.name}
                    type={field.type || 'text'}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                />
            )}
        </div>
    );
}
