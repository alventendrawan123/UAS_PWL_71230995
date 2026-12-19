import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Random from "./components/Random";
import NotFound from "./components/NotFound";
import { translations } from "./translations";

function App() {
  // Default bahasa Inggris, pilihan terakhir pengguna disimpan di localStorage
  const [lang, setLang] = useState(() =>
    localStorage.getItem("lang") === "id" ? "id" : "en"
  );
  const t = translations[lang];

  useEffect(() => {
    localStorage.setItem("lang", lang);
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div className="App">
      <Navbar t={t} lang={lang} onChangeLang={setLang} />
      <Routes>
        <Route path="/" element={<Home t={t} />} />
        <Route path="/random" element={<Random t={t} />} />
        <Route path="*" element={<NotFound t={t} />} />
      </Routes>
    </div>
  );
}

export default App;
