# SIM-RAMPA (Versi Full HTML / Static)

**Sistem Informasi Manajemen Relawan dan Mitra Penyaluran Air Bersih**

Versi ini **tanpa backend dan tanpa database server**. Semua data disimpan di
**localStorage browser**, sehingga aplikasi bisa langsung di-deploy ke Vercel
sebagai situs statis dan langsung bisa diakses siapa pun — login & CRUD jalan penuh.

## Cocok untuk

- Demo / presentasi tugas
- Wireframe interaktif yang bisa diklik dan dicoba
- Deploy cepat tanpa ribet server/database

## Yang perlu kamu tahu (penting)

- Data tersimpan **di browser masing-masing pengunjung**, bukan di server pusat.
- Kalau dibuka di perangkat/browser lain, datanya mulai dari **data contoh** lagi.
- Untuk multi-user dengan database terpusat, gunakan versi backend (Railway/Render).

## Akun login default

- Email: `admin@simrampa.id`
- Password: `admin123`

## Halaman (identik wireframe)

1. Login Admin
2. Dashboard (4 kartu statistik + kegiatan terbaru)
3. Kelola Data Relawan (CRUD + cari + pagination)
4. Kelola Data Mitra (CRUD + cari)
5. Data Kegiatan Penyaluran (CRUD + cari)
6. Form Tambah Kegiatan
7. Laporan Penyaluran (filter tanggal + total + Export Excel/CSV)
8. Profil Pengguna

---

## Jalankan di lokal

```bash
npm install
npm run dev          # buka http://localhost:5173
```

## Build untuk produksi

```bash
npm run build        # hasil ada di folder dist/
npm run preview      # tes hasil build
```

---

## Deploy ke Vercel (paling mudah)

### Cara A — lewat dashboard Vercel
1. Push folder ini ke GitHub.
2. Buka https://vercel.com -> **Add New** -> **Project** -> pilih repo.
3. Vercel otomatis mendeteksi Vite. Setting default sudah benar:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Klik **Deploy**. Selesai — situs langsung online & bisa diakses orang lain.

### Cara B — lewat Vercel CLI
```bash
npm i -g vercel
vercel
```

> File `vercel.json` sudah disertakan supaya refresh halaman tidak 404
> (penting untuk React Router).

---

## Reset data ke kondisi awal

Kalau ingin mengembalikan data contoh (misal setelah banyak diubah saat demo),
buka Console browser (F12) lalu jalankan:

```js
localStorage.removeItem("sim_rampa_db_v1");
```

Lalu refresh halaman. Data akan kembali ke data contoh wireframe.
