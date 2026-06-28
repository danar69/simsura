import { Document, Page, Text, View, StyleSheet, PDFViewer, PDFDownloadLink, Font } from '@react-pdf/renderer';
import { Link } from '@inertiajs/react';
import Button from '@/Components/Button';

// ==================== STYLES PDF ====================
const styles = StyleSheet.create({
    page: {
        paddingHorizontal: 50,
        paddingVertical: 40,
        fontFamily: 'Helvetica',
        fontSize: 11,
        color: '#1b1e2a',
        lineHeight: 1.5,
    },
    /* Kop surat */
    kop: {
        borderBottomWidth: 3,
        borderBottomColor: '#1b1e2a',
        paddingBottom: 10,
        marginBottom: 4,
        textAlign: 'center',
    },
    kopLine1: { fontSize: 14, fontFamily: 'Helvetica-Bold' },
    kopLine2: { fontSize: 16, fontFamily: 'Helvetica-Bold', marginTop: 2 },
    kopLine3: { fontSize: 10, marginTop: 3 },
    kopLine4: { fontSize: 10 },

    /* Header nomor surat */
    nomorBox: {
        textAlign: 'center',
        marginTop: 18,
        marginBottom: 14,
    },
    title: { fontSize: 13, fontFamily: 'Helvetica-Bold', textDecoration: 'underline' },
    nomor: { marginTop: 4, fontSize: 10 },

    /* Paragraf */
    paragraph: { marginBottom: 8, textAlign: 'justify' },

    /* Tabel data pemohon */
    dataBox: { marginBottom: 12, paddingHorizontal: 20 },
    dataRow: { flexDirection: 'row', marginBottom: 3 },
    dataLabel: { width: 130 },
    dataSep: { width: 12 },
    dataValue: { flex: 1, fontFamily: 'Helvetica-Bold' },

    /* Tanda tangan */
    ttd: {
        marginTop: 30,
        flexDirection: 'row',
        justifyContent: 'flex-end',
    },
    ttdBox: { width: 240, textAlign: 'center' },
    ttdLine1: { marginBottom: 3 },
    ttdSpace: { height: 60 },
    ttdNama: { fontFamily: 'Helvetica-Bold', textDecoration: 'underline' },
    ttdJabatan: { fontSize: 10, marginTop: 2 },

    /* Stempel tanda tangan SEMENTARA (elektronik) */
    ttdStamp: {
        marginTop: 6,
        marginBottom: 6,
        marginHorizontal: 20,
        borderWidth: 1.5,
        borderColor: '#1d4ed8',
        borderStyle: 'dashed',
        borderRadius: 6,
        paddingVertical: 8,
        paddingHorizontal: 6,
        alignItems: 'center',
    },
    ttdStampTitle: { fontSize: 8.5, fontFamily: 'Helvetica-Bold', color: '#1d4ed8' },
    ttdStampSub: { fontSize: 7, color: '#1d4ed8', marginTop: 2, textAlign: 'center' },
    ttdStampNote: { fontSize: 7, color: '#777', marginTop: 4, textAlign: 'center' },

    /* Footer */
    footer: {
        position: 'absolute',
        bottom: 20,
        left: 50,
        right: 50,
        borderTopWidth: 1,
        borderTopColor: '#999',
        paddingTop: 6,
        fontSize: 8,
        color: '#999',
        textAlign: 'center',
    },
});

