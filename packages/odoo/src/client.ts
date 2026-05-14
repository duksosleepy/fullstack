import type { OdooConfig, OdooErrorBody, OdooRequestBody } from './types.ts';

export class OdooError extends Error {
  readonly status: number;
  readonly body: OdooErrorBody;

  constructor(status: number, body: OdooErrorBody) {
    super(body.message);
    this.name = 'OdooError';
    this.status = status;
    this.body = body;
  }
}

export class OdooClient {
  private readonly baseUrl: string;
  private readonly headers: Record<string, string>;
  private readonly defaultContext: Record<string, unknown>;

  constructor(config: OdooConfig) {
    this.baseUrl = `${config.baseUrl.replace(/\/$/, '')}/json/2`;
    this.defaultContext = config.defaultContext ?? {};
    this.headers = {
      'Authorization': `bearer ${config.apiKey}`,
      'Content-Type': 'application/json; charset=utf-8',
      'User-Agent': 'makersaigon-odoo-client/1.0',
      ...(config.database ? { 'X-Odoo-Database': config.database } : {}),
    };
  }

  async call<T>(model: string, method: string, body: OdooRequestBody = {}): Promise<T> {
    const url = `${this.baseUrl}/${model}/${method}`;

    const payload: OdooRequestBody = {
      ...body,
      context: { ...this.defaultContext, ...body.context },
    };

    const res = await fetch(url, {
      method: 'POST',
      headers: this.headers,
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errorBody = await res.json().catch(() => ({
        name: 'UnknownError',
        message: res.statusText,
        arguments: [],
        context: {},
      })) as OdooErrorBody;
      throw new OdooError(res.status, errorBody);
    }

    return res.json() as Promise<T>;
  }
}
