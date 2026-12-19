// Menjalankan backend dan frontend sekaligus lewat satu perintah: npm run dev
import { createServer } from "vite";
import "./backend/server.js";

const vite = await createServer();
await vite.listen();
vite.printUrls();
