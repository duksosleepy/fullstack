import type { OdooClient } from '../src/client.ts';
import type { ReadParams, CreateParams, WriteParams, UnlinkParams, OdooRecord } from '../src/types.ts';

/**
 * Returns field values for the given record IDs.
 * POST /json/2/<model>/read
 */
export async function read<T extends OdooRecord = OdooRecord>(
  client: OdooClient,
  model: string,
  params: ReadParams,
): Promise<T[]> {
  const { ids, fields, context } = params;
  return client.call<T[]>(model, 'read', { ids, fields, context });
}

/**
 * Creates a new record and returns its ID.
 * POST /json/2/<model>/create
 */
export async function create(
  client: OdooClient,
  model: string,
  params: CreateParams,
): Promise<number> {
  const { values, context } = params;
  return client.call<number>(model, 'create', { ...values, context });
}

/**
 * Updates records with the given IDs.
 * POST /json/2/<model>/write
 */
export async function write(
  client: OdooClient,
  model: string,
  params: WriteParams,
): Promise<boolean> {
  const { ids, values, context } = params;
  return client.call<boolean>(model, 'write', { ids, ...values, context });
}

/**
 * Deletes records with the given IDs.
 * POST /json/2/<model>/unlink
 */
export async function unlink(
  client: OdooClient,
  model: string,
  params: UnlinkParams,
): Promise<boolean> {
  const { ids, context } = params;
  return client.call<boolean>(model, 'unlink', { ids, context });
}
