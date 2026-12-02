import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 10000;

app.disable("x-powered-by");
app.use(express.json({ limit: "32kb" }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/health", (_req, res) => res.json({ ok: true, site: "AyoThaGoats Blog Caster" }));
app.get("/api/status", (_req, res) => res.json({
  name: "AyoThaGoats Blog Caster",
  status: "online",
  sections: ["Blog", "News", "Podcast"]
}));

app.get("*", (_req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));

app.listen(PORT, "0.0.0.0", () => {
  console.log(`AyoThaGoats Blog Caster listening on ${PORT}`);
});