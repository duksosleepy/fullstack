import { PrismaPg } from '@prisma/adapter-pg';
import { Kysely, PostgresAdapter, PostgresIntrospector, PostgresQueryCompiler } from 'kysely';
import kyselyExtension from 'prisma-extension-kysely';

import { PrismaClient } from './generated/client.ts';
import { getDatabaseUrl } from './helper.ts';
import type { DB } from './types/kysely';
import { remember } from './utils/remember.ts';

const prismaBase = remember(
  'prisma',
  () =>
    new PrismaClient({
      adapter: new PrismaPg({ connectionString: getDatabaseUrl() }),
      transactionOptions: {
        maxWait: 5000,
        timeout: 10000,
      },
    }),
);

export const kyselyPrisma = remember('kyselyPrisma', () =>
  prismaBase.$extends(
    kyselyExtension({
      kysely: (driver) =>
        new Kysely<DB>({
          dialect: {
            createAdapter: () => new PostgresAdapter(),
            createDriver: () => driver,
            createIntrospector: (db) => new PostgresIntrospector(db),
            createQueryCompiler: () => new PostgresQueryCompiler(),
          },
        }),
    }),
  ),
);

export const prismaWithLogging = remember('prismaWithLogging', () => {
  const client = new PrismaClient({
    adapter: new PrismaPg({ connectionString: getDatabaseUrl() }),
    log: [{ emit: 'event', level: 'query' }],
  });

  client.$on('query', (e) => {
    const params = JSON.parse(e.params) as unknown[];
    const formatted = e.query.replace(/\$\d+/g, (match) => {
      const index = Number(match.replace('$', ''));
      return index > params.length ? match : String(params[index - 1]);
    });

    console.log('query:', e.query);
    console.log('params:', e.params);
    console.log('duration:', e.duration + 'ms');
    console.log('formatted:', formatted);
  });

  return client;
});

export const prismaWithReplicas = remember('prismaWithReplicas', () => {
  if (!process.env.INSIGHTS_DATABASE_URL) {
    return prismaBase;
  }

  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { readReplicas } = require('@prisma/extension-read-replicas');

  return prismaBase.$extends(
    readReplicas({ url: process.env.INSIGHTS_DATABASE_URL }),
  ) as unknown as typeof prismaBase;
});

export { prismaWithReplicas as prisma };

export { sql } from 'kysely';

type OmitPrismaClient = Omit<
  PrismaClient,
  '$connect' | '$disconnect' | '$on' | '$transaction' | '$use' | '$extends'
>;

export type { OmitPrismaClient as PrismaTransaction, PrismaClient };

export * from './generated/client.ts';
export { getDatabaseUrl, getDirectDatabaseUrl, getReadDatabaseUrl, getDatabaseInfo } from './helper.ts';
