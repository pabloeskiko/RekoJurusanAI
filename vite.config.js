import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

/* Saat `npm run dev`, rute /api/llm dijalankan langsung oleh Vite memakai
   api/llm.js, supaya fitur AI bisa dicoba di komputer sendiri tanpa Vercel CLI.
   API key dibaca dari berkas .env.local. Di Vercel, rute ini dijalankan
   Vercel sendiri dan blok ini tidak dipakai. */
function apiLokal() {
  return {
    name: "api-lokal",
    configureServer(server) {
      server.middlewares.use("/api/llm", async (req, res) => {
        let mentah = "";
        for await (const potong of req) mentah += potong;
        req.body = mentah ? JSON.parse(mentah) : {};
        res.status = kode => { res.statusCode = kode; return res; };
        res.json = obj => { res.setHeader("Content-Type", "application/json"); res.end(JSON.stringify(obj)); };
        const { default: handler } = await server.ssrLoadModule("/api/llm.js");
        await handler(req, res);
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  Object.assign(process.env, loadEnv(mode, process.cwd(), ""));
  return { plugins: [react(), apiLokal()] };
});
