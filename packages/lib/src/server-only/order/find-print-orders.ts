import type { kyselyPrisma as KyselyPrisma, PrismaClient } from '@makersaigon/prisma';
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import type { sql as SqlType } from '@makersaigon/prisma';

export interface FindPrintOrdersOptions {
  userId: string;
  prisma: PrismaClient;
  kyselyPrisma?: typeof KyselyPrisma;
  page?: number;
  perPage?: number;
  status?: string;
  orderBy?: {
    column: 'createdAt' | 'updatedAt';
    direction: 'asc' | 'desc';
  };
}

export interface FindPrintOrdersResponse {
  data: {
    id: string;
    userId: string;
    fileName: string;
    filePath: string;
    status: string;
    createdAt: Date;
    updatedAt: Date;
    [key: string]: unknown;
  }[];
  totalCount: number;
  page: number;
  perPage: number;
  totalPages: number;
}

/**
 * Find print orders with windowed count (avoids separate COUNT query).
 * Falls back to Prisma if kyselyPrisma is not provided.
 */
export async function findPrintOrders(
  options: FindPrintOrdersOptions,
): Promise<FindPrintOrdersResponse> {
  const {
    userId,
    prisma,
    kyselyPrisma,
    page = 1,
    perPage = 10,
    status,
    orderBy = { column: 'createdAt', direction: 'desc' },
  } = options;

  const skip = (page - 1) * perPage;

  if (kyselyPrisma) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const db = (kyselyPrisma.$kysely as any);
    const rows = await db
      .selectFrom('PrintOrder')
      .selectAll()
      .select((eb: any) => eb.fn.count('id').over().as('_total_count'))
      .where('userId', '=', userId)
      .$if(!!status, (qb: any) => qb.where('status', '=', status!))
      .orderBy(orderBy.column, orderBy.direction)
      .limit(perPage)
      .offset(skip)
      .execute() as FindPrintOrdersResponse['data'] & { _total_count: string }[];

    const totalCount = rows.length > 0 ? Number(rows[0]._total_count) : 0;

    return {
      data: rows,
      totalCount,
      page,
      perPage,
      totalPages: Math.ceil(totalCount / perPage),
    };
  }

  // Prisma fallback
  const where = { userId, ...(status && { status }) };
  const [orders, totalCount] = await Promise.all([
    prisma.printOrder.findMany({
      where,
      orderBy: { [orderBy.column]: orderBy.direction },
      skip,
      take: perPage,
    }),
    prisma.printOrder.count({ where }),
  ]);

  return {
    data: orders as FindPrintOrdersResponse['data'],
    totalCount,
    page,
    perPage,
    totalPages: Math.ceil(totalCount / perPage),
  };
}
