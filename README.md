# MERS

Website edukasi statis tentang virus MERS-CoV dan komputasi kuantum. Tanpa proses build: buka `index.html` di browser, atau unggah seluruh folder ke hosting statis apa pun.

- `index.html`: isi halaman
- `css/style.css`: tampilan
- `js/main.js`: orbit logo, diagram virus, simulator qubit
- `assets/`: logo dan favicon

Angka kasus ditulis langsung di bagian `#situation` pada `index.html` (data per 20 Desember 2026) dan perlu diperbarui manual.

## Token MERSQ (rancangan)

`token.html` menjelaskan token, `token/` berisi smart contract. Belum diluncurkan dan belum diaudit.

```bash
cd token && npm ci && npm test
```

Untuk mencoba di jaringan uji Sepolia, salin `.env.example` menjadi `.env`, isi dengan wallet khusus uji coba, lalu jalankan `npm run deploy:sepolia`. Jangan pakai private key wallet utama. Mainnet sengaja belum dikonfigurasi.
