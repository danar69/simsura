import { useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Card from '@/Components/Card';
import Button from '@/Components/Button';
import TextInput from '@/Components/TextInput';
import Textarea from '@/Components/Textarea';
import SelectInput from '@/Components/SelectInput';
import InputLabel from '@/Components/InputLabel';
import InputError from '@/Components/InputError';

export default function Create({ jenis }) {
    const fields = jenis.field_tambahan || [];
    const initial = fields.reduce((a, f) => ({ ...a, [f.name]: '' }), {});
    const { data, setData, post, processing, errors } = useForm({
        keperluan: '',
        data_tambahan: initial,
    });
    const setField = (n, v) => setData('data_tambahan', { ...data.data_tambahan, [n]: v });

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.internal.store', jenis.id));
    };

    return (
        <AuthenticatedLayout
            title={jenis.nama}
            header={
                <div className="flex items-start gap-4">
                    <div className="h-14 w-14 rounded-2xl bg-brand-50 border-2 border-brand-200 flex items-center justify-center text-3xl">
                        {jenis.icon || '📢'}
                    </div>
                    <div>
                        <h1 className="text-2xl md:text-3xl font-display font-bold text-ink-950">{jenis.nama}</h1>
                        {jenis.deskripsi && <p className="text-ink-600 mt-1">{jenis.deskripsi}</p>}
                    </div>
                </div>
            }
        >
            <form onSubmit={submit} className="space-y-6 max-w-3xl">
                <Card>
                    <InputLabel value="Perihal / Judul Surat" required />
                    <TextInput
                        value={data.keperluan}
                        onChange={(e) => setData('keperluan', e.target.value)}
                        placeholder="Contoh: Undangan Rapat Warga Bulanan Oktober 2025"
                        required
                    />
                    <InputError message={errors.keperluan} />
                </Card>

                {fields.length > 0 && (
                    <Card>
                        <h2 className="text-xl font-display font-bold mb-4">📋 Isi Surat</h2>
                        <div className="space-y-4">
                            {fields.map((f) => (
                                <div key={f.name}>
                                    <InputLabel htmlFor={f.name} value={f.label} />
                                    {f.type === 'textarea' ? (
                                        <Textarea
                                            id={f.name}
                                            value={data.data_tambahan[f.name] || ''}
                                            onChange={(e) => setField(f.name, e.target.value)}
                                            rows={5}
                                        />
                                    ) : f.type === 'select' ? (
                                        <SelectInput
                                            id={f.name}
                                            value={data.data_tambahan[f.name] || ''}
                                            onChange={(e) => setField(f.name, e.target.value)}
                                        >
                                            <option value="">-- Pilih --</option>
                                            {f.options?.map((o) => <option key={o} value={o}>{o}</option>)}
                                        </SelectInput>
                                    ) : (
                                        <TextInput
                                            id={f.name}
                                            type={f.type || 'text'}
                                            value={data.data_tambahan[f.name] || ''}
                                            onChange={(e) => setField(f.name, e.target.value)}
                                        />
                                    )}
                                </div>
                            ))}
                        </div>
                    </Card>
                )}

                <div className="flex gap-3">
                    <Button type="submit" size="xl" disabled={processing} className="flex-1">
                        {processing ? 'Menyimpan...' : '💾 Simpan Surat'}
                    </Button>
                    <Button href={route('admin.internal.index')} variant="secondary" size="xl">Batal</Button>
                </div>
            </form>
        </AuthenticatedLayout>
    );
}
