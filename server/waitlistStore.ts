import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { z } from 'zod';

export const waitlistPayloadSchema = z.object({
  name: z
    .string()
    .trim()
    .max(120, 'Name must be 120 characters or fewer.')
    .optional()
    .default(''),
  email: z
    .string()
    .trim()
    .min(1, 'Email address is required.')
    .max(254, 'Email address is too long.')
    .email('Enter a valid email address.')
    .transform((value) => value.toLowerCase()),
  businessName: z
    .string()
    .trim()
    .max(160, 'Business name must be 160 characters or fewer.')
    .optional()
    .default(''),
  website: z.string().trim().max(0, 'Invalid submission.').optional().default(''),
});

export type WaitlistPayload = z.infer<typeof waitlistPayloadSchema>;

export interface WaitlistSaveResult {
  status: 'created' | 'already_registered';
  message: string;
}

const SCHEMA_SQL = `
  CREATE TABLE IF NOT EXISTS waitlist_signups (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL UNIQUE COLLATE NOCASE,
    name TEXT NOT NULL DEFAULT '',
    business_name TEXT NOT NULL DEFAULT '',
    ip_hash TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL
  );
`;

export function createWaitlistDb(dbPath: string): DatabaseSync {
  if (dbPath !== ':memory:') {
    const dir = path.dirname(path.resolve(dbPath));
    fs.mkdirSync(dir, { recursive: true });
  }
  const db = new DatabaseSync(dbPath);
  db.exec(SCHEMA_SQL);
  return db;
}

export function hashClientIp(ip: string | undefined): string {
  if (!ip) return '';
  return createHash('sha256').update(ip).digest('hex').slice(0, 16);
}

export function saveWaitlistSignup(
  db: DatabaseSync,
  payload: WaitlistPayload,
  ipHash = '',
): WaitlistSaveResult {
  const existing = db
    .prepare('SELECT id FROM waitlist_signups WHERE email = ? LIMIT 1')
    .get(payload.email) as { id: number } | undefined;

  if (existing) {
    return {
      status: 'already_registered',
      message: "You're already on the list. We'll keep you updated.",
    };
  }

  db.prepare(
    'INSERT INTO waitlist_signups (email, name, business_name, ip_hash, created_at) VALUES (?, ?, ?, ?, ?)',
  ).run(
    payload.email,
    payload.name,
    payload.businessName,
    ipHash,
    new Date().toISOString(),
  );

  return {
    status: 'created',
    message: "You're on the list.",
  };
}

export function checkDbHealth(db: DatabaseSync): boolean {
  try {
    const row = db.prepare('SELECT 1 AS ok').get() as { ok: number } | undefined;
    return row?.ok === 1;
  } catch {
    return false;
  }
}
