import { kyselyPrisma, prisma } from '@makersaigon/prisma';
import type { Session, User } from '@makersaigon/prisma';
import type { Logger } from '@makersaigon/lib/logger';
import { randomBytes } from 'node:crypto';
import { logger as baseLogger } from '@makersaigon/lib/logger';
import type { ApiRequestMetadata } from '@makersaigon/lib/types';

export type CreateInnerContextOptions = {
  session?: Session | null;
  user?: Pick<User, 'id' | 'email' | 'username' | 'firstName' | 'lastName' | 'avatarUrl'> | null;
  token?: string | null;
  logger?: Logger;
  metadata?: Partial<ApiRequestMetadata>;
};

export async function createContextInner(opts: CreateInnerContextOptions = {}) {
  const requestId = `req_${randomBytes(8).toString('hex')}`;
  const logger = opts.logger || baseLogger.child({
    requestId,
    userId: opts.user?.id,
  });

  const metadata: Partial<ApiRequestMetadata> = {
    ...opts.metadata,
    auth: opts.metadata?.auth || null,
    source: opts.metadata?.source || 'web',
  };

  return {
    // Prisma client (write + read via replica extension)
    prisma,
    // Kysely for complex queries — access as kyselyPrisma.$kysely
    kyselyPrisma,

    // Auth
    session: opts.session ?? null,
    user: opts.user ?? null,
    token: opts.token ?? null,

    // Logging & metadata
    logger,
    metadata,
  };
}

export type ContextInner = Awaited<ReturnType<typeof createContextInner>>;
