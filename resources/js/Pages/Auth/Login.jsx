import { useState, useEffect } from 'react';
import { useForm, Link, router } from '@inertiajs/react';
import GuestLayout from '@/Layouts/GuestLayout';
import Button from '@/Components/Button';
import Card from '@/Components/Card';
import TextInput from '@/Components/TextInput';
import InputLabel from '@/Components/InputLabel';
import InputError from '@/Components/InputError';

export default function Login({ status }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        nik: '',
        tanggal_lahir: '',
        password: '',
        captcha: '',
        remember: false,
    });

    const [showPassword, setShowPassword] = useState(false);
    const [soalCaptcha, setSoalCaptcha] = useState('...');

    // Ambil soal captcha dari server
    const muatCaptcha = () => {
        fetch(route('captcha.generate'), { headers: { Accept: 'application/json' } })
            .then((r) => r.json())
            .then((d) => setSoalCaptcha(d.soal))
            .catch(() => setSoalCaptcha('? + ?'));
    };

    useEffect(() => {
        muatCaptcha();
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('login'), {
            onError: () => {
                muatCaptcha();          // soal baru setiap gagal
                setData('captcha', '');
            },
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout title="Masuk">
            <Card className="p-8 md:p-10">
                <div className="text-center mb-8">
                    <div className="h-20 w-20 mx-auto rounded-2xl bg-gradient-to-br from-brand-400 to-brand-600 border-b-4 border-brand-700 shadow-pop flex items-center justify-center">
                        <span className="text-4xl" aria-hidden>🔑</span>
                    </div>
                    <h1 className="mt-4 text-3xl font-display font-bold text-ink-950">Masuk ke SIMSURA</h1>
                    <p className="mt-2 text-lg text-ink-600">Silakan isi data di bawah ini</p>
                </div>

                {status && (
                    <div className="mb-5 p-4 rounded-xl bg-emerald-50 border-2 border-emerald-200 text-emerald-800 font-medium text-lg">
                        {status}
                    </div>
                )}

                <form onSubmit={submit} className="space-y-5">
                    {/* NIK */}
                    <div>
                        <InputLabel htmlFor="nik" value="1. Nomor Induk Kependudukan (NIK)" required />
                        <TextInput
                            id="nik"
                            name="nik"
                            value={data.nik}
                            onChange={(e) => setData('nik', e.target.value.replace(/\D/g, ''))}
                            placeholder="Contoh: 3201010101800001"
                            inputMode="numeric"
                            maxLength={16}
                            isFocused
                            autoComplete="username"
                            required
                        />
                        <p className="text-base text-ink-500 mt-1.5">NIK ada di KTP Anda, 16 digit angka.</p>
                        <InputError message={errors.nik} />
                    </div>

                    {/* Tanggal Lahir */}
                    <div>
                        <InputLabel htmlFor="tanggal_lahir" value="2. Tanggal Lahir" required />
                        <TextInput
                            id="tanggal_lahir"
                            name="tanggal_lahir"
                            type="date"
                            value={data.tanggal_lahir}
                            onChange={(e) => setData('tanggal_lahir', e.target.value)}
                            required
                        />
                        <p className="text-base text-ink-500 mt-1.5">Seperti yang tertulis di KTP.</p>
                        <InputError message={errors.tanggal_lahir} />
                    </div>

                    {/* Password */}
                    <div>
                        <InputLabel htmlFor="password" value="3. Password" required />
                        <div className="relative">
                            <TextInput
                                id="password"
                                name="password"
                                type={showPassword ? 'text' : 'password'}
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                placeholder="Password Anda"
                                autoComplete="current-password"
                                className="pr-28"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword((v) => !v)}
                                className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-2 rounded-lg bg-ink-100 hover:bg-ink-200 text-base font-semibold text-ink-700"
                            >
                                {showPassword ? '🙈 Sembunyikan' : '👁️ Lihat'}
                            </button>
                        </div>
                        <InputError message={errors.password} />
                    </div>

                    {/* Captcha */}
                    <div>
                        <InputLabel htmlFor="captcha" value="4. Penjumlahan Keamanan (anti-robot)" required />
                        <div className="flex items-center gap-3">
                            <div className="flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-50 border-2 border-amber-200 select-none">
                                <span className="text-2xl font-bold text-ink-900 tracking-wider">{soalCaptcha} = ?</span>
                                <button
                                    type="button"
                                    onClick={muatCaptcha}
                                    title="Ganti soal"
                                    className="ml-1 text-xl hover:rotate-90 transition"
                                    aria-label="Ganti soal"
                                >
                                    🔄
                                </button>
                            </div>
                            <TextInput
                                id="captcha"
                                name="captcha"
                                value={data.captcha}
                                onChange={(e) => setData('captcha', e.target.value.replace(/\D/g, ''))}
                                placeholder="Jawaban"
                                inputMode="numeric"
                                maxLength={3}
                                className="flex-1 text-center"
                                required
                            />
                        </div>
                        <p className="text-base text-ink-500 mt-1.5">Jumlahkan dua angka di atas, lalu tulis hasilnya.</p>
                        <InputError message={errors.captcha} />
                    </div>

                    <label className="flex items-center gap-3 cursor-pointer select-none">
                        <input
                            type="checkbox"
                            checked={data.remember}
                            onChange={(e) => setData('remember', e.target.checked)}
                            className="h-6 w-6 rounded border-2 border-ink-300 text-brand-500 focus:ring-brand-400"
                        />
                        <span className="text-lg text-ink-700">Ingat saya di perangkat ini</span>
                    </label>

                    <Button type="submit" size="xl" className="w-full" disabled={processing}>
                        {processing ? 'Memproses...' : '🔓 Masuk'}
                    </Button>
                </form>

                <div className="mt-8 pt-6 border-t-2 border-ink-100 text-center space-y-3">
                    <p className="text-lg text-ink-700">Belum punya akun?</p>
                    <Link
                        href={route('register')}
                        className="inline-flex items-center justify-center gap-2 w-full px-6 py-4 rounded-xl bg-white hover:bg-emerald-50 text-emerald-700 text-lg font-bold border-2 border-emerald-300 shadow-soft"
                    >
                        📝 Daftar Akun Baru
                    </Link>
                    <p className="text-base text-ink-500">
                        Akun baru harus disetujui Ketua RT sebelum bisa digunakan.
                    </p>
                </div>
            </Card>
        </GuestLayout>
    );
}
