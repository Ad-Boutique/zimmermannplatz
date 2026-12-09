/* Datenbankzugriff: Neon Postgres ueber den serverless Treiber.
   Erwartet DATABASE_URL (Neon-Integration) oder POSTGRES_URL (Vercel Postgres). */
const { neon } = require("@neondatabase/serverless");

let sqlClient = null;
let ensured = false;

function getSql() {
  const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!url) throw new Error("DATABASE_URL fehlt");
  if (!sqlClient) sqlClient = neon(url);
  return sqlClient;
}

async function ensureSchema() {
  if (ensured) return;
  const sql = getSql();
  await sql`CREATE TABLE IF NOT EXISTS inquiries (
    id SERIAL PRIMARY KEY,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    source TEXT NOT NULL,
    top TEXT,
    unit_summary TEXT,
    name TEXT,
    email TEXT NOT NULL,
    phone TEXT,
    message TEXT,
    consent BOOLEAN NOT NULL DEFAULT false,
    status TEXT NOT NULL DEFAULT 'neu',
    note TEXT,
    ip TEXT,
    user_agent TEXT,
    mail_delivered BOOLEAN
  )`;
  /* Spalte fuer das Interesse aus dem allgemeinen Kontaktformular, nachtraeglich ergaenzt */
  await sql`ALTER TABLE inquiries ADD COLUMN IF NOT EXISTS interest TEXT`;
  /* Migration 06.10.2026: Ergebnis der Weiterleitung an Justimmo (ok, fehler, kein Objekt, aus) */
  await sql`ALTER TABLE inquiries ADD COLUMN IF NOT EXISTS justimmo_status TEXT`;
  await sql`ALTER TABLE inquiries ADD COLUMN IF NOT EXISTS justimmo_info TEXT`;
  await sql`ALTER TABLE inquiries ADD COLUMN IF NOT EXISTS justimmo_at TIMESTAMPTZ`;
  /* Migration 04.11.2026: Herkunft der Anfrage (Kanal und Kampagnenangaben aus dem Einstiegslink) und Ergebnis der Server-Meldung an Meta */
  await sql`ALTER TABLE inquiries ADD COLUMN IF NOT EXISTS herkunft TEXT`;
  await sql`ALTER TABLE inquiries ADD COLUMN IF NOT EXISTS utm_source TEXT`;
  await sql`ALTER TABLE inquiries ADD COLUMN IF NOT EXISTS utm_medium TEXT`;
  await sql`ALTER TABLE inquiries ADD COLUMN IF NOT EXISTS utm_campaign TEXT`;
  await sql`ALTER TABLE inquiries ADD COLUMN IF NOT EXISTS utm_content TEXT`;
  await sql`ALTER TABLE inquiries ADD COLUMN IF NOT EXISTS utm_term TEXT`;
  await sql`ALTER TABLE inquiries ADD COLUMN IF NOT EXISTS klick_id TEXT`;
  await sql`ALTER TABLE inquiries ADD COLUMN IF NOT EXISTS referrer TEXT`;
  await sql`ALTER TABLE inquiries ADD COLUMN IF NOT EXISTS meta_capi TEXT`;
  /* Migration 10.11.2026: Ergebnis der Uebertragung an den Agency Hub */
  await sql`ALTER TABLE inquiries ADD COLUMN IF NOT EXISTS hub_status TEXT`;
  await sql`ALTER TABLE inquiries ADD COLUMN IF NOT EXISTS hub_at TIMESTAMPTZ`;
  /* Migration 10.11.2026: Status und Kaufpreis der Einheiten, gepflegt im Admin (statt Justimmo). Startwerte nur beim ersten Anlegen. */
  await sql`CREATE TABLE IF NOT EXISTS einheiten (
    top TEXT PRIMARY KEY,
    status TEXT NOT NULL,
    price INTEGER,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_by TEXT
  )`;
  const { TOPS, START, AENDERUNGEN, STATUS } = require("./einheiten");
  for (const top of TOPS) {
    await sql`INSERT INTO einheiten (top, status, price, updated_by) VALUES (${top}, 'frei', ${START[top]}, 'Start Justimmo 10.11.2026') ON CONFLICT (top) DO NOTHING`;
  }
  /* Einheiten, die es nicht mehr gibt (z. B. Top 4 und Top 5 seit Zusammenlegung zu Top 4+5 am 03.12.2026), entfernen */
  await sql`DELETE FROM einheiten WHERE NOT (top = ANY(${TOPS}))`;
  /* Einmalige Status-Aenderungen auf Zuruf des Vertriebs (_lib/einheiten.js AENDERUNGEN), je Name genau einmal */
  await sql`CREATE TABLE IF NOT EXISTS migrationen (name TEXT PRIMARY KEY, at TIMESTAMPTZ NOT NULL DEFAULT now())`;
  for (const a of AENDERUNGEN) {
    const neu = await sql`INSERT INTO migrationen (name) VALUES (${a.name}) ON CONFLICT (name) DO NOTHING RETURNING name`;
    if (!neu.length) continue;
    for (const [top, status] of Object.entries(a.stand)) {
      if (!TOPS.includes(top) || !STATUS.includes(status)) continue;
      await sql`UPDATE einheiten SET status = ${status}, updated_at = now(), updated_by = ${a.name} WHERE top = ${top}`;
    }
    for (const [top, price] of Object.entries(a.preis || {})) {
      if (!TOPS.includes(top)) continue;
      await sql`UPDATE einheiten SET price = ${price}, updated_at = now(), updated_by = ${a.name} WHERE top = ${top}`;
    }
  }
  ensured = true;
}

module.exports = { getSql, ensureSchema };