// ==================== KOMPONEN PDF ====================
function SuratDocument({ surat }) {
    const p = surat.pemohon;
    const rtInfo = {
        rt: surat.pemroses?.rt || p?.rt || '001',
        rw: surat.pemroses?.rw || p?.rw || '005',
        kelurahan: p?.kelurahan || '-',
        kecamatan: p?.kecamatan || '-',
        kota: p?.kota || '-',
        provinsi: p?.provinsi || '-',
    };

    const today = new Date().toLocaleDateString('id-ID', {
        day: 'numeric', month: 'long', year: 'numeric',
    });

    const isi = isiSurat(surat);

    return (
        <Document title={`${surat.jenis?.nama} - ${p?.nama}`}>
            <Page size="A4" style={styles.page}>
                {/* Kop Surat */}
                <View style={styles.kop}>
                    <Text style={styles.kopLine1}>PEMERINTAH {rtInfo.kota?.toUpperCase() || 'KABUPATEN'}</Text>
                    <Text style={styles.kopLine1}>KECAMATAN {rtInfo.kecamatan?.toUpperCase()}</Text>
                    <Text style={styles.kopLine1}>KELURAHAN {rtInfo.kelurahan?.toUpperCase()}</Text>
                    <Text style={styles.kopLine2}>RUKUN TETANGGA (RT) {rtInfo.rt} / RW {rtInfo.rw}</Text>
                    <Text style={styles.kopLine3}>Sekretariat: {p?.alamat || '-'}</Text>
                </View>

                {/* Judul */}
                <View style={styles.nomorBox}>
                    <Text style={styles.title}>{surat.jenis?.nama?.toUpperCase()}</Text>
                    {surat.nomor_surat && <Text style={styles.nomor}>Nomor: {surat.nomor_surat}</Text>}
                </View>

                {/* Pembukaan */}
                <Text style={styles.paragraph}>
                    Yang bertanda tangan di bawah ini, Ketua Rukun Tetangga (RT) {rtInfo.rt} / RW {rtInfo.rw}{'\n'}
                    Kelurahan {rtInfo.kelurahan}, Kecamatan {rtInfo.kecamatan}, {rtInfo.kota}, {rtInfo.provinsi},
                    dengan ini menerangkan bahwa:
                </Text>

                {/* Data Pemohon */}
                <View style={styles.dataBox}>
                    <DataLine label="Nama Lengkap" value={p?.nama} />
                    <DataLine label="NIK" value={p?.nik} />
                    <DataLine label="Tempat, Tgl Lahir" value={`${p?.tempat_lahir || '-'}, ${p?.tanggal_lahir || '-'}`} />
                    <DataLine label="Jenis Kelamin" value={p?.jenis_kelamin} />
                    <DataLine label="Agama" value={p?.agama} />
                    <DataLine label="Status Perkawinan" value={p?.status_perkawinan} />
                    <DataLine label="Pekerjaan" value={p?.pekerjaan} />
                    <DataLine label="Kewarganegaraan" value={p?.kewarganegaraan} />
                    <DataLine label="Alamat" value={p?.alamat} />
                </View>

                {/* Isi Surat */}
                <Text style={styles.paragraph}>{isi.pembuka}</Text>

                {/* Data Tambahan (jika ada) */}
                {surat.data_tambahan && Object.keys(surat.data_tambahan).length > 0 && (
                    <View style={styles.dataBox}>
                        {Object.entries(surat.data_tambahan).map(([k, v]) => (
                            v ? <DataLine key={k} label={formatLabel(k)} value={String(v)} /> : null
                        ))}
                    </View>
                )}

                <Text style={styles.paragraph}>
                    Surat keterangan ini dibuat berdasarkan keperluan yang bersangkutan, yaitu untuk:{' '}
                    <Text style={{ fontFamily: 'Helvetica-Bold' }}>{surat.keperluan}</Text>.
                </Text>

                <Text style={styles.paragraph}>{isi.penutup}</Text>

                {/* Tanda Tangan */}
                <View style={styles.ttd}>
                    <View style={styles.ttdBox}>
                        <Text style={styles.ttdLine1}>{rtInfo.kota}, {today}</Text>
                        <Text>Ketua RT {rtInfo.rt} / RW {rtInfo.rw}</Text>

                        {/* === TANDA TANGAN SEMENTARA (ELEKTRONIK) ===
                            Stempel ini dipakai SAMPAI tanda tangan/cap asli tersedia.
                            Ganti dengan gambar TTD asli nanti bila sudah ada. */}
                        <View style={styles.ttdStamp}>
                            <Text style={styles.ttdStampTitle}>✓ DISETUJUI SECARA ELEKTRONIK</Text>
                            <Text style={styles.ttdStampSub}>
                                Ditandatangani oleh: {surat.pemroses?.nama || 'Ketua RT'}
                            </Text>
                            <Text style={styles.ttdStampSub}>
                                {surat.diproses || today}
                            </Text>
                            <Text style={styles.ttdStampNote}>
                                Tanda tangan sementara — sah untuk masa percobaan SIMSURA.
                            </Text>
                            {surat.nomor_surat && (
                                <Text style={styles.ttdStampNote}>Kode Verifikasi: {surat.nomor_surat}</Text>
                            )}
                        </View>

                        <Text style={styles.ttdNama}>( {surat.pemroses?.nama || '.................................'} )</Text>
                        <Text style={styles.ttdJabatan}>Ketua RT {rtInfo.rt} / RW {rtInfo.rw}</Text>
                    </View>
                </View>

                <Text style={styles.footer} fixed>
                    Surat ini dicetak secara elektronik melalui SIMSURA RT. Nomor: {surat.nomor_surat || '-'}
                </Text>
            </Page>
        </Document>
    );
}

function DataLine({ label, value }) {
    return (
        <View style={styles.dataRow}>
            <Text style={styles.dataLabel}>{label}</Text>
            <Text style={styles.dataSep}>:</Text>
            <Text style={styles.dataValue}>{value || '-'}</Text>
        </View>
    );
}

