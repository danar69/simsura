import { useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Button from '@/Components/Button';
import WargaFormFields from '@/Components/WargaFormFields';

export default function Edit({ warga }) {
    const { data, setData, put, processing, errors } = useForm({
        nik: warga.nik || '',
        nama: warga.nama || '',
        tanggal_lahir: warga.tanggal_lahir?.substring(0, 10) || '',
        tempat_lahir: warga.tempat_lahir || '',
        jenis_kelamin: warga.jenis_kelamin || 'L',
        agama: warga.agama || '',
        status_perkawinan: warga.status_perkawinan || '',
        pekerjaan: warga.pekerjaan || '',
        kewarganegaraan: warga.kewarganegaraan || 'WNI',
        alamat: warga.alamat || '',
        rt: warga.rt || '001',
        rw: warga.rw || '005',
        kelurahan: warga.kelurahan || '',
        kecamatan: warga.kecamatan || '',
        kota: warga.kota || '',
        provinsi: warga.provinsi || '',
        no_hp: warga.no_hp || '',
        password: '',
    });

    const submit = (e) => {
        e.preventDefault();
        put(route('admin.warga.update', warga.id));
    };

    return (
        <AuthenticatedLayout
            title={`Edit - ${warga.nama}`}
            header={<h1 className="text-3xl font-display font-bold text-ink-950">Edit Data Warga</h1>}
        >
            <form onSubmit={submit} className="space-y-6 max-w-4xl">
                <WargaFormFields data={data} setData={setData} errors={errors} isEdit />
                <div className="flex gap-3">
                    <Button type="submit" size="xl" disabled={processing} className="flex-1">
                        {processing ? 'Menyimpan...' : '💾 Simpan Perubahan'}
                    </Button>
                    <Button href={route('admin.warga.index')} variant="secondary" size="xl">Batal</Button>
                </div>
            </form>
        </AuthenticatedLayout>
    );
}
