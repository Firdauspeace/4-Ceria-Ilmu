# 4 Ceria Ilmu

Game kuiz 3D untuk kanak-kanak, dibina dengan [three.js](https://threejs.org). Ada empat subjek: Matematik, English, Bahasa Melayu dan Jawi & Islamik. Setiap subjek ada 50 soalan berlainan.

Boleh dimainkan di fon (tegak atau baring), tablet dan PC.

**Main sekarang:** https://firdauspeace.github.io/4-Ceria-Ilmu/

## Cara main

Game ini fail statik sahaja. Jalankan pelayan web tempatan dalam folder `game`:

```
python -m http.server 5178 --directory game
```

Kemudian buka http://localhost:5178 dalam browser.

Membuka `index.html` terus dari fail (`file://`) tidak akan berfungsi, kerana browser menyekat modul JavaScript tanpa pelayan.

## Pasang sebagai app

Game ini ialah Progressive Web App (PWA). Selepas dipasang, ia keluar sebagai ikon di skrin utama, dibuka skrin penuh dan boleh dimainkan tanpa internet.

- **Android / Chrome / Edge (PC):** tekan butang **📲 Pasang App** di skrin tajuk, atau menu browser → *Install app* / *Add to Home screen*.
- **iPhone / iPad:** buka dalam Safari, tekan **Kongsi** → **Add to Home Screen**.

Pemasangan hanya berfungsi bila game dibuka melalui HTTPS (contohnya GitHub Pages) atau `localhost`.

Bila mana-mana fail game diubah, naikkan `VERSION` dalam `game/sw.js` (contoh `v1` → `v2`) supaya app yang sudah dipasang memuat fail baru.

## Isi kandungan

| Subjek | Soalan |
|---|---|
| Matematik | 10 mengira, 20 tambah, 15 tolak, 5 nombor paling besar |
| English | 24 nama gambar, 19 huruf awal, 7 warna |
| Bahasa Melayu | 25 nama gambar, 18 suku kata, 7 warna |
| Jawi & Islamik | 22 nama huruf, 12 cari huruf, 16 pengetahuan Islam |

Soalan tidak berulang sehingga semua 50 soalan dalam subjek itu sudah dimainkan. Kemajuan disimpan dalam `localStorage` browser.

## Semakan kandungan

- Ejaan dan suku kata Bahasa Melayu, serta istilah Islam, disemak dengan Kamus Dewan Edisi Keempat melalui [PRPM DBP](https://prpm.dbp.gov.my).
- Nama huruf Jawi disemak dengan [pakarjawi.com](https://pakarjawi.com/abjad-jawi) dan lembaran kerja Jawi sekolah.
- Bilangan rakaat solat, adab bersin (Sahih al-Bukhari 6224) dan tugas malaikat Jibril disemak dengan sumber web.
- Soalan English belum disemak dengan kamus.

## Fail

- `game/index.html`: keseluruhan game (HTML, CSS, JavaScript)
- `game/three.module.min.js`: three.js r170
- `game/RoundedBoxGeometry.js`: tambahan three.js untuk blok bucu bulat
- `game/manifest.webmanifest`: nama, warna dan ikon app
- `game/sw.js`: service worker yang menyimpan fail game untuk main offline
- `game/icons/`: ikon app (192, 512, maskable, Apple, favicon)

Bunyi dan muzik latar dijana terus dengan Web Audio, jadi tiada fail audio. Fon Fredoka dimuat dari Google Fonts (perlukan internet; tanpa internet, fon biasa digunakan).

## Lesen

three.js dan `RoundedBoxGeometry.js` dilesenkan di bawah MIT, © three.js authors.
