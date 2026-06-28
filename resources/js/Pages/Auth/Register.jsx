import { useState } from 'react';
import { useForm, Link } from '@inertiajs/react';
import GuestLayout from '@/Layouts/GuestLayout';
import Button from '@/Components/Button';
import Card from '@/Components/Card';
import TextInput from '@/Components/TextInput';
import InputLabel from '@/Components/InputLabel';
import InputError from '@/Components/InputError';
import SelectInput from '@/Components/SelectInput';

// Aturan password ditampilkan langsung agar mudah diikuti pengguna lansia.
function syaratPassword(pw) {
    return [
        { ok: pw.length >= 8, teks: 'Minimal 8 karakter' },
        { ok: /[A-Z]/.test(pw), teks: 'Ada huruf BESAR (A-Z)' },
        { ok: /[a-z]/.test(pw), teks: 'Ada huruf kecil (a-z)' },
        { ok: /[0-9]/.test(pw), teks: 'Ada angka (0-9)' },
        { ok: /[^A-Za-z0-9]/.test(pw), teks: 'Ada simbol (! @ # $ %)' },
    ];
}

export default function Register() {
    const { data, setData, post, processing, errors } = useForm({
        nik: '',
        nama: '',
        tanggal_lahir: '',
        jenis_kelamin: '',
        no_hp: '',
        alamat: '',
        password: '',
        password_confirmation: '',
    });

    const [showPw, setShowPw] = useState(false);
    const syarat = syaratPassword(data.password);

    const submit = (e) => {
        e.preventDefault();
        post(route('register'));
    };

    return (
        <GuestLayout title="Daftar Akun">
            <Card className="p-8 md:p-10">
                <div className="text-center mb-8">
                    <div className="h-20 w-20 mx-auto rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 border-b-4 border-emerald-700 shadow-pop flex items-center justify-center">
                        <span className="text-4xl" aria-hidden>📝</span>
                    </div>
                    <h1 className="mt-4 text-3xl font-display font-bold text-ink-950">Daftar Akun Baru</h1>
                    <p className="mt-2 text-lg text-ink-600">Isi data sesuai KTP Anda</p>
                </div>

                <div className="mb-6 p-4 rounded-xl bg-amber-50 border-2 border-amber-200 text-amber-900 text-base">
                    ℹ️ Setelah mendaftar, akun Anda akan <b>diperiksa & disetujui Ketua RT</b> terlebih dahulu.
                    Anda baru bisa masuk setelah disetujui.
                </div>

                <form onSubmit={submit} className="space-y-5">
                    <div>
                        <InputLabel htmlFor="nik" value="NIK (16 digit di KTP)" required />
                        <TextInput
                            id="nik" value={data.nik} isFocused inputMode="numeric" maxLength={16}
                            onChange={(e) => setData('nik', e.target.value.replace(/\D/g, ''))}
                            placeholder="Contoh: 3201010101800001"
                        />
                        <InputError message={errors.nik} />
                    </div>

                    <div>
                        <InputLabel htmlFor="nama" value="Nama Lengkap" required />
                        <TextInput id="nama" value={data.nama}
                            onChange={(e) => setData('nama', e.target.value)} placeholder="Nama sesuai KTP" />
                        <InputError message={errors.nama} />
                    </div>

                    <div className="grid md:grid-cols-2 gap-5">
                        <div>
                            <InputLabel htmlFor="tanggal_lahir" value="Tanggal Lahir" required />
                            <TextInput id="tanggal_lahir" type="date" value={data.tanggal_lahir}
                                onChange={(e) => setData('tanggal_lahir', e.target.value)} />
                            <InputError message={errors.tanggal_lahir} />
                        </div>
                        <div>
                            <InputLabel htmlFor="jenis_kelamin" value="Jenis Kelamin" required />
                            <SelectInput id="jenis_kelamin" value={data.jenis_kelamin}
                                onChange={(e) => setData('jenis_kelamin', e.target.value)}>
                                <option value="">-- Pilih --</option>
                                <option value="L">Laki-laki</option>
                                <option value="P">Perempuan</option>
                            </SelectInput>
                            <InputError message={errors.jenis_kelamin} />
                        </div>
                    </div>

                    <div>
                        <InputLabel htmlFor="no_hp" value="Nomor HP / WhatsApp" required />
                        <TextInput id="no_hp" value={data.no_hp} inputMode="numeric"
                            onChange={(e) => setData('no_hp', e.target.value.replace(/[^\d+]/g, ''))}
                            placeholder="Contoh: 081234567890" />
                        <p className="text-base text-ink-500 mt-1.5">Dipakai untuk menerima pemberitahuan status surat.</p>
                        <InputError message={errors.no_hp} />
                    </div>

                    <div>
                        <InputLabel htmlFor="alamat" value="Alamat Tempat Tinggal" required />
                        <TextInput id="alamat" value={data.alamat}
                            onChange={(e) => setData('alamat', e.target.value)} placeholder="Jl. ... No. ..." />
                        <InputError message={errors.alamat} />
                    </div>

                    {/* Password */}
                    <div>
                        <InputLabel htmlFor="password" value="Buat Password" required />
                        <div className="relative">
                            <TextInput
                                id="password" type={showPw ? 'text' : 'password'} value={data.password}
                                onChange={(e) => setData('password', e.target.value)} className="pr-28"
                                placeholder="Buat password yang kuat"
                            />
                            <button type="button" onClick={() => setShowPw((v) => !v)}
                                className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-2 rounded-lg bg-ink-100 hover:bg-ink-200 text-base font-semibold text-ink-700">
                                {showPw ? '🙈' : '👁️'}
                            </button>
                        </div>
                        {/* Daftar syarat password (centang hijau saat terpenuhi) */}
                        <ul className="mt-3 space-y-1.5 bg-ink-50 rounded-xl p-4">
                            {syarat.map((s, i) => (
                                <li key={i} className={`flex items-center gap-2 text-base ${s.ok ? 'text-emerald-700' : 'text-ink-500'}`}>
                                    <span>{s.ok ? '✅' : '⬜'}</span> {s.teks}
                                </li>
                            ))}
                        </ul>
                        <InputError message={errors.password} />
                    </div>

                    <div>
                        <InputLabel htmlFor="password_confirmation" value="Ulangi Password" required />
                        <TextInput
                            id="password_confirmation" type={showPw ? 'text' : 'password'}
                            value={data.password_confirmation}
                            onChange={(e) => setData('password_confirmation', e.target.value)}
                            placeholder="Tulis ulang password yang sama"
                        />
                        {data.password_confirmation && data.password !== data.password_confirmation && (
                            <p className="text-rose-600 text-base mt-1.5">Password belum sama.</p>
                        )}
                    </div>

                    <Button type="submit" size="xl" className="w-full" disabled={processing}>
                        {processing ? 'Memproses...' : '✅ Daftar Sekarang'}
                    </Button>
                </form>

                <div className="mt-8 pt-6 border-t-2 border-ink-100 text-center">
                    <p className="text-lg text-ink-700">Sudah punya akun?</p>
                    <Link href={route('login')} className="text-brand-600 font-bold text-lg hover:underline">
                        ← Kembali ke halaman Masuk
                    </Link>
                </div>
            </Card>
        </GuestLayout>
    );
}
