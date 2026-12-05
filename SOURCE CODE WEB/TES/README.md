<div align="center">

# ADD TOKEN

**Panduan deploy ke Vercel**

![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)
![GitHub](https://img.shields.io/badge/Storage-GitHub-6e40c9?style=for-the-badge&logo=github&logoColor=white)
![Node](https://img.shields.io/badge/Runtime-Node.js-3c873a?style=for-the-badge&logo=nodedotjs&logoColor=white)

</div>

---

## Struktur File

```text
.
├── index.html
├── api/
│   └── github.js
├── vercel.json
└── README.md
```

---

## Langkah Deploy

### 1. Siapkan dua repo

| Repo | Isi | Visibilitas |
|------|-----|-------------|
| **Repo web** | `index.html`, `api/github.js`, `vercel.json`, `README.md` | **Private** |
| **Repo penyimpan** | `tokens.json` (dibuat otomatis) | Bebas (public atau private) |

> [!IMPORTANT]
> Pakai **dua repo terpisah**. Kalau `tokens.json` ditaruh di repo web, setiap token baru memicu deploy ulang di Vercel.

### 2. Buat GitHub Personal Access Token (PAT)

1. Buka GitHub, lalu **Settings → Developer settings → Personal access tokens → Fine-grained tokens**.
2. Klik **Generate new token**.
3. Pada **Repository access**, pilih **Only select repositories**, lalu pilih repo penyimpan.
4. Pada **Repository permissions**, set **Contents** ke **Read and write**.
5. Klik **Generate token** dan salin tokennya. Token hanya tampil sekali.

### 3. Isi konfigurasi di `api/github.js`

Edit blok `CONFIG` di bagian atas file:

```js
const CONFIG = {
  owner:  '',                    // kosong = username otomatis dari PAT
  repo:   'nama-repo-penyimpan', // repo tempat tokens.json disimpan
  branch: 'main',                // branch tujuan
  path:   'tokens.json',         // nama file tujuan
  pat:    'github_pat_xxxxxxxx'  // PAT dari langkah 2
};
```

> [!CAUTION]
> PAT ada di file ini, jadi **repo web wajib private**. Kalau di-upload ke repo public, GitHub otomatis mencabut PAT-nya.

> [!NOTE]
> Kalau repo penyimpan milik organisasi atau akun lain, isi `owner` secara manual.

### 4. Upload repo web ke GitHub

```bash
git init
git add .
git commit -m "ADD TOKEN"
git branch -M main
git remote add origin https://github.com/USERNAME/NAMA-REPO-WEB.git
git push -u origin main
```

### 5. Deploy ke Vercel

**Lewat dashboard**

1. Login ke [vercel.com](https://vercel.com) dengan akun GitHub.
2. Klik **Add New → Project**, lalu import repo web.
3. **Framework Preset** pilih **Other**. Biarkan pengaturan lain default.
4. Klik **Deploy**.

**Lewat CLI**

```bash
npm i -g vercel
vercel login
vercel          # deploy preview
vercel --prod   # deploy produksi
```

> [!TIP]
> Tidak perlu mengisi Environment Variable di Vercel. Semua konfigurasi sudah ada di `api/github.js`.

### 6. Selesai

Buka link dari Vercel, tempel token, lalu klik tombol upload. Kalau berhasil, repo penyimpan punya commit baru bernama `Tambah token`.

---

## Format `tokens.json`

Dibuat otomatis saat token pertama diupload. Contoh isinya:

```json
{
  "tokens": [
    "16483683636",
    "8463883738"
  ]
}
```

---

## Troubleshooting

| Pesan error | Solusi |
|-------------|--------|
| `CONFIG di api/github.js belum diisi.` | Isi `repo` dan `pat`, lalu push dan deploy ulang |
| `GitHub token salah atau kedaluwarsa.` | Buat PAT baru, ganti di `CONFIG` |
| `GitHub token tidak punya izin Contents: Read and write.` | Edit PAT, set **Contents** ke **Read and write** |
| `Repo atau branch tidak ketemu.` | Cek `repo` dan `branch`, pastikan PAT punya akses ke repo itu |
| `Isi file di repo bukan JSON yang valid.` | Perbaiki isi `tokens.json` sesuai format di atas |
| `Bentrok versi file. Coba lagi.` | Tekan tombol sekali lagi |
| `Gagal mendeteksi username GitHub` | Isi `owner` secara manual |

---

## Update Setelah Deploy

Setiap perubahan di repo web yang di-push ke branch `main` otomatis di-deploy ulang oleh Vercel.

<div align="center">

![Pemakaian](https://img.shields.io/badge/Pemakaian-Pribadi-7c3aed?style=flat-square)

</div>
