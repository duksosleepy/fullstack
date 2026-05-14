import { errorConversionMiddleware } from '../middlewares/errorConversionMiddleware.ts'
import perfMiddleware from '../middlewares/perfMiddleware.ts'
import { isAuthed, isAdminMiddleware } from '../middlewares/sessionMiddleware.ts'
import { procedure } from '../trpc.ts'
import publicProcedure from './publicProcedure.ts'

/**
 * Protected procedure - requires authentication
 * Throws UNAUTHORIZED error if user is not authenticated
 *
 * Middleware chain:
 * 1. Performance monitoring
 * 2. Error conversion
 * 3. Session validation
 */
const authedProcedure = procedure
  .use(perfMiddleware)
  .use(errorConversionMiddleware)
  .use(isAuthed)

/**
 * Admin-only procedure
 * Requires user to have admin role
 */
export const authedAdminProcedure = publicProcedure.use(isAdminMiddleware)

export default authedProcedure
