// --- Client config ---

export interface OdooConfig {
  baseUrl: string;
  apiKey: string;
  database?: string;
  defaultContext?: OdooContext;
}

// --- Common ---

export type OdooDomain = Array<string | OdooDomainLeaf | OdooDomain>;
export type OdooDomainLeaf = [string, OdooDomainOperator, unknown];
export type OdooDomainOperator =
  | '='
  | '!='
  | '<'
  | '<='
  | '>'
  | '>='
  | 'like'
  | 'ilike'
  | 'not like'
  | 'not ilike'
  | 'in'
  | 'not in'
  | 'child_of'
  | 'parent_of';

export type OdooContext = Record<string, unknown>;

export interface OdooRequestBody {
  ids?: number[];
  context?: OdooContext;
  [param: string]: unknown;
}

// --- Method params ---

export interface SearchParams {
  domain?: OdooDomain;
  context?: OdooContext;
  offset?: number;
  limit?: number;
  order?: string;
}

export interface ReadParams {
  ids: number[];
  fields?: string[];
  context?: OdooContext;
}

export interface SearchReadParams {
  domain?: OdooDomain;
  fields?: string[];
  context?: OdooContext;
  offset?: number;
  limit?: number;
  order?: string;
}

export interface SearchCountParams {
  domain?: OdooDomain;
  context?: OdooContext;
}

export interface CreateParams {
  values: Record<string, unknown>;
  context?: OdooContext;
}

export interface WriteParams {
  ids: number[];
  values: Record<string, unknown>;
  context?: OdooContext;
}

export interface UnlinkParams {
  ids: number[];
  context?: OdooContext;
}

export interface FieldsGetParams {
  fields?: string[];
  attributes?: string[];
  context?: OdooContext;
}

// --- Responses ---

export type OdooRecord = Record<string, unknown>;

export interface OdooFieldDefinition {
  type: string;
  string: string;
  required?: boolean;
  readonly?: boolean;
  help?: string;
  selection?: Array<[string, string]>;
  relation?: string;
  [attr: string]: unknown;
}

export type OdooFieldsGetResult = Record<string, OdooFieldDefinition>;

export interface OdooVersionInfo {
  server_version: string;
  server_version_info: number[];
  server_serie: string;
  protocol_version: number;
}

// --- Error response body from Odoo ---

export interface OdooErrorBody {
  name: string;
  message: string;
  arguments: unknown[];
  context: Record<string, unknown>;
  debug?: string;
}
