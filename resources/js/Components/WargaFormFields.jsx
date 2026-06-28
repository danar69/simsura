import TextInput from '@/Components/TextInput';
import Textarea from '@/Components/Textarea';
import SelectInput from '@/Components/SelectInput';
import InputLabel from '@/Components/InputLabel';
import InputError from '@/Components/InputError';
import Card from '@/Components/Card';

export default function WargaFormFields({ data, setData, errors, isEdit = false }) {
    const F = (k, v) => setData(k, v);

    return (
        <div className="space-y-6">
            <Card>
                <h2 className="text-xl font-display font-bold mb-4">🪪 Data Identitas</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Row>
                        <InputLabel value="NIK (16 digit)" required />
                        <TextInput value={data.nik} onChange={(e) => F('nik', e.target.value.replace(/\D/g, ''))} maxLength={16} inputMode="numeric" required />
                        <InputError message={errors.nik} />
                    </Row>
                    <Row>
                        <InputLabel value="Nama Lengkap" required />
                        <TextInput value={data.nama} onChange={(e) => F('nama', e.target.value)} required />
                        <InputError message={errors.nama} />
                    </Row>
                    <Row>
                        <InputLabel value="Tempat Lahir" />
                        <TextInput value={data.tempat_lahir || ''} onChange={(e) => F('tempat_lahir', e.target.value)} />
                    </Row>
                    <Row>
                        <InputLabel value="Tanggal Lahir" required />
                        <TextInput type="date" value={data.tanggal_lahir || ''} onChange={(e) => F('tanggal_lahir', e.target.value)} required />
                        <InputError message={errors.tanggal_lahir} />
                    </Row>
                    <Row>
                        <InputLabel value="Jenis Kelamin" required />
                        <SelectInput value={data.jenis_kelamin} onChange={(e) => F('jenis_kelamin', e.target.value)} required>
                            <option value="L">Laki-laki</option>
                            <option value="P">Perempuan</option>
                        </SelectInput>
                    </Row>
                    <Row>
                        <InputLabel value="Agama" />
                        <SelectInput value={data.agama || ''} onChange={(e) => F('agama', e.target.value)}>
                            <option value="">-- Pilih --</option>
                            {['Islam','Kristen','Katolik','Hindu','Buddha','Konghucu'].map((a) => <option key={a} value={a}>{a}</option>)}
                        </SelectInput>
                    </Row>
                    <Row>
                        <InputLabel value="Status Perkawinan" />
                        <SelectInput value={data.status_perkawinan || ''} onChange={(e) => F('status_perkawinan', e.target.value)}>
                            <option value="">-- Pilih --</option>
                            {['Belum Kawin','Kawin','Cerai Hidup','Cerai Mati'].map((a) => <option key={a} value={a}>{a}</option>)}
                        </SelectInput>
                    </Row>
                    <Row>
                        <InputLabel value="Pekerjaan" />
                        <TextInput value={data.pekerjaan || ''} onChange={(e) => F('pekerjaan', e.target.value)} />
                    </Row>
                    <Row>
                        <InputLabel value="Kewarganegaraan" />
                        <TextInput value={data.kewarganegaraan || 'WNI'} onChange={(e) => F('kewarganegaraan', e.target.value)} />
                    </Row>
                    <Row>
                        <InputLabel value="No. HP" />
                        <TextInput value={data.no_hp || ''} onChange={(e) => F('no_hp', e.target.value)} inputMode="tel" />
                    </Row>
                </div>
            </Card>

            <Card>
                <h2 className="text-xl font-display font-bold mb-4">🏠 Alamat</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Row full>
                        <InputLabel value="Alamat Lengkap" />
                        <Textarea value={data.alamat || ''} onChange={(e) => F('alamat', e.target.value)} rows={2} />
                    </Row>
                    <Row>
                        <InputLabel value="RT" />
                        <TextInput value={data.rt || ''} onChange={(e) => F('rt', e.target.value)} maxLength={5} />
                    </Row>
                    <Row>
                        <InputLabel value="RW" />
                        <TextInput value={data.rw || ''} onChange={(e) => F('rw', e.target.value)} maxLength={5} />
                    </Row>
                    <Row>
                        <InputLabel value="Kelurahan/Desa" />
                        <TextInput value={data.kelurahan || ''} onChange={(e) => F('kelurahan', e.target.value)} />
                    </Row>
                    <Row>
                        <InputLabel value="Kecamatan" />
                        <TextInput value={data.kecamatan || ''} onChange={(e) => F('kecamatan', e.target.value)} />
                    </Row>
                    <Row>
                        <InputLabel value="Kota/Kabupaten" />
                        <TextInput value={data.kota || ''} onChange={(e) => F('kota', e.target.value)} />
                    </Row>
                    <Row>
                        <InputLabel value="Provinsi" />
                        <TextInput value={data.provinsi || ''} onChange={(e) => F('provinsi', e.target.value)} />
                    </Row>
                </div>
            </Card>

            <Card>
                <h2 className="text-xl font-display font-bold mb-1">🔒 Password Akun</h2>
                <p className="text-base text-ink-600 mb-4">
                    {isEdit
                        ? 'Kosongkan jika tidak ingin mengubah password warga.'
                        : 'Buat password untuk warga. Wajib ada huruf BESAR, angka, dan simbol (! @ # $ %).'}
                </p>
                <Row full>
                    <InputLabel value={isEdit ? 'Password Baru (opsional)' : 'Password'} required={!isEdit} />
                    <TextInput
                        type="text"
                        value={data.password || ''}
                        onChange={(e) => F('password', e.target.value)}
                        placeholder="Contoh: Warga2026!"
                    />
                    <InputError message={errors.password} />
                </Row>
            </Card>
        </div>
    );
}

function Row({ children, full = false }) {
    return <div className={full ? 'md:col-span-2' : ''}>{children}</div>;
}
