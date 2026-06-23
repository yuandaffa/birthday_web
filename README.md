# 🎂 Web Ulang Tahun untuk Pacarmu — Panduan Lengkap

Isi folder ini:
```
birthday-web/
├── index.html       ← struktur halaman (jangan perlu diubah)
├── style.css        ← tampilan/desain (jangan perlu diubah)
├── script.js        ← logika web (jangan perlu diubah)
├── config.js        ← ⭐ SEMUA YANG KAMU EDIT ADA DI SINI
├── generate_qr.py   ← script bikin QR code
└── assets/
    └── photos/      ← taruh semua foto di sini
```

## 1. Buka project di VS Code
Buka folder `birthday-web` di VS Code (File → Open Folder).

## 2. Masukkan foto-foto
1. Siapkan foto-foto pacarmu / foto kalian berdua.
2. Rename jadi simpel, misal `foto1.jpg`, `galeri1.jpg`, dst (atau nama apapun, asal kamu cocokkan di `config.js`).
3. Copy semua foto itu ke folder `assets/photos/`.
4. Buka `config.js`, lalu sesuaikan nama file di bagian:
   - `fotoBackground` → foto yang akan melayang-layang di background.
   - `galeri` → foto + caption yang muncul di galeri bawah.

   Tidak perlu sama jumlahnya — kamu boleh tambah/kurang baris sesuai jumlah foto yang ada.

> 💡 Tips: pakai foto rasio kotak/portrait supaya hasil potongannya rapi. Ukuran file usahakan di bawah 2MB per foto biar web tetap ringan.

## 3. Ganti PIN 6 digit
Di `config.js`, ubah baris:
```js
pin: "230704",
```
Ganti `"230704"` dengan 6 digit angka yang bermakna buat kalian (misal tanggal jadian, dll). Tetap dalam tanda kutip dan 6 digit.

## 4. Ganti semua kata-kata
Masih di `config.js`, kamu bisa ubah bebas:
- `namaPacar` → nama panggilan dia.
- `tanggalUlangTahun` → info tanggal kecil di atas judul.
- `ucapanUtama` → surat panjang ucapanmu (boleh tambah/kurang baris).
- `quotesBergilir` → kalimat-kalimat pendek yang muncul dengan efek diketik bergantian.
- `pesanPenutup` → kalimat penutup sebelum tombol kejutan.

Tidak perlu sentuh tanda kurung `[ ]` atau koma `,` — cukup ganti teks di dalam tanda kutip `" "`.

## 5. (Opsional) Tambah musik latar
Taruh file mp3 di folder `assets/`, lalu isi:
```js
musikLatar: "assets/lagu.mp3"
```

## 6. Coba dulu di komputer kamu
Cara termudah: klik kanan `index.html` di VS Code → pilih **"Open with Live Server"**
(kalau belum ada, install extension **Live Server** dulu dari tab Extensions).

Kalau tidak mau pakai extension, bisa juga jalankan di terminal VS Code:
```bash
python -m http.server 5500
```
Lalu buka browser ke `http://localhost:5500`.

## 7. Upload web ke internet (supaya bisa dibuka pakai HP & QR code)
Paling mudah pakai **Netlify Drop** (gratis, tanpa perlu akun ribet):
1. Buka https://app.netlify.com/drop di browser.
2. Drag & drop seluruh folder `birthday-web` ke halaman itu.
3. Tunggu beberapa detik → kamu akan dapat link, contoh:
   `https://random-name-123.netlify.app`
4. Itu sudah bisa dibuka siapa saja yang punya link tersebut.

Alternatif lain yang juga gratis: **Vercel** (vercel.com) atau **GitHub Pages**.

## 8. Bikin QR Code menuju web kamu
Setelah dapat link dari langkah 7:
1. Install library QR (sekali saja di terminal):
   ```bash
   pip install qrcode[pil] --break-system-packages
   ```
2. Buka `generate_qr.py`, ganti baris `LINK_WEB = "..."` dengan link kamu.
3. Jalankan:
   ```bash
   python generate_qr.py
   ```
4. Akan muncul file `qr_ulang_tahun.png` — itu QR code-nya. Bisa kamu print, kirim lewat chat, atau tempel di kado fisik. Saat di-scan dengan kamera HP, langsung membuka web ulang tahunnya.

> Kalau males pakai Python, bisa juga pakai situs gratis seperti qr-code-generator.com — tinggal paste link kamu, lalu download gambar QR-nya.

## 9. Jaga privasi
Karena web ini online dan bisa diakses siapa saja yang punya link, PIN 6 digit di awal membantu menjaga supaya hanya pacarmu yang bisa lihat isinya. Pastikan kamu tidak share link itu di tempat umum/publik.

---

Selamat membuat kejutan, semoga pacarmu suka! 💕
