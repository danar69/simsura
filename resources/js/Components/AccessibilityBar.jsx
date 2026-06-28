import { useState, useEffect } from 'react';

/**
 * Bilah Aksesibilitas — membantu pengguna lansia / kurang melihat.
 * - Pengatur ukuran huruf (Normal / Besar / Sangat Besar) yang tersimpan.
 * - Tombol Bantuan dengan langkah-langkah sederhana.
 *
 * Ukuran huruf bekerja dengan menambah class pada <html> sehingga seluruh
 * teks ikut membesar (memakai satuan rem di Tailwind).
 */
const UKURAN = [
    { key: 'normal', label: 'A',   judul: 'Huruf Normal',       scale: '100%' },
    { key: 'besar',  label: 'A+',  judul: 'Huruf Besar',        scale: '112%' },
    { key: 'jumbo',  label: 'A++', judul: 'Huruf Sangat Besar', scale: '125%' },
];

export default function AccessibilityBar() {
    const [ukuran, setUkuran] = useState('normal');
    const [bantuanBuka, setBantuanBuka] = useState(false);

    // Muat preferensi tersimpan
    useEffect(() => {
        try {
            const simpan = localStorage.getItem('simsura_ukuran_huruf');
            if (simpan) setUkuran(simpan);
        } catch (e) { /* abaikan */ }
    }, []);

    // Terapkan ke <html>
    useEffect(() => {
        const cfg = UKURAN.find((u) => u.key === ukuran) || UKURAN[0];
        document.documentElement.style.fontSize = cfg.scale;
        try { localStorage.setItem('simsura_ukuran_huruf', ukuran); } catch (e) { /* abaikan */ }
    }, [ukuran]);

    return (
        <>
            {/* Bilah pengatur huruf (atas) */}
            <div className="bg-ink-900 text-white text-sm">
                <div className="mx-auto max-w-7xl px-4 md:px-6 py-2 flex items-center justify-end gap-3">
                    <span className="hidden sm:inline text-ink-300">Ukuran Huruf:</span>
                    <div className="flex items-center gap-1.5">
                        {UKURAN.map((u) => (
                            <button
                                key={u.key}
                                onClick={() => setUkuran(u.key)}
                                title={u.judul}
                                className={`min-w-[40px] px-2 py-1 rounded-lg font-bold border-2 transition ${
                                    ukuran === u.key
                                        ? 'bg-brand-500 border-brand-400 text-white'
                                        : 'bg-transparent border-ink-600 text-ink-200 hover:border-ink-400'
                                }`}
                            >
                                {u.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Tombol Bantuan mengambang */}
            <button
                onClick={() => setBantuanBuka(true)}
                className="fixed bottom-5 right-5 z-40 flex items-center gap-2 px-5 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-lg font-bold shadow-pop border-b-4 border-emerald-800"
            >
                <span aria-hidden className="text-2xl">❓</span> Bantuan
            </button>

            {/* Panel Bantuan */}
            {bantuanBuka && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
                    onClick={() => setBantuanBuka(false)}>
                    <div className="bg-white rounded-2xl max-w-lg w-full p-6 md:p-8 shadow-xl"
                        onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-2xl font-display font-bold text-ink-950">❓ Cara Menggunakan</h2>
                            <button onClick={() => setBantuanBuka(false)}
                                className="h-10 w-10 rounded-xl bg-ink-100 hover:bg-ink-200 text-xl font-bold">✕</button>
                        </div>
                        <ol className="space-y-3 text-lg text-ink-800">
                            <li className="flex gap-3"><span className="font-bold text-brand-600">1.</span>
                                Pilih menu <b>“Buat Surat Baru”</b> untuk mengajukan surat.</li>
                            <li className="flex gap-3"><span className="font-bold text-brand-600">2.</span>
                                Pilih jenis surat, isi keperluan, lalu tekan tombol <b>hijau “Kirim”</b>.</li>
                            <li className="flex gap-3"><span className="font-bold text-brand-600">3.</span>
                                Tunggu Pak/Bu RT menyetujui. Anda akan diberi tahu lewat <b>WhatsApp</b>.</li>
                            <li className="flex gap-3"><span className="font-bold text-brand-600">4.</span>
                                Setelah disetujui, buka <b>“Riwayat Surat”</b> lalu tekan <b>“Unduh PDF”</b>.</li>
                        </ol>
                        <div className="mt-5 p-4 rounded-xl bg-amber-50 border-2 border-amber-200 text-amber-900">
                            💡 Tombol <b>A / A+ / A++</b> di bagian atas dipakai untuk
                            <b> memperbesar tulisan</b> bila terasa kecil.
                        </div>
                        <button onClick={() => setBantuanBuka(false)}
                            className="mt-5 w-full px-6 py-4 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-lg font-bold border-b-4 border-brand-700">
                            Saya Mengerti
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}
