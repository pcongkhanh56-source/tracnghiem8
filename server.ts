import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import Database from "better-sqlite3";

const db = new Database("quiz.db");

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS results (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_name TEXT,
    student_class TEXT,
    score REAL,
    total_questions INTEGER,
    completed_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.post("/api/results", (req, res) => {
    const { name, className, score, total } = req.body;
    try {
      const stmt = db.prepare(
        "INSERT INTO results (student_name, student_class, score, total_questions) VALUES (?, ?, ?, ?)"
      );
      stmt.run(name, className, score, total);
      res.json({ success: true });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to save result" });
    }
  });

  app.get("/api/stats", (req, res) => {
    try {
      const stats = db.prepare(`
        SELECT 
          student_class, 
          COUNT(*) as count, 
          AVG(score) as avg_score 
        FROM results 
        GROUP BY student_class
      `).all();
      
      const recent = db.prepare(`
        SELECT * FROM results ORDER BY completed_at DESC LIMIT 10
      `).all();

      res.json({ stats, recent });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to fetch stats" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
