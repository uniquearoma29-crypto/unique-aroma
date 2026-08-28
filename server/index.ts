import 'dotenv/config';
import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { INITIAL_PRODUCTS, INITIAL_SITE_SETTINGS, INITIAL_ANALYTICS } from '../src/data/initialData.js';

const app = express();
const port = Number(process.env.PORT || 3000);
const pool = process.env.DATABASE_URL ? new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
  connectionTimeoutMillis: 10000,
  idleTimeoutMillis: 30000,
}) : null;
const sessions = new Set<string>();
const adminUsername = process.env.ADMIN_USERNAME || 'admin';
const adminPassword = process.env.ADMIN_PASSWORD || 'admin@1234';
const memoryData: Record<string, unknown> = {
  products: INITIAL_PRODUCTS,
  settings: INITIAL_SITE_SETTINGS,
  analytics: INITIAL_ANALYTICS,
};

app.use(express.json({ limit: '2mb' }));

async function ensureDatabase() {
  if (!pool) {
    console.warn('DATABASE_URL is not configured; using in-memory data for this process');
    return;
  }
  console.log('Connecting to PostgreSQL...');
  await pool.query(`
    CREATE TABLE IF NOT EXISTS app_data (key TEXT PRIMARY KEY, value JSONB NOT NULL);
  `);
  const defaults = [
    ['products', INITIAL_PRODUCTS],
    ['settings', INITIAL_SITE_SETTINGS],
    ['analytics', INITIAL_ANALYTICS],
  ] as const;
  for (const [key, value] of defaults) {
    await pool.query('INSERT INTO app_data (key, value) VALUES ($1, $2) ON CONFLICT (key) DO NOTHING', [key, JSON.stringify(value)]);
  }

  const resetMarker = await pool.query('SELECT 1 FROM app_data WHERE key = $1', ['analytics_reset_v1']);
  if (resetMarker.rowCount === 0) {
    const analytics = { ...INITIAL_ANALYTICS, lastUpdated: new Date().toISOString() };
    await writeData('analytics', analytics);
    await pool.query('INSERT INTO app_data (key, value) VALUES ($1, $2)', ['analytics_reset_v1', JSON.stringify({ appliedAt: analytics.lastUpdated })]);
  }
}

async function readData<T>(key: string, fallback: T): Promise<T> {
  if (!pool) return (memoryData[key] as T) || fallback;
  const result = await pool.query('SELECT value FROM app_data WHERE key = $1', [key]);
  return (result.rows[0]?.value as T) || fallback;
}

async function writeData(key: string, value: unknown) {
  if (!pool) {
    memoryData[key] = value;
    return;
  }
  await pool.query('INSERT INTO app_data (key, value) VALUES ($1, $2) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value', [key, JSON.stringify(value)]);
}

function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const token = req.header('x-admin-session');
  if (!token || !sessions.has(token)) return res.status(401).json({ error: 'Admin authentication required' });
  next();
}

app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body || {};
  if (username !== adminUsername || password !== adminPassword) return res.status(401).json({ error: 'Invalid username or password' });
  const token = crypto.randomBytes(32).toString('hex');
  sessions.add(token);
  res.json({ token });
});

app.post('/api/auth/logout', requireAdmin, (req, res) => {
  sessions.delete(req.header('x-admin-session') || '');
  res.status(204).end();
});

app.get('/api/bootstrap', async (_req, res) => {
  try {
    res.json({ products: await readData('products', INITIAL_PRODUCTS), settings: await readData('settings', INITIAL_SITE_SETTINGS), analytics: await readData('analytics', INITIAL_ANALYTICS) });
  } catch (error) {
    res.status(500).json({ error: error instanceof Error ? error.message : 'Unable to load site data' });
  }
});

app.put('/api/products', requireAdmin, async (req, res) => {
  try { await writeData('products', req.body); res.json(req.body); } catch (error) { res.status(500).json({ error: 'Unable to save products' }); }
});

app.put('/api/settings', requireAdmin, async (req, res) => {
  try { await writeData('settings', req.body); res.json(req.body); } catch (error) { res.status(500).json({ error: 'Unable to save settings' }); }
});

app.put('/api/analytics', async (req, res) => {
  try { await writeData('analytics', req.body); res.json(req.body); } catch (error) { res.status(500).json({ error: 'Unable to save analytics' }); }
});

app.post('/api/analytics/reset', requireAdmin, async (_req, res) => {
  try {
    const analytics = { ...INITIAL_ANALYTICS, lastUpdated: new Date().toISOString() };
    await writeData('analytics', analytics);
    res.json(analytics);
  } catch (error) { res.status(500).json({ error: 'Unable to reset analytics' }); }
});

const currentDir = path.dirname(fileURLToPath(import.meta.url));
app.use(express.static(path.resolve(currentDir, '../dist')));
app.get('*', (_req, res) => res.sendFile(path.resolve(currentDir, '../dist/index.html')));

ensureDatabase().then(() => app.listen(port, '0.0.0.0', () => console.log(`Unique Aroma server listening on ${port}`))).catch((error) => { console.error(error); process.exit(1); });
