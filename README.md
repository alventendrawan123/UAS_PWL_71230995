# UAS PWL — Recipe Finder

- Nama: Alven Tendrawan
- NIM: 71230995
- Mata kuliah: Pemrograman Web Lanjut (IT6153), Grup A

Aplikasi fullstack pencarian & generator resep.

- Frontend: ReactJS + Vite + react-router-dom
- Backend: Node.js (modul bawaan `node:http`, tanpa library tambahan)
- Sumber data: API TheMealDB

Alur: React (Fetch API) → backend `/api/recipes` → TheMealDB

## Menjalankan
```
npm install
npm run dev
```
`npm run dev` menjalankan backend (port 3001) dan frontend sekaligus. Buka alamat `Local` yang tampil di terminal.

Butuh Node.js 22.12 atau lebih baru.

## Pilihan Bahasa
Teks antarmuka bisa diganti antara Inggris (default) dan Indonesia lewat menu di Navbar. Data resep dari TheMealDB tetap berbahasa Inggris.

## Endpoint Backend
- `GET /api/recipes/search?s=chicken` — cari resep berdasarkan nama
- `GET /api/recipes/random` — satu resep acak

## Struktur
- `backend/server.js` — server API
- `dev.js` — menjalankan backend dan frontend bersamaan
- `src/main.jsx` — BrowserRouter
- `src/App.jsx` — Navbar + Routes (`/`, `/random`, `*`)
- `src/translations.js` — teks antarmuka bahasa Inggris dan Indonesia
- `src/useRecipes.js` — custom hook (recipes, recipe, isLoading, error) dengan Fetch API
- `src/components/Navbar.jsx` + `Navbar.css`
- `src/components/Home.jsx` + `Home.css` — pencarian resep (card, flex-wrap)
- `src/components/Random.jsx` + `Random.css` — resep acak
- `src/components/NotFound.jsx` — halaman 404
