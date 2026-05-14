import type { OdooVersionInfo } from '../src/types.ts';

/**
 * Returns the Odoo server version info.
 * GET /web/version — no auth required.
 */
export async function getVersion(baseUrl: string): Promise<OdooVersionInfo> {
  const url = `${baseUrl.replace(/\/$/, '')}/web/version`;
  const res = await fetch(url, { method: 'GET' });
  if (!res.ok) {
    throw new Error(`Failed to fetch Odoo version: ${res.statusText}`);
  }
  return res.json() as Promise<OdooVersionInfo>;
}
