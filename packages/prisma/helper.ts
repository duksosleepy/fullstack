export function getDatabaseUrl(): string {
  const url =
    process.env.DATABASE_URL ||
    process.env.POSTGRES_PRISMA_URL ||
    process.env.POSTGRES_URL;

  if (!url) {
    throw new Error('No database URL configured. Set DATABASE_URL in your environment.');
  }

  return url;
}

export function getDirectDatabaseUrl(): string {
  const url =
    process.env.DATABASE_DIRECT_URL ||
    process.env.POSTGRES_URL_NON_POOLING ||
    process.env.DATABASE_URL_UNPOOLED ||
    process.env.DATABASE_URL ||
    process.env.POSTGRES_URL;

  if (!url) {
    throw new Error('No direct database URL configured. Set DATABASE_DIRECT_URL in your environment.');
  }

  return url;
}

function buildConnectionString(prefix: string): string | undefined {
  const fullUrl =
    process.env[`${prefix}_URL`] ||
    (prefix === 'DATABASE' ? process.env.POSTGRES_PRISMA_URL || process.env.POSTGRES_URL : undefined);

  if (fullUrl) return fullUrl;

  const host = process.env[`${prefix}_HOST`];
  const user = process.env[`${prefix}_USERNAME`];
  const pass = process.env[`${prefix}_PASSWORD`];
  const name = process.env[`${prefix}_NAME`];

  if (host && user && pass && name) {
    const args = process.env[`${prefix}_ARGS`];
    return `postgresql://${user}:${pass}@${host}/${name}${args ? `?${args}` : ''}`;
  }

  return undefined;
}

export function getReadDatabaseUrl(): string {
  const url = buildConnectionString('READ_DATABASE') ?? buildConnectionString('DATABASE');

  if (!url) {
    throw new Error(
      'No read database URL configured. Set READ_DATABASE_URL (or READ_DATABASE_HOST/USERNAME/PASSWORD/NAME), or fall back to DATABASE_URL.',
    );
  }

  return url;
}

export function getDatabaseInfo() {
  const hasDirectUrl = !!(
    process.env.DATABASE_DIRECT_URL ||
    process.env.POSTGRES_URL_NON_POOLING ||
    process.env.DATABASE_URL_UNPOOLED
  );

  const pooledUrl =
    process.env.DATABASE_URL ||
    process.env.POSTGRES_PRISMA_URL ||
    process.env.POSTGRES_URL;

  const directUrl =
    process.env.DATABASE_DIRECT_URL ||
    process.env.POSTGRES_URL_NON_POOLING ||
    process.env.DATABASE_URL_UNPOOLED;

  return {
    isPgBouncer: !!pooledUrl && !!directUrl && pooledUrl !== directUrl,
    hasDirectUrl,
    hasPooledUrl: !!pooledUrl,
  };
}
