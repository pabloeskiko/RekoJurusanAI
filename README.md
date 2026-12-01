# RekoJurusan: panduan hosting

Proyek ini berisi aplikasi RekoJurusan (`src/App.jsx`) yang siap dipasang di Vercel.
Model rekomendasi berjalan di browser pengunjung. Server hanya dipakai untuk fitur AI
(uraian profil dan konselor), lewat satu rute `api/llm.js` yang menyimpan API key.
Rute ini bisa memakai DeepSeek (bawaan) atau Anthropic. Penyedianya dipilih lewat
environment variable `LLM_PROVIDER`, tanpa mengubah kode.

```
rekojurusan-web/
├── api/llm.js        rute server untuk fitur AI (API key disimpan di sini, bukan di browser)
├── src/App.jsx       aplikasi RekoJurusan
├── src/main.jsx      titik masuk React
├── index.html
├── vite.config.js
├── package.json
└── .env.example      contoh isi API key untuk dicoba di komputer sendiri
```

## Yang perlu disiapkan

1. Akun GitHub (gratis).
2. Akun Vercel (gratis, daftar di vercel.com memakai akun GitHub). Paket Hobby
   cukup untuk proyek nonkomersial seperti skripsi.
3. API key dari salah satu penyedia:
   - **DeepSeek** (bawaan): daftar di platform.deepseek.com, isi saldo, lalu buat API key.
     DeepSeek memakai sistem saldo prabayar, jadi isi secukupnya saja. Kalau saldo habis,
     fitur AI berhenti dan bagian lain web tetap jalan.
   - **Anthropic**: buat API key di console.anthropic.com, isi saldo, dan pasang batas
     pengeluaran (spend limit) sebelum link web dibagikan.
4. Node.js versi 18 atau lebih baru, hanya kalau mau mencoba di komputer sendiri.

## Langkah 1: coba di komputer sendiri (opsional)

```bash
npm install
cp .env.example .env.local      # lalu buka .env.local dan isi DEEPSEEK_API_KEY
npm run dev
```

Buka http://localhost:5173. Tanpa `.env.local`, aplikasi tetap jalan, hanya bagian
AI yang menampilkan pesan gagal dimuat.

## Langkah 2: unggah ke GitHub

Cara paling mudah tanpa perintah git:

1. Di github.com, klik **New repository**, beri nama `rekojurusan`, pilih **Private**,
   lalu **Create repository**. Vercel tetap bisa membaca repository private.
2. Klik **uploading an existing file**, lalu seret seluruh isi folder ini ke halaman itu.
   Jangan ikutkan folder `node_modules`, `dist`, dan berkas `.env.local`. Unggahan lewat
   browser tidak membaca `.gitignore`, jadi `.env.local` yang ikut terseret akan ikut
   terunggah beserta API key-mu.
3. Klik **Commit changes**.

Kalau sudah terbiasa dengan git:

```bash
git init && git add . && git commit -m "RekoJurusan"
git branch -M main
git remote add origin https://github.com/NAMA_AKUN/rekojurusan.git
git push -u origin main
```

## Langkah 3: pasang di Vercel

1. Masuk ke vercel.com, klik **Add New → Project**, lalu pilih repository `rekojurusan`.
2. Vercel akan mengenali proyek ini sebagai **Vite**. Biarkan pengaturan build apa adanya.
3. Buka bagian **Environment Variables**, lalu tambahkan sesuai penyedia yang dipakai.

   | Name | Value | Keterangan |
   |---|---|---|
   | `LLM_PROVIDER` | `deepseek` atau `anthropic` | boleh dilewati, bawaannya `deepseek` |
   | `DEEPSEEK_API_KEY` | API key DeepSeek | wajib bila memakai DeepSeek |
   | `ANTHROPIC_API_KEY` | API key Anthropic | wajib bila memakai Anthropic |
   | `LLM_MODEL` | nama model | opsional, lihat daftar di bawah |

   Model bawaan DeepSeek adalah `deepseek-flash`, alternatifnya `deepseek-v4-pro`.
   Model bawaan Anthropic adalah `claude-haiku-4-5-20251001`, alternatifnya `claude-sonnet-5-5`.
4. Klik **Deploy**. Setelah sekitar satu menit, web bisa dibuka di alamat seperti
   `https://rekojurusan.vercel.app`.

