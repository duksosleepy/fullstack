import type { OdooClient } from '../src/client.ts';
import type { FieldsGetParams, OdooFieldsGetResult } from '../src/types.ts';

/**
 * Returns field metadata for a model.
 * POST /json/2/<model>/fields_get
 */
export async function fieldsGet(
  client: OdooClient,
  model: string,
  params: FieldsGetParams = {},
): Promise<OdooFieldsGetResult> {
  const { fields, attributes, context } = params;
  return client.call<OdooFieldsGetResult>(model, 'fields_get', {
    ...(fields ? { allfields: fields } : {}),
    ...(attributes ? { attributes } : {}),
    context,
  });
}
