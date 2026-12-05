# In Decode dan Encode

Tool web satu file untuk **decode, encode, dan membongkar Base64 berlapis** langsung di browser. Tanpa library, tanpa server, tanpa koneksi internet.

## Fitur

- **Decode dan Encode** dengan dukungan penuh UTF-8 (emoji dan huruf non-Latin aman).
- **Bongkar berlapis**: decode berulang otomatis sampai tidak ada Base64 lagi. Maksimal lapis bisa diatur (1 sampai 50).
- **Cari di dalam kode**: string Base64 yang terselip di tengah kode, misalnya `atob("...")`, ikut dibongkar dan diganti dengan isinya.
- **Format fleksibel**: mendukung Base64 URL-safe (`-` dan `_`), padding yang hilang, spasi atau baris baru, dan prefix `data:...;base64,`.
- **Deteksi data biner**: kalau hasil decode bukan teks, proses berhenti dan ukurannya ditampilkan.
- **Console animasi**: sebelum hasil muncul, panel terminal menampilkan log proses (jumlah lapis dan ukuran tiap lapis).
- **Hasil tidak langsung muncul**: hasil baru tampil setelah tombol Decode atau Encode ditekan.
- **Detail per lapis**: setiap lapisan decode bisa dibuka satu per satu.
- **Mode terang dan gelap**: ikon matahari atau bulan di pojok kanan atas. Defaultnya mengikuti pengaturan perangkat.
- **Responsif**: nyaman dipakai di HP maupun desktop.

## Cara pakai

1. Buka `base64-deobf.html` di browser (klik dua kali, tidak perlu server).
2. Pilih tab **Decode** atau **Encode**.
3. Tempel atau ketik teks di kotak input. Bisa juga lewat ikon tempel atau ikon buka file.
4. Tekan tombol **Decode** atau **Encode** (atau `Ctrl` / `Cmd` + `Enter`).
5. Setelah animasi console selesai, hasil muncul. Tekan **Salin** untuk menyalin, atau **Pakai lagi** untuk memindahkan hasil ke input.

### Opsi decode

| Opsi | Fungsi |
|------|--------|
| Berlapis | Decode berulang sampai tidak ada Base64 lagi. Kalau dimatikan, hanya satu lapis. |
| Maks | Batas jumlah lapis (1 sampai 50, default 10). |
| Cari di dalam kode | Mencari string Base64 (minimal 16 karakter) di dalam teks atau kode, lalu mengganti dengan hasil decode-nya. |

### Tombol ikon

| Ikon | Fungsi |
|------|--------|
| Papan klip | Tempel dari clipboard |
| Dokumen | Buka file teks (maks 5 MB) |
| Tempat sampah | Bersihkan input dan hasil |
| Matahari / bulan | Ganti tema |

## Cara kerja singkat

- Decode: input dinormalisasi (hapus prefix dan spasi, ubah URL-safe, tambah padding), lalu `atob` menghasilkan byte yang dibaca sebagai UTF-8. Kalau bukan UTF-8 valid dan bukan biner, dibaca sebagai Latin-1.
- Encode: teks diubah ke byte UTF-8 dengan `TextEncoder`, lalu `btoa`.
- Mode berlapis mengulang decode pada hasil sebelumnya sampai input tidak lagi terbaca sebagai Base64 atau batas lapis tercapai.

## Privasi

Semua proses berjalan lokal di browser. Tidak ada data yang dikirim ke server, dan tidak ada yang disimpan.

## Catatan

- Tombol tempel memakai Clipboard API, jadi browser bisa meminta izin dan biasanya hanya jalan di HTTPS atau `localhost`. Kalau ditolak, tempel manual ke kotak input.
- Input yang sangat besar bisa membuat browser terasa lambat. Batas ukuran file yang dibuka adalah 5 MB.
- Kalau pengaturan "kurangi gerakan" aktif di perangkat, animasi console dilewati dan hasil langsung tampil.
- Mendecode bukan berarti kode yang dibongkar aman untuk dijalankan. Baca hasilnya dulu sebelum dipakai.

## Struktur

```
base64-deobf.html   # seluruh aplikasi (HTML, CSS, JS dalam satu file)
README.md           # dokumentasi ini
```
