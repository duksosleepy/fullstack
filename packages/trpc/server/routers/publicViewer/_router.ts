import { router } from '../../trpc.ts'
import { authRouter } from './auth/_router.ts'

/**
 * Public viewer router
 * Contains all public (unauthenticated) routes
 */
export const publicViewerRouter = router({
  auth: authRouter,
})
