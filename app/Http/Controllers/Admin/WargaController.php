<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Services\WhatsAppService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;
use Inertia\Inertia;
use Inertia\Response;

class WargaController extends Controller
{
    public function index(Request $request): Response
    {
        $status = $request->query('status'); // filter: menunggu / aktif / ditolak

        $query = User::where('role', 'warga')->orderBy('nama');

        if (in_array($status, ['menunggu', 'aktif', 'ditolak'])) {
            $query->where('status_akun', $status);
        }

        if ($q = $request->query('q')) {
            $query->where(fn ($qq) => $qq
                ->where('nama', 'like', "%{$q}%")
                ->orWhere('nik', 'like', "%{$q}%"));
        }

        $warga = $query->paginate(15)->withQueryString()->through(fn ($u) => [
            'id'            => $u->id,
            'nik'           => $u->nik,
            'nama'          => $u->nama,
            'tanggal_lahir' => $u->tanggal_lahir?->translatedFormat('d F Y'),
            'jenis_kelamin' => $u->jenis_kelamin === 'L' ? 'Laki-laki' : 'Perempuan',
            'no_hp'         => $u->no_hp,
            'alamat'        => $u->alamat,
            'rt'            => $u->rt,
            'rw'            => $u->rw,
            'status_akun'   => $u->status_akun,
        ]);

        // Hitung jumlah yang menunggu untuk badge notifikasi
        $jumlahMenunggu = User::where('role', 'warga')->where('status_akun', 'menunggu')->count();

        return Inertia::render('Admin/Warga/Index', [
            'warga'          => $warga,
            'q'              => $request->query('q', ''),
            'statusAktif'    => $status ?? 'semua',
            'jumlahMenunggu' => $jumlahMenunggu,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/Warga/Create');
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $this->validateData($request);

        // RT mendaftarkan warga langsung => akun langsung aktif.
        $data['role']        = 'warga';
        $data['status_akun'] = 'aktif';

        User::create($data);

        return redirect()->route('admin.warga.index')
            ->with('success', 'Data warga berhasil ditambahkan dan akun langsung aktif.');
    }

    public function edit(User $warga): Response
    {
        abort_if($warga->role !== 'warga', 404);

        return Inertia::render('Admin/Warga/Edit', [
            'warga' => $warga,
        ]);
    }

    public function update(Request $request, User $warga): RedirectResponse
    {
        abort_if($warga->role !== 'warga', 404);

        $data = $this->validateData($request, $warga->id);
        $warga->update($data);

        return redirect()->route('admin.warga.index')
            ->with('success', 'Data warga berhasil diperbarui.');
    }

    public function destroy(User $warga): RedirectResponse
    {
        abort_if($warga->role !== 'warga', 404);
        $warga->delete();

        return redirect()->route('admin.warga.index')
            ->with('success', 'Data warga berhasil dihapus.');
    }

    /* ==========================================================
     * Persetujuan pendaftaran akun (ACC / Tolak)
     * ========================================================== */

    /**
     * Setujui akun warga yang mendaftar mandiri.
     */
    public function setujui(Request $request, User $warga, WhatsAppService $wa): RedirectResponse
    {
        abort_if($warga->role !== 'warga', 404);

        $warga->update([
            'status_akun'  => 'aktif',
            'catatan_akun' => null,
        ]);

        // Notifikasi WhatsApp ke warga
        if ($warga->no_hp) {
            $wa->kirim($warga->no_hp, $wa->pesanAkunDisetujui($warga->nama));
        }

        return redirect()->route('admin.warga.index', ['status' => 'menunggu'])
            ->with('success', "Akun {$warga->nama} disetujui. Notifikasi WhatsApp telah dikirim.");
    }

    /**
     * Tolak pendaftaran akun warga.
     */
    public function tolak(Request $request, User $warga, WhatsAppService $wa): RedirectResponse
    {
        abort_if($warga->role !== 'warga', 404);

        $data = $request->validate([
            'catatan' => ['nullable', 'string', 'max:500'],
        ]);

        $warga->update([
            'status_akun'  => 'ditolak',
            'catatan_akun' => $data['catatan'] ?? null,
        ]);

        if ($warga->no_hp) {
            $wa->kirim($warga->no_hp, $wa->pesanAkunDitolak($warga->nama, $data['catatan'] ?? null));
        }

        return redirect()->route('admin.warga.index', ['status' => 'menunggu'])
            ->with('success', "Pendaftaran {$warga->nama} ditolak. Notifikasi WhatsApp telah dikirim.");
    }

    protected function validateData(Request $request, ?int $ignoreId = null): array
    {
        $rules = [
            'nik'               => ['required', 'string', 'digits:16', Rule::unique('users', 'nik')->ignore($ignoreId)],
            'nama'              => ['required', 'string', 'max:150'],
            'tanggal_lahir'     => ['required', 'date'],
            'tempat_lahir'      => ['nullable', 'string', 'max:100'],
            'jenis_kelamin'     => ['required', 'in:L,P'],
            'agama'             => ['nullable', 'string', 'max:50'],
            'status_perkawinan' => ['nullable', 'string', 'max:50'],
            'pekerjaan'         => ['nullable', 'string', 'max:100'],
            'kewarganegaraan'   => ['nullable', 'string', 'max:50'],
            'alamat'            => ['nullable', 'string', 'max:500'],
            'rt'                => ['nullable', 'string', 'max:5'],
            'rw'                => ['nullable', 'string', 'max:5'],
            'kelurahan'         => ['nullable', 'string', 'max:100'],
            'kecamatan'         => ['nullable', 'string', 'max:100'],
            'kota'              => ['nullable', 'string', 'max:100'],
            'provinsi'          => ['nullable', 'string', 'max:100'],
            'no_hp'             => ['nullable', 'string', 'max:20'],
        ];

        // Password wajib saat membuat baru; opsional saat edit (kosong = tidak diubah).
        $rules['password'] = $ignoreId === null
            ? ['required', Password::min(8)->mixedCase()->numbers()->symbols()]
            : ['nullable', Password::min(8)->mixedCase()->numbers()->symbols()];

        $validated = $request->validate($rules, [
            'nik.digits'       => 'NIK harus 16 digit angka.',
            'nik.unique'       => 'NIK sudah terdaftar.',
            'password.min'     => 'Password minimal 8 karakter.',
            'password.mixed'   => 'Password harus ada huruf BESAR dan kecil.',
            'password.numbers' => 'Password harus mengandung angka.',
            'password.symbols' => 'Password harus mengandung simbol (! @ # $ %).',
        ]);

        // Jangan timpa password dengan nilai kosong saat edit.
        if (array_key_exists('password', $validated) && blank($validated['password'])) {
            unset($validated['password']);
        }

        return $validated;
    }
}
