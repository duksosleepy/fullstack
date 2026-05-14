import { DeduplicateJoinsPlugin, Kysely, ParseJSONResultsPlugin, PostgresDialect } from 'kysely';
import { Pool } from 'pg';

import { getReadDatabaseUrl } from '@makersaigon/prisma';
import type { DB } from '@makersaigon/prisma/types/kysely';

export class KyselyReadService {
  public readonly kysely: Kysely<DB>;
  private readonly pool: Pool;

  constructor() {
    this.pool = new Pool({ connectionString: getReadDatabaseUrl() });
    this.kysely = new Kysely<DB>({
      dialect: new PostgresDialect({ pool: this.pool }),
      plugins: [new ParseJSONResultsPlugin(), new DeduplicateJoinsPlugin()],
    });
  }

  async destroy(): Promise<void> {
    await this.kysely.destroy();
  }
}

export const kyselyRead = new KyselyReadService();
