import { useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Button from '@/Components/Button';
import WargaFormFields from '@/Components/WargaFormFields';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        nik: '', nama: '', tanggal_lahir: '', tempat_lahir: '',
        jenis_kelamin: 'L', agama: '', status_perkawinan: '', pekerjaan: '',
        kewarganegaraan: 'WNI', alamat: '', rt: '001', rw: '005',
        kelurahan: '', kecamatan: '', kota: '', provinsi: '', no_hp: '',
        password: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.warga.store'));
    };

    return (
        <AuthenticatedLayout
            title="Tambah Warga"
            header={<h1 className="text-3xl font-display font-bold text-ink-950">Tambah Warga Baru</h1>}
        >
            <form onSubmit={submit} className="space-y-6 max-w-4xl">
                <WargaFormFields data={data} setData={setData} errors={errors} />
                <div className="flex gap-3">
                    <Button type="submit" size="xl" disabled={processing} className="flex-1">
                        {processing ? 'Menyimpan...' : '💾 Simpan Warga'}
                    </Button>
                    <Button href={route('admin.warga.index')} variant="secondary" size="xl">Batal</Button>
                </div>
            </form>
        </AuthenticatedLayout>
    );
}