function formatLabel(key) {
    return key.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

// ==================== VARIAN ISI SURAT (per kode) ====================
function isiSurat(surat) {
    const kode = surat.jenis?.kode;
    const defaultPenutup = 'Demikian surat keterangan ini dibuat dengan sebenarnya untuk dapat dipergunakan sebagaimana mestinya.';

    const variants = {
        SKTM: {
            pembuka: 'Adalah benar yang bersangkutan adalah warga kami yang tergolong TIDAK MAMPU secara ekonomi. Surat ini dibuat untuk dipergunakan dalam pengurusan keringanan biaya.',
            penutup: defaultPenutup,
        },
        SKD: {
            pembuka: 'Adalah benar warga yang namanya tersebut di atas BERDOMISILI di wilayah kami sesuai dengan alamat yang tercantum.',
            penutup: defaultPenutup,
        },
        SKU: {
            pembuka: 'Adalah benar warga kami yang menjalankan usaha di wilayah RT kami.',
            penutup: defaultPenutup,
        },
        SKBM: {
            pembuka: 'Adalah benar warga kami yang sampai saat surat ini dibuat BELUM PERNAH MENIKAH.',
            penutup: defaultPenutup,
        },
        SKBB: {
            pembuka: 'Adalah benar warga kami yang selama ini BERKELAKUAN BAIK dan tidak pernah terlibat dalam perkara pidana di lingkungan RT kami.',
            penutup: defaultPenutup,
        },
        SKK: {
            pembuka: 'Adalah benar telah terjadi KELAHIRAN anak dari pasangan warga kami sebagaimana data tambahan berikut:',
            penutup: defaultPenutup,
        },
        SKM: {
            pembuka: 'Adalah benar telah terjadi KEMATIAN warga kami dengan data sebagai berikut:',
            penutup: defaultPenutup,
        },
        SKPD: {
            pembuka: 'Adalah benar warga yang tersebut di atas melaporkan kepindahan / kedatangan dengan rincian sebagai berikut:',
            penutup: defaultPenutup,
        },
        SIK: {
            pembuka: 'Yang bersangkutan mengajukan IZIN KERAMAIAN / HAJATAN dengan rincian sebagai berikut:',
            penutup: 'Demikian surat izin ini diberikan agar pelaksanaan acara berjalan tertib dan tidak mengganggu ketertiban umum.',
        },
        SPAW: { pembuka: 'Yang bersangkutan menyatakan sebagai AHLI WARIS yang sah dengan data berikut:', penutup: defaultPenutup },
        SPTS: { pembuka: 'Yang bersangkutan menyatakan bahwa tanah miliknya TIDAK DALAM SENGKETA dengan data sebagai berikut:', penutup: defaultPenutup },
        SPK:  { pembuka: 'Yang bersangkutan menyatakan KEPEMILIKAN atas barang/aset dengan rincian sebagai berikut:', penutup: defaultPenutup },
        SUR:  { pembuka: 'Dengan ini mengundang seluruh warga RT untuk menghadiri rapat dengan detail sebagai berikut:', penutup: 'Demikian undangan ini disampaikan. Atas kehadiran dan partisipasinya, kami ucapkan terima kasih.' },
        SPM:  { pembuka: 'Dengan ini disampaikan kepada seluruh warga hal-hal sebagai berikut:', penutup: 'Demikian pemberitahuan ini disampaikan untuk diperhatikan.' },
        SED:  { pembuka: 'Dengan ini disampaikan edaran resmi kepada seluruh warga:', penutup: 'Demikian edaran ini disampaikan untuk diketahui dan diindahkan.' },
    };

    // Default untuk semua jenis pengantar (SPKL, SPKK, SPAK, SPSK, SPNK, SPBS, SKP)
    if (!variants[kode]) {
        return {
            pembuka: 'Adalah benar warga kami yang alamatnya sesuai dengan data di atas. Yang bersangkutan bermaksud mengajukan surat pengantar untuk diteruskan ke instansi terkait.',
            penutup: defaultPenutup,
        };
    }

    return variants[kode];
}

// ==================== HALAMAN VIEWER ====================
export default function PdfViewer({ surat }) {
    const filename = `${surat.jenis?.kode || 'SURAT'}_${surat.pemohon?.nama?.replace(/\s+/g, '_') || 'warga'}.pdf`;

    return (
        <div className="min-h-screen bg-ink-900 flex flex-col">
            {/* Toolbar */}
            <div className="bg-ink-800 text-white px-6 py-4 flex items-center justify-between no-print">
                <div>
                    <h1 className="text-xl font-display font-bold">📄 {surat.jenis?.nama}</h1>
                    <p className="text-ink-300 text-sm">{surat.nomor_surat}</p>
                </div>
                <div className="flex gap-2">
                    <PDFDownloadLink
                        document={<SuratDocument surat={surat} />}
                        fileName={filename}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold shadow-pop border-b-4 border-emerald-700"
                    >
                        {({ loading }) => (loading ? 'Menyiapkan...' : '📥 Unduh PDF')}
                    </PDFDownloadLink>
                    <Link
                        href={route('warga.surat.show', surat.id)}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold border-2 border-white/20"
                    >
                        ← Kembali
                    </Link>
                </div>
            </div>

            {/* Viewer */}
            <div className="flex-1 p-4">
                <PDFViewer style={{ width: '100%', height: 'calc(100vh - 120px)', border: 'none', borderRadius: 12 }}>
                    <SuratDocument surat={surat} />
                </PDFViewer>
            </div>
        </div>
    );
}
