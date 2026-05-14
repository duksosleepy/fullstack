export { OdooClient, OdooError } from './client.ts';
export type {
  OdooConfig,
  OdooContext,
  OdooDomain,
  OdooDomainLeaf,
  OdooDomainOperator,
  OdooErrorBody,
  OdooFieldDefinition,
  OdooFieldsGetResult,
  OdooRecord,
  OdooRequestBody,
  OdooVersionInfo,
  SearchParams,
  SearchReadParams,
  SearchCountParams,
  ReadParams,
  CreateParams,
  WriteParams,
  UnlinkParams,
  FieldsGetParams,
} from './types.ts';

export { search, searchRead, searchCount } from '../lib/search.ts';
export { read, create, write, unlink } from '../lib/record.ts';
export { fieldsGet } from '../lib/fields.ts';
export { getVersion } from '../lib/version.ts';
