import { router } from '../trpc.ts'
import { viewerRouter } from './viewer/_router.ts'
import { publicViewerRouter } from './publicViewer/_router.ts'

/**
 * Main application router
 * Combines all sub-routers following Cal.com architecture
 *
 * Structure:
 * - publicViewer: Public routes (auth, etc.)
 * - viewer: Authenticated user routes
 */
export const appRouter = router({
  publicViewer: publicViewerRouter,
  viewer: viewerRouter,
})

export type AppRouter = typeof appRouter
