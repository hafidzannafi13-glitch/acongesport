# Lughati — Belajar Bahasa Arab

Website pembelajaran bahasa Arab untuk pemula. Dibangun dengan HTML, CSS, dan JavaScript murni sehingga ringan, tanpa framework, tanpa database, dan mudah di-deploy ke GitHub Pages atau Vercel.

## Fitur
- **Materi:** 8 topik dasar dengan kosakata Arab, transliterasi, arti, dan catatan.
- **Latihan:** kuis pilihan ganda acak dengan skor dan umpan balik.
- **Game:** permainan mencocokkan kata Arab dengan artinya.
- **Progres:** pencapaian tersimpan di `localStorage` pada perangkat pengguna.
- **PWA/offline:** service worker menyimpan file aplikasi setelah kunjungan pertama. Website dapat dibuka kembali tanpa internet setelah berhasil dimuat dan di-cache.
- **Responsif:** tampilan desktop, tablet, dan ponsel.

## Menjalankan di komputer
Service worker dan fitur instalasi PWA membutuhkan `localhost` atau HTTPS. Cara termudah:

```bash
python -m http.server 8000
```

Kemudian buka `http://localhost:8000`.

Alternatif dengan Node.js:

```bash
npx serve .
```

## Deploy ke Vercel
1. Ekstrak ZIP ini.
2. Buat repository baru di GitHub, lalu unggah seluruh isi folder (pastikan `index.html` berada di root repository).
3. Masuk ke [Vercel](https://vercel.com), pilih **Add New → Project**, lalu impor repository GitHub tersebut.
4. Framework Preset: **Other**. Build Command dan Output Directory dapat dikosongkan; Root Directory gunakan `./`.
5. Klik **Deploy**. Tidak perlu environment variables atau database.

## Mode offline
- Buka website yang sudah di-deploy ketika perangkat masih online.
- Tunggu sampai halaman selesai dimuat agar service worker sempat menyimpan aset.
- Setelah itu, website dapat dibuka kembali tanpa koneksi internet dari browser yang sama.
- Untuk pengalaman seperti aplikasi, pilih **Install app / Add to Home Screen** jika browser mendukung.
- Perubahan versi website akan tersinkron saat online. Jika melakukan pembaruan file, ubah nilai `CACHE_NAME` di `sw.js` (misalnya `lughati-v2`) agar cache lama diganti.

## Catatan pengembangan
- Progres belajar disimpan secara lokal pada browser/perangkat masing-masing, bukan di server.
- Konten kosakata dapat diedit pada array `lessons` di `app.js`.
- Soal kuis dapat ditambah pada array `questions` di `app.js`.
- Pasangan permainan dapat diedit pada array `gamePairs` di `app.js`.
- Tidak ada font, gambar, library, atau API eksternal yang dibutuhkan saat aplikasi berjalan.
