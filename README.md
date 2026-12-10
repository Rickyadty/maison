# MAISON ÉLÉGANCE — Premium Fashion Boutique

Next.js 16.4.6 · React 19.3.0 · TypeScript (strict) · Tailwind CSS 4.3.3

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm run start
```

## Yang perlu diganti

- **Nomor WhatsApp, kontak, alamat, sosial media:** `src/lib/site-config.ts`
- **Produk, koleksi, testimoni:** folder `src/data/`
- **Foto:** gambar di `public/images/*.svg` hanyalah placeholder. Ganti dengan foto asli (jpg/webp) lalu ubah path di `src/data/*` dan di komponen section.
- Newsletter masih tampilan frontend saja (belum ada backend).
