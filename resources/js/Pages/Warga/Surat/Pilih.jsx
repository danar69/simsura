import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Card from '@/Components/Card';
import { Link } from '@inertiajs/react';

export default function Pilih({ kategori }) {
    return (
        <AuthenticatedLayout
            title="Pilih Jenis Surat"
            header={
                <div>
                    <h1 className="text-3xl font-display font-bold text-ink-950">Pilih Jenis Surat</h1>
                    <p className="text-ink-600 mt-1">Klik jenis surat yang ingin Anda buat.</p>
                </div>
            }
        >
            <div className="space-y-8">
                {kategori.map((kat) => (
                    <section key={kat.kategori}>
                        <h2 className="text-xl font-display font-bold text-ink-800 mb-3 flex items-center gap-2">
                            <span className="h-1 w-8 bg-brand-500 rounded-full" />
                            {kat.label}
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {kat.items.map((item) => (
                                <Link
                                    key={item.id}
                                    href={route('warga.surat.create', item.id)}
                                    className="group"
                                >
                                    <Card className="h-full hover:border-brand-400 hover:shadow-pop transition cursor-pointer">
                                        <div className="flex items-start gap-4">
                                            <div className="h-14 w-14 rounded-2xl bg-brand-50 border-2 border-brand-200 group-hover:bg-brand-100 flex items-center justify-center text-3xl shrink-0">
                                                {item.icon || '📄'}
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="font-bold text-ink-950 text-lg leading-tight">{item.nama}</h3>
                                                {item.deskripsi && (
                                                    <p className="text-sm text-ink-600 mt-1">{item.deskripsi}</p>
                                                )}
                                                <span className="inline-flex items-center gap-1 mt-3 text-brand-600 font-semibold text-sm group-hover:gap-2 transition-all">
                                                    Buat Surat →
                                                </span>
                                            </div>
                                        </div>
                                    </Card>
                                </Link>
                            ))}
                        </div>
                    </section>
                ))}
            </div>
        </AuthenticatedLayout>
    );
}
