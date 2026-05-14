import type { ContextInner } from '../../../createContextInner.ts'

interface GetStatsHandlerOptions {
  ctx: ContextInner & { userId: string }
}

export async function getStatsHandler({ ctx }: GetStatsHandlerOptions) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const db = ctx.kyselyPrisma.$kysely as any;
  const stats = await db
    .selectFrom('Project')
    .select((eb: any) => [
      eb.fn.count('id').as('totalProjects'),
      eb.fn.count('id').filterWhere('Project.userId', '=', ctx.userId).as('ownedProjects'),
    ])
    .where((eb: any) =>
      eb.or([
        eb('Project.userId', '=', ctx.userId),
        eb.exists(
          eb
            .selectFrom('ProjectMember')
            .whereRef('ProjectMember.projectId', '=', 'Project.id')
            .where('ProjectMember.userId', '=', ctx.userId),
        ),
      ]),
    )
    .executeTakeFirst() as { totalProjects: number; ownedProjects: number } | undefined

  return stats ?? { totalProjects: 0, ownedProjects: 0 }
}
