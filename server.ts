import express from "express";
import path from "path";
import pg from "pg";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy load Database config
const { Pool } = pg;
const pool = new Pool({
  host: process.env.SUPABASE_PROJECT_ID ? `db.${process.env.SUPABASE_PROJECT_ID.trim()}.supabase.co` : 'db.ljgornqfbqtpvjmzeera.supabase.co',
  port: 5432,
  user: 'postgres',
  password: process.env.SUPABASE_DB_PASSWORD || 'g2TxiM5lWWjJ3za6',
  database: 'postgres',
  ssl: { rejectUnauthorized: false }
});

// In-memory fallback in case of connection failure
let fallbackTickets: any[] = [];

// Schema initialization on boot
async function initDb() {
  try {
    console.log("[Supabase Server] Connecting to Supabase PostgreSQL database to initialize schema...");
    const client = await pool.connect();
    
    // Create support_tickets table if not exists with correct names matching types.ts
    await client.query(`
      CREATE TABLE IF NOT EXISTS public.support_tickets (
        id VARCHAR(100) PRIMARY KEY,
        client_name TEXT NOT NULL,
        company_name TEXT,
        phone TEXT NOT NULL,
        email TEXT NOT NULL,
        location TEXT NOT NULL,
        device_type TEXT NOT NULL,
        issue_type TEXT NOT NULL,
        description TEXT,
        created_at TEXT NOT NULL,
        status TEXT NOT NULL,
        assigned_engineer TEXT,
        estimated_arrival TEXT
      );
    `);
    
    // Grant privileges just in case
    await client.query(`
      GRANT ALL ON TABLE public.support_tickets TO postgres;
      GRANT ALL ON TABLE public.support_tickets TO anon;
      GRANT ALL ON TABLE public.support_tickets TO authenticated;
      GRANT ALL ON TABLE public.support_tickets TO service_role;
    `);
    
    console.log("[Supabase Server] Supabase PostgreSQL support_tickets table is ready.");
    client.release();
  } catch (err) {
    console.warn("[Supabase Server] Database check failed, using graceful in-memory storage fallback. Error:", err);
  }
}

initDb();

// --- API ROUTES ---

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", mode: process.env.NODE_ENV });
});

// GET /api/tickets - Fetch all tickets
app.get("/api/tickets", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM public.support_tickets ORDER BY created_at DESC LIMIT 50");
    const formatted = result.rows.map(row => ({
      id: row.id,
      clientName: row.client_name,
      companyName: row.company_name || "",
      phone: row.phone,
      email: row.email,
      location: row.location,
      deviceType: row.device_type,
      issueType: row.issue_type,
      description: row.description || "",
      createdAt: row.created_at,
      status: row.status,
      assignedEngineer: row.assigned_engineer || "",
      estimatedArrival: row.estimated_arrival || ""
    }));
    res.json(formatted);
  } catch (err) {
    console.warn("DB Fetch failed, returning in-memory fallback list:", err);
    res.json(fallbackTickets);
  }
});

// POST /api/tickets - Save new support ticket
app.post("/api/tickets", async (req, res) => {
  const { 
    id, clientName, companyName, phone, email, 
    location, deviceType, issueType, description, 
    createdAt, status 
  } = req.body;

  try {
    await pool.query(
      `INSERT INTO public.support_tickets 
       (id, client_name, company_name, phone, email, location, device_type, issue_type, description, created_at, status) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
      [id, clientName, companyName || "", phone, email, location, deviceType, issueType, description || "", createdAt, status]
    );
    console.log(`[Supabase Server] Persisted new ticket: ${id}`);
    res.status(201).json({ success: true, message: "Ticket saved to Supabase database successfully!" });
  } catch (err) {
    console.warn("DB Insert failed, storing inside in-memory fallback:", err);
    const newTicket = { id, clientName, companyName, phone, email, location, deviceType, issueType, description, createdAt, status };
    fallbackTickets.unshift(newTicket);
    res.status(201).json({ success: true, message: "Ticket saved inside in-memory cache.", fallback: true });
  }
});

// PUT /api/tickets/:id - Update dynamic simulation stages
app.put("/api/tickets/:id", async (req, res) => {
  const { id } = req.params;
  const { status, assignedEngineer, estimatedArrival } = req.body;

  try {
    await pool.query(
      `UPDATE public.support_tickets 
       SET status = $1, assigned_engineer = $2, estimated_arrival = $3 
       WHERE id = $4`,
      [status, assignedEngineer || "", estimatedArrival || "", id]
    );
    res.json({ success: true, message: `Ticket ${id} status updated successfully in Supabase` });
  } catch (err) {
    console.warn(`DB Update failed for ${id}:`, err);
    const index = fallbackTickets.findIndex(t => t.id === id);
    if (index !== -1) {
      fallbackTickets[index] = {
        ...fallbackTickets[index],
        status,
        assignedEngineer,
        estimatedArrival
      };
    }
    res.json({ success: true, message: `Updated inside temporary fallback cache` });
  }
});

// Delete ticket helper (in case user wants to clean up database test data/simulation)
app.delete("/api/tickets/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query("DELETE FROM public.support_tickets WHERE id = $1", [id]);
    res.json({ success: true });
  } catch (err) {
    fallbackTickets = fallbackTickets.filter(t => t.id !== id);
    res.json({ success: true });
  }
});

// --- VITE MIDDLEWARE BOOTSTRAP ---
async function startServer() {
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
    console.log(`Server executing successfully at http://localhost:${PORT}`);
  });
}

startServer();
