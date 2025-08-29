import express from "express";
import { create, router as _router, defaults } from "json-server";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const jsonServer = create();
const router = _router(path.join(__dirname, "db.json"));
const middlewares = defaults();

const PORT = process.env.PORT || 5000;

// Middleware
app.use(middlewares);

// Serve frontend build
app.use(express.static(path.join(__dirname, "dist")));

// API routes
app.use("/api", router);

// React routes fallback (for react-router)
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "dist", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
