import { router } from '../../trpc.ts'
import { usersRouter } from './users/_router.ts'
import { profilesRouter } from './profiles/_router.ts'
import { printOrdersRouter } from './print-orders/_router.ts'
import { pcbOrdersRouter } from './pcb-orders/_router.ts'

/**
 * Viewer router
 * Contains all authenticated user routes
 * Following Cal.com naming convention
 */
export const viewerRouter = router({
  users: usersRouter,
  profiles: profilesRouter,
  printOrders: printOrdersRouter,
  pcbOrders: pcbOrdersRouter,
})
