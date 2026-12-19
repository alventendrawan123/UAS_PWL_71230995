# UAS PWL — Recipe Finder

- Nama: Alven Tendrawan
- NIM: 71230995
- Mata kuliah: Pemrograman Web Lanjut (IT6153), Grup A

Aplikasi pencarian & generator resep (ReactJS + Vite + react-router-dom) memakai API TheMealDB.

## Menjalankan
```
npm install
npm run dev
```

## Struktur
- `src/main.jsx` — BrowserRouter
- `src/App.jsx` — Navbar + Routes (`/`, `/random`, `*`)
- `src/useRecipes.js` — custom hook (recipes, recipe, isLoading, error) dengan Fetch API
- `src/components/Navbar.jsx` + `Navbar.css`
- `src/components/Home.jsx` + `Home.css` — pencarian resep (card, flex-wrap)
- `src/components/Random.jsx` + `Random.css` — resep acak
- `src/components/NotFound.jsx` — halaman 404
