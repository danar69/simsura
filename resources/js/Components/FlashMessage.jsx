import { usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

export default function FlashMessage() {
    const { flash } = usePage().props;
    const [visible, setVisible] = useState(true);
    const [current, setCurrent] = useState(null);

    useEffect(() => {
        if (flash?.success || flash?.error) {
            setCurrent(flash);
            setVisible(true);
            const t = setTimeout(() => setVisible(false), 6000);
            return () => clearTimeout(t);
        }
    }, [flash]);

    if (!current || !visible) return null;

    const isSuccess = !!current.success;
    const message = current.success || current.error;

    return (
        <div
            role="status"
            aria-live="polite"
            className="fixed top-24 right-4 left-4 md:left-auto md:right-8 md:max-w-md z-50 animate-[slidein_.3s_ease-out]"
        >
            <div
                className={
                    'rounded-2xl border-2 p-5 shadow-pop flex items-start gap-3 ' +
                    (isSuccess
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                        : 'bg-rose-50 border-rose-300 text-rose-900')
                }
            >
                <span className="text-3xl" aria-hidden>
                    {isSuccess ? '✅' : '⚠️'}
                </span>
                <div className="flex-1">
                    <p className="font-semibold text-lg">
                        {isSuccess ? 'Berhasil' : 'Terjadi Kesalahan'}
                    </p>
                    <p className="text-base mt-0.5">{message}</p>
                </div>
                <button
                    onClick={() => setVisible(false)}
                    aria-label="Tutup"
                    className="text-2xl leading-none opacity-60 hover:opacity-100"
                >
                    ×
                </button>
            </div>
        </div>
    );
}
