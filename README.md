# Rekod Peribadi — semua rekod dalam Google Drive

App web satu fail (`index.html`) untuk simpan **semua rekod peribadi**: resit cukai, ubat, MC, servis kereta, roadtax, insurans, bil, waranti, lesen dan pasport. Semua rekod dan gambar disimpan dalam Google Drive anda sendiri. Tiada server dan tiada kad kredit.

## Apa yang app ini buat

| Tab | Fungsi |
|---|---|
| **+ Tambah** | Pilih kumpulan dan jenis rekod, kemudian snap gambar/PDF (boleh lebih dari satu). Medan berubah ikut jenis: nama ubat, tarikh MC, no. plat dan odometer, tarikh tamat |
| **Senarai** | Semua rekod tahun dipilih. Boleh tapis ikut kumpulan, cari (cth. `panadol`, `WXY1234`) dan eksport CSV |
| **Peringatan** | Tarikh tamat roadtax, insurans, lesen, pasport, waranti dan gim (merah = dah tamat, oren = ≤30 hari). Sejarah servis setiap kereta. Jumlah hari MC dan belanja kesihatan setahun |
| **Cukai** | Ringkasan pelepasan cukai dikira sendiri daripada rekod yang ditanda "Tuntut pelepasan cukai" |

### Kumpulan dan jenis rekod

- 💊 **Kesihatan**: Ubat / farmasi, Klinik / hospital, MC, Rawatan gigi, Ujian / saringan, Vaksin
- 🚗 **Kereta**: Servis / repair, Roadtax, Insurans kereta, Tayar / bateri, Catat odometer, Ansuran kereta / motor, Saman, Lain-lain
- 🏠 **Rumah & bil**: Bil utiliti, Internet / telefon, Ansuran rumah, Penyata faedah pinjaman rumah, Sewa rumah, Repair rumah
- 🎓 **Pendidikan**: Yuran pengajian, Yuran taska / tadika anak, Buku, Kursus
- 🛡️ **Insurans & kewangan**: Insurans hayat, Insurans perubatan, Zakat, Derma, SSPN / PRS
- 👨‍👩‍👧 **Keluarga**: Nafkah / sara hidup, Duit bulanan ibu bapa, Alimoni bekas isteri
- 🛒 **Pembelian & waranti**: Gajet, Peralatan sukan, Keahlian gim, Barang rumah
- 🪪 **Dokumen & lesen**: Lesen memandu, Pasport, Dokumen lain
- 🛒 **Harian**: Barang dapur, Makan & minum, Shopping, Minyak / tol / parking, Hiburan
- ✈️ **Percutian**: Hotel / penginapan, Tiket perjalanan, Aktiviti / makan
- 📁 **Lain-lain**

Sesetengah jenis akan mencadangkan kategori cukai secara automatik (cth. Rawatan gigi → *Rawatan gigi*, Yuran pengajian → *Yuran pendidikan sendiri*). Anda boleh tukar atau pilih "Tidak dituntut".

Untuk tambah atau ubah jenis, sunting array `GROUPS` dalam `index.html`.

### Susunan dalam Google Drive

```
Rekod Peribadi/
├── rekod.json                 ← semua rekod (jangan ubah nama / alih)
├── 2026/
│   ├── Kesihatan/   2026-11-20_MC_Klinik_Kesihatan_Bangi.jpg
│   ├── Kereta/      2026-11-26_Roadtax_WXY1234_RM90.00.jpg
│   └── ...
└── 2027/ ...
```

---

## Setup (sekali sahaja, ±10 minit)

### 1. Cipta OAuth Client ID di Google Cloud

1. https://console.cloud.google.com → **New Project** → `Rekod Peribadi`
2. **APIs & Services → Library** → **Google Drive API** → **Enable**
3. **Google Auth Platform → Get started**: nama app, emel anda, Audience **External** → Create
4. **Audience → Test users → Add users** → Gmail anda
5. **Data Access → Add or remove scopes** → `.../auth/drive.file` → Save
6. **Clients → Create client → Web application**
   - **Authorized JavaScript origins**: `https://<username-github>.github.io` (dan `http://localhost:5500` untuk uji)
   - Salin **Client ID**

