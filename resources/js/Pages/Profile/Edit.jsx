import { useForm, usePage } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Card from '@/Components/Card';
import Button from '@/Components/Button';
import TextInput from '@/Components/TextInput';
import Textarea from '@/Components/Textarea';
import InputLabel from '@/Components/InputLabel';
import InputError from '@/Components/InputError';

export default function Edit({ user }) {
    const { data, setData, patch, processing, errors } = useForm({
        nama: user.nama || '',
        no_hp: user.no_hp || '',
        alamat: user.alamat || '',
    });

    const submit = (e) => {
        e.preventDefault();
        patch(route('profile.update'));
    };

    return (
        <AuthenticatedLayout
            title="Profil Saya"
            header={<h1 className="text-3xl font-display font-bold text-ink-950">Profil Saya</h1>}
        >
            <div className="max-w-2xl space-y-6">
                <Card className="bg-ink-50">
                    <h2 className="text-lg font-display font-bold mb-3">Data Identitas (tidak bisa diubah)</h2>
                    <dl className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                        <div><dt className="font-semibold text-ink-500">NIK</dt><dd className="font-mono">{user.nik}</dd></div>
                        <div><dt className="font-semibold text-ink-500">Tanggal Lahir</dt><dd>{user.tanggal_lahir?.substring(0, 10)}</dd></div>
                        <div><dt className="font-semibold text-ink-500">Peran</dt><dd className="uppercase">{user.role}</dd></div>
                        <div><dt className="font-semibold text-ink-500">RT / RW</dt><dd>{user.rt} / {user.rw}</dd></div>
                    </dl>
                    <p className="text-xs text-ink-500 mt-3">Untuk mengubah data identitas, hubungi Pak/Bu RT.</p>
                </Card>

                <form onSubmit={submit}>
                    <Card>
                        <h2 className="text-xl font-display font-bold mb-4">Data Kontak</h2>
                        <div className="space-y-4">
                            <div>
                                <InputLabel value="Nama Lengkap" required />
                                <TextInput value={data.nama} onChange={(e) => setData('nama', e.target.value)} required />
                                <InputError message={errors.nama} />
                            </div>
                            <div>
                                <InputLabel value="No. HP" />
                                <TextInput value={data.no_hp} onChange={(e) => setData('no_hp', e.target.value)} inputMode="tel" />
                                <InputError message={errors.no_hp} />
                            </div>
                            <div>
                                <InputLabel value="Alamat" />
                                <Textarea value={data.alamat} onChange={(e) => setData('alamat', e.target.value)} rows={3} />
                                <InputError message={errors.alamat} />
                            </div>
                        </div>
                        <Button type="submit" size="lg" disabled={processing} className="mt-5">
                            {processing ? 'Menyimpan...' : '💾 Simpan Profil'}
                        </Button>
                    </Card>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
