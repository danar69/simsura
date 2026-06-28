<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('jenis_surat', function (Blueprint $table) {
            $table->id();
            $table->string('kode', 20)->unique();
            $table->string('nama');
            $table->string('kategori');         // keterangan, pengantar, izin_pernyataan, internal
            $table->string('icon')->nullable(); // nama emoji / icon
            $table->text('deskripsi')->nullable();
            $table->json('field_tambahan')->nullable(); // field dinamis form
            $table->boolean('hanya_rt')->default(false); // true = hanya bisa dibuat admin/RT
            $table->boolean('aktif')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('jenis_surat');
    }
};
