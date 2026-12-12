# Memasang Cincin di HP

Folder ini sudah siap dijadikan aplikasi HP (PWA). Semua file (ikon, huruf, gambar) ada di dalamnya, jadi Cincin tetap jalan tanpa internet setelah dibuka sekali.

## Cara A: Netlify Drop (paling cepat, pakai komputer)
1. Ekstrak `cincin-aplikasi-hp.zip` di komputer.
2. Buka https://app.netlify.com/drop dan daftar gratis (pakai akun Google atau email). Tanpa akun, situsnya dihapus setelah sekitar satu jam.
3. Seret folder `aplikasi-hp` ke halaman itu. Tunggu sampai muncul alamat seperti `https://nama-acak.netlify.app`.
4. (Opsional) Di Site settings, ganti nama situs supaya alamatnya mudah diingat, misalnya `cincin-septyadi.netlify.app`.

## Cara B: GitHub Pages
1. Buat repositori baru di github.com (misalnya `cincin`), Public.
2. Klik "Add file" > "Upload files", lalu unggah semua isi folder `aplikasi-hp` (bukan foldernya), termasuk folder `fonts` dan `icons`. Klik "Commit changes".
3. Buka Settings > Pages. Pada "Branch" pilih `main` dan `/ (root)`, lalu Save.
4. Tunggu 1–2 menit. Alamatnya: `https://NAMA-AKUN.github.io/cincin/`.

## Pasang di HP Samsung / Android
1. Buka alamat tadi di Chrome atau Samsung Internet.
2. Chrome: menu titik tiga > "Tambahkan ke layar utama" > "Instal". Samsung Internet: menu garis tiga > "Tambahkan halaman ke" > "Layar utama". Di Dasbor juga bisa muncul tombol "Pasang Cincin".
3. Buka Cincin dari ikon di layar utama, lalu izinkan notifikasi saat diminta.

## Memindahkan data lama
Data tersimpan per alamat. Kalau sebelumnya Anda sudah mengisi Cincin di tempat lain, buka versi lama > Pengaturan > Cadangan data > Unduh file (atau Salin). Di aplikasi baru, buka Pengaturan > Cadangan data > Buka file (atau tempel teksnya), lalu tekan Pulihkan.

## Cadangan rutin
Unduh file cadangan minimal seminggu sekali dan simpan di Google Drive atau kirim ke diri sendiri. Cincin akan mengingatkan kalau sudah lebih dari 7 hari sejak cadangan terakhir.

## Hewan peliharaan
Ketuk tombol "Rumah Pipo" di kartu Pipo di Beranda. Setiap kegiatan yang dicentang memberi makanan atau mainan di tas, lalu Anda berikan sendiri ke hewan. Hewan tumbuh dari keranjang sampai dewasa berdasarkan hari aktif (hari dengan progres minimal 50%): Bayi 1 hari, Kecil 14, Remaja 45, Dewasa 90. Pipo bisa diganti hewan lain selama 7 hari pertama atau sebelum tahap Kecil. Hewan kedua bisa diadopsi setelah hewan pertama dewasa. Hewan tidak pernah sakit atau mati.

## Batasan yang perlu diketahui
- Pengingat hanya berbunyi selama Cincin terbuka atau baru saja ditinggal. Untuk pengingat yang tetap berbunyi saat aplikasi tertutup, Cincin perlu dibungkus menjadi aplikasi Android (APK).
- Perubahan `index.html` otomatis terambil saat HP online. Kalau Anda mengubah file lain (ikon, huruf, `lucide.min.js`), naikkan angka versi di `sw.js` (misalnya `cincin-v15` jadi `cincin-v16`) lalu unggah ulang.
- Pengingat yang terlewat karena HP tidur akan muncul begitu Cincin dibuka lagi, selama belum lewat 2 jam.
