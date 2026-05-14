import type { OdooClient } from '../src/client.ts';
import type {
  SearchParams,
  SearchReadParams,
  SearchCountParams,
  OdooRecord,
} from '../src/types.ts';

/**
 * Returns IDs of records matching domain.
 * POST /json/2/<model>/search
 */
export async function search(
  client: OdooClient,
  model: string,
  params: SearchParams = {},
): Promise<number[]> {
  const { context, ...rest } = params;
  return client.call<number[]>(model, 'search', { context, ...rest });
}

/**
 * Returns records matching domain with requested fields.
 * POST /json/2/<model>/search_read
 */
export async function searchRead<T extends OdooRecord = OdooRecord>(
  client: OdooClient,
  model: string,
  params: SearchReadParams = {},
): Promise<T[]> {
  const { context, ...rest } = params;
  return client.call<T[]>(model, 'search_read', { context, ...rest });
}

/**
 * Returns number of records matching domain.
 * POST /json/2/<model>/search_count
 */
export async function searchCount(
  client: OdooClient,
  model: string,
  params: SearchCountParams = {},
): Promise<number> {
  const { domain = [], context } = params;
  return client.call<number>(model, 'search_count', { domain, context });
}
