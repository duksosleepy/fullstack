import { errorConversionMiddleware } from '../middlewares/errorConversionMiddleware.ts'
import perfMiddleware from '../middlewares/perfMiddleware.ts'
import { procedure } from '../trpc.ts'

/**
 * Public (unprotected) procedure
 * Can be called by anyone, no authentication required
 *
 * Includes:
 * - Performance monitoring
 * - Error conversion
 */
const publicProcedure = procedure.use(perfMiddleware).use(errorConversionMiddleware)

export default publicProcedure
