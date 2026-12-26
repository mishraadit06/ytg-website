import { Pool } from "pg";
import type { EnquiryInput, EnquiryStatus } from "./validation";

export interface EnquiryRecord {
  id: string;
  full_name: string;
  mobile: string;
  email: string;
  service_required: string;
  entity_type: string | null;
  requirement_summary: string;
  preferred_contact_method: string | null;
  consent_accepted: boolean;
  status: EnquiryStatus;
  source_page: string | null;
  created_at: string;
  updated_at: string;
}

let pool: Pool | null = null;

function getPool(): Pool {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("DATABASE_URL environment variable is not configured.");
  }

  if (!pool) {
    pool = new Pool({
      connectionString: databaseUrl,
      ssl: databaseUrl.includes("localhost") || databaseUrl.includes("127.0.0.1")
        ? false
        : { rejectUnauthorized: false },
      max: 5,
    });
  }
  return pool;
}

export async function insertEnquiry(
  data: EnquiryInput,
  ipHash: string
): Promise<EnquiryRecord> {
  const db = getPool();
  const query = `
    INSERT INTO enquiries (
      full_name,
      mobile,
      email,
      service_required,
      entity_type,
      requirement_summary,
      preferred_contact_method,
      consent_accepted,
      status,
      source_page,
      ip_hash
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'New', $9, $10)
    RETURNING
      id,
      full_name,
      mobile,
      email,
      service_required,
      entity_type,
      requirement_summary,
      preferred_contact_method,
      consent_accepted,
      status,
      source_page,
      created_at,
      updated_at
  `;

  const values = [
    data.fullName,
    data.mobile,
    data.email,
    data.serviceRequired,
    data.entityType || null,
    data.requirementSummary,
    data.preferredContactMethod || null,
    data.consentAccepted,
    data.sourcePage || null,
    ipHash,
  ];

  const result = await db.query<EnquiryRecord>(query, values);
  return result.rows[0];
}

export async function listEnquiries(limit = 100): Promise<EnquiryRecord[]> {
  const db = getPool();
  const result = await db.query<EnquiryRecord>(
    `SELECT
      id,
      full_name,
      mobile,
      email,
      service_required,
      entity_type,
      requirement_summary,
      preferred_contact_method,
      consent_accepted,
      status,
      source_page,
      created_at,
      updated_at
    FROM enquiries
    ORDER BY created_at DESC
    LIMIT $1`,
    [limit]
  );
  return result.rows;
}

export async function updateEnquiryStatus(
  id: string,
  status: EnquiryStatus
): Promise<EnquiryRecord | null> {
  const db = getPool();
  const result = await db.query<EnquiryRecord>(
    `UPDATE enquiries
     SET status = $1, updated_at = NOW()
     WHERE id = $2
     RETURNING
      id,
      full_name,
      mobile,
      email,
      service_required,
      entity_type,
      requirement_summary,
      preferred_contact_method,
      consent_accepted,
      status,
      source_page,
      created_at,
      updated_at`,
    [status, id]
  );
  return result.rows[0] ?? null;
}