> Skop `drive.file` bermaksud app hanya boleh akses fail yang ia cipta sendiri. Ia tak boleh baca fail lain dalam Drive anda.

### 2. Isi Client ID dan host

1. Dalam `index.html`, cari `CONFIG` dan isi `clientId: "....apps.googleusercontent.com"`
2. GitHub: cipta repo `rekod-peribadi` → upload `index.html` → **Settings → Pages → main / root**
3. Buka `https://<username>.github.io/rekod-peribadi/` di telefon → **Add to Home Screen**

Kali pertama login, Google akan tunjuk amaran *"Google hasn't verified this app"*. Ini normal untuk app peribadi. Tekan **Continue** dan tandakan akses Drive.

---

## Navigasi (bawah skrin)

🏠 **Utama** · ➕ **Tambah** · 💳 **Bayaran** · 📄 **Senarai** · 🔔 **Peringatan** · ☰ **Lagi**

### 🏠 Utama (dashboard)
- 4 kad: **Pendapatan**, **Jumlah perbelanjaan**, **Baki**, **Bil belum bayar**
- **Pendapatan**: rekod gaji, bonus, pendapatan sampingan dan elaun (boleh lampir slip). Pilih *untuk perbelanjaan bulan* (gaji 25 Nov → perbelanjaan Dis). **↻ Salin gaji bulan lepas** untuk gaji yang sama setiap bulan. Jika gaji belum direkod, bajet pembayar digunakan sebagai anggaran (*)
- **Bajet ikut kategori**: ⚙️ Urus bajet → pilih kumpulan (cth. 🛒 Harian) atau jenis (cth. Makan & minum) dan had bulanan. Bar hijau/oren/merah tunjuk baki
- Donut pecahan perbelanjaan, trend 6 bulan dengan garis pendapatan (tekan bar untuk tukar bulan)

### ☰ Lagi
- **🧾 Cukai**: ringkasan pelepasan cukai
- **🏦 Pinjaman**: baki hutang (kemas kini ikut penyata), % dah dibayar, anggaran tempoh berbaki (lebih tepat jika kadar faedah diisi). Pautkan kepada ansuran dalam tab Bayaran
- **🎯 Simpanan & sasaran**: sasaran (cth. dana kecemasan) dengan bar kemajuan. Pautkan kepada simpanan bulanan (cth. Tabung Haji) supaya setiap bayaran ✅ ditambah automatik, atau **+ Tambah simpanan** secara manual
- **📊 Laporan tahunan**: pendapatan, perbelanjaan, baki setiap bulan dan ikut kategori. **Simpan PDF** atau **Kongsi**
- **📁 Penyata bank**: tambah akaun bank, kemudian upload penyata setiap bulan (✅ = dah ada). Disimpan di `Rekod Peribadi/tahun/bulan/Penyata bank`

Dashboard dan laporan hanya mengira bulan yang ada data sebenar (bulan sebelum anda mula guna app tidak dikira).

## Kongsi resit terus dari MAE (atau app lain)

Fail yang diperlukan dalam repo GitHub (semua dalam folder yang sama):
`index.html`, `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`

**Pasang app di telefon Android (sekali sahaja):**
1. Jika ada shortcut lama di skrin utama, buang dulu
2. Buka `https://sitiarty.github.io/rekod-peribadi/` dalam **Chrome** → **⋮** → **Install app** (atau **Add to Home screen → Install**)
3. Buka app dari ikon baru dan log masuk

**Cara guna:** di MAE, selepas bayar → **Share** resit → pilih **Rekod Peribadi**. App akan tanya resit itu untuk **bayaran yang mana** (atau *Rekod lain*). Borang dibuka dengan resit dah dilampirkan. Tekan **Simpan**, dan bayaran itu ditanda ✅.