Setiap kali kamu mengubah berkas di GitHub, Vercel memasang ulang web secara otomatis.
Kalau API key diubah atau ditambahkan setelah deploy, buka tab **Deployments**
lalu pilih **Redeploy** supaya nilainya terpakai.

### Alternatif: lewat Vercel CLI, tanpa GitHub

```bash
npm install -g vercel
vercel                                   # jawab pertanyaan, terima pengaturan bawaan
vercel env add DEEPSEEK_API_KEY          # tempel API key, pilih Production
vercel --prod
```

## Menjaga API key tetap rahasia

API key hanya ada di dua tempat: Environment Variables di Vercel dan `.env.local` di
komputermu. Kode yang dikirim ke browser (`src/`) tidak memuat API key maupun alamat
API penyedia; browser hanya memanggil `/api/llm` milik web ini sendiri.

Alamat `/api/llm` tetap bisa dilihat siapa pun lewat tab Network di browser, jadi rute
itu diberi empat penjagaan di `api/llm.js`:

1. **Cek asal permintaan.** Hanya halaman dari domain web ini yang boleh memanggil.
   Permintaan dari situs lain atau dari skrip seperti `curl` ditolak dengan pesan
   "Akses ditolak.". Kalau nanti memakai domain sendiri selain `*.vercel.app`, tambahkan
   environment variable `ALLOWED_ORIGINS`, misalnya `https://rekojurusan.my.id`.
2. **Instruksi sistem di server.** Rute ini hanya melayani topik pemilihan jurusan,
   sehingga tidak bisa dipakai orang lain sebagai chatbot gratis untuk keperluan lain.
3. **Batas ukuran.** Panjang pesan, panjang jawaban, dan riwayat chat dibatasi.
4. **Batas laju.** Paling banyak 40 permintaan per alamat IP per 10 menit.

Pemanggil yang sengaja memalsukan header masih bisa lolos dari penjagaan pertama.
Karena itu rem terakhirnya tetap saldo: isi saldo DeepSeek secukupnya saja, sehingga
kerugian terburuk tidak pernah melebihi saldo itu.

Kebiasaan yang perlu dijaga:

- Saat menambahkan `DEEPSEEK_API_KEY` di Vercel, aktifkan opsi **Sensitive** bila
  tersedia, supaya nilainya tidak bisa dilihat lagi dari dasbor.
- Jangan menempelkan API key di chat, tangkapan layar, laporan skripsi, atau slide.
- Kalau API key pernah terlihat orang lain atau sempat terunggah ke GitHub, hapus key itu
  di platform.deepseek.com, buat key baru, ganti nilainya di Vercel, lalu Redeploy.
  Menghapus berkasnya dari GitHub saja tidak cukup karena riwayat commit masih menyimpannya.

## Hal yang perlu dijaga

- **Ganti penyedia kapan saja.** Ubah `LLM_PROVIDER` di Vercel, pastikan API key penyedia
  itu sudah diisi, lalu Redeploy. Kode di `src/` tidak perlu diubah.
- **Jangan menaruh API key di `src/`.** Semua kode di `src/` dikirim ke browser
  pengunjung dan bisa dibaca siapa pun.
- **Biaya AI.** Setiap hasil memicu lima panggilan AI (pembuka, tiga dimensi, penutup),
  ditambah satu panggilan per pesan di chat konselor. Untuk DeepSeek, `api/llm.js`
  mematikan thinking mode (yang aktif secara bawaan) supaya jawaban lebih cepat dan
  lebih murah. Rute ini juga membatasi panjang jawaban dan jumlah permintaan per alamat
  IP, tapi pengaman utamanya tetap saldo atau batas pengeluaran di dasbor penyedia.
- **Data pengguna.** Web ini tidak menyimpan data di server. Saat fitur AI dipakai,
  nama, nilai, dan skor RIASEC pengguna dikirim ke penyedia LLM yang dipilih untuk
  membuat penjelasan. Menurut kebijakan privasinya, DeepSeek menyimpan data di server
  yang berada di Tiongkok. Kalau web ini dipakai untuk mengumpulkan data penelitian,
  sebutkan penyedia yang dipakai di lembar persetujuan responden.
- **Tanpa fitur AI.** Kalau tidak mau memakai API sama sekali, jalankan `npm run build`
  dan unggah isi folder `dist` ke hosting statis mana pun, misalnya GitHub Pages atau
  Netlify Drop. Rekomendasi, grafik, dan daftar prodi tetap berfungsi, sedangkan bagian
  AI menampilkan pesan gagal dimuat.