> Fungsi Share ini berfungsi di Android (Chrome). Ia tidak disokong di iPhone.

## Bayaran bulanan (tab Bayaran)

- **📋 Tampal senarai**: tampal senarai bayaran anda (contohnya dari Notes/WhatsApp). Satu item sebaris, contoh `Rumah 1600 ✅`. Baris nama pembayar seperti `Abg 8000` memulakan bahagian baru, dan nombornya jadi bajet. Item bertanda ✅ akan terus ditanda dah bayar
- Setiap bulan, tekan **bulatan** untuk tanda dah bayar. Untuk jumlah berubah-ubah (Api, Air), app akan tanya jumlahnya
- **+ Resit**: buka borang yang dah diisi. Lampirkan resit dan simpan, dan bayaran itu ditanda sekali gus
- **Ubah**: tetapkan hari bayar, kekerapan (bulanan / tahunan / sekali), dan jenis rekod
- 📅 pada setiap bayaran yang ada hari bayar akan cipta peringatan **berulang** dalam Google Calendar
- Mulai 25 haribulan (`CONFIG.payMonthFromDay`), tab ini terus tunjuk bulan depan, iaitu bulan perbelanjaan bagi gaji bulan ini

## Servis kereta & peringatan

- Semasa simpan **Kereta → Servis / repair** (atau **Tayar / bateri**), isi **odometer** dan tanda **kerja yang dibuat**: minyak enjin, penapis, brek, tayar, bateri dan lain-lain
- Isi **Servis seterusnya (km / tarikh)** jika bengkel ada tampal sticker
- Tab **Peringatan** akan tunjuk setiap item: bila terakhir ditukar, bila perlu ditukar semula, dan status (hijau = OK, oren = hampir, merah = lewat)
- App menganggar odometer semasa berdasarkan purata km sehari. Tekan **Kemas kini odometer** sekali-sekala supaya anggaran lebih tepat
- **📅 Ingatkan di Google Calendar** akan cipta acara servis dalam Google Calendar, supaya telefon beri notifikasi
- Lencana **Peringatan (n)** dan banner 🔔 akan muncul setiap kali app dibuka jika ada item yang hampir atau dah lewat
- Selang lalai ada dalam `SERVICE_ITEMS` di `index.html` (cth. minyak enjin 10,000 km / 6 bulan). **Ubah ikut buku manual kereta anda**

## Tips

- **Roadtax / insurans tahun depan:** tambah rekod baru dengan tarikh tamat baru. Tab Peringatan akan tunjuk rekod terkini sahaja untuk setiap plat
- **MC:** isi tarikh mula dan tamat. Bilangan hari dikira sendiri. Snap sijil MC dan resit klinik sekali gus (pilih 2 fail)
- **Ubat biasa** (demam, selesema) tak boleh dituntut cukai. Tandakan cukai hanya untuk rawatan penyakit serius
- Sesi login tahan ±1 jam. Bila tamat, tekan Simpan seperti biasa dan app akan minta log masuk tanpa hilangkan borang
- **Padam** akan buang rekod dan fail ke Sampah Drive (boleh dipulihkan dalam 30 hari)
- Simpan rekod cukai sekurang-kurangnya 7 tahun

## Privasi

Rekod kesihatan, MC dan dokumen adalah maklumat sensitif. App ini tiada server: data pergi terus dari telefon anda ke Google Drive anda. Siapa yang boleh akses bergantung pada akaun Google anda, jadi hidupkan **2-Step Verification** pada Gmail. Jangan kongsi folder `Rekod Peribadi`.

> Kalau anda dah guna versi "Resit Cukai" sebelum ini: versi ini simpan rekod di folder baru `Rekod Peribadi`. Rekod lama dalam `Cukai 2026` tidak dipindah secara automatik.
