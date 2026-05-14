/**
 * Audit logging helper
 * Following Documenso's comprehensive audit logging pattern
 */

import type { PrismaClient } from '@makersaigon/prisma'
import type { AuditLogMetadata } from '@makersaigon/prisma/types'

export interface CreateAuditLogOptions {
  prisma: PrismaClient
  userId?: string
  action: string
  resource: string
  resourceId?: string
  success?: boolean
  error?: string
  metadata?: AuditLogMetadata
  ipAddress?: string
  userAgent?: string
}

/**
 * Create an audit log entry
 * Use this to track all important actions in the system
 *
 * @example
 * await createAuditLog({
 *   prisma: ctx.prisma,
 *   userId: ctx.userId,
 *   action: 'user.profile.updated',
 *   resource: 'user',
 *   resourceId: ctx.userId,
 *   success: true,
 *   metadata: {
 *     changes: [
 *       { field: 'firstName', oldValue: 'John', newValue: 'Jane' }
 *     ]
 *   },
 *   ipAddress: ctx.metadata.ipAddress,
 *   userAgent: ctx.metadata.userAgent
 * })
 */
export async function createAuditLog(options: CreateAuditLogOptions) {
  const {
    prisma,
    userId,
    action,
    resource,
    resourceId,
    success = true,
    error,
    metadata,
    ipAddress,
    userAgent,
  } = options

  return await prisma.auditLog.create({
    data: {
      userId,
      action,
      resource,
      resourceId,
      success,
      error,
      metadata: metadata as any,
      ipAddress,
      userAgent,
    },
  })
}

/**
 * Predefined audit actions for consistency
 */
export const AuditActions = {
  // User actions
  USER_CREATED: 'user.created',
  USER_UPDATED: 'user.updated',
  USER_DELETED: 'user.deleted',
  USER_LOGIN: 'user.login',
  USER_LOGOUT: 'user.logout',
  USER_PASSWORD_CHANGED: 'user.password.changed',

  // Profile actions
  PROFILE_UPDATED: 'profile.updated',

  // Order actions
  PRINT_ORDER_CREATED: 'print_order.created',
  PRINT_ORDER_UPDATED: 'print_order.updated',
  PRINT_ORDER_DELETED: 'print_order.deleted',
  PCB_ORDER_CREATED: 'pcb_order.created',
  PCB_ORDER_UPDATED: 'pcb_order.updated',
  PCB_ORDER_DELETED: 'pcb_order.deleted',

  // Project actions
  PROJECT_CREATED: 'project.created',
  PROJECT_UPDATED: 'project.updated',
  PROJECT_DELETED: 'project.deleted',

  // API actions
  API_KEY_CREATED: 'api_key.created',
  API_KEY_USED: 'api_key.used',
  API_KEY_DELETED: 'api_key.deleted',
} as const

/**
 * Resource types for consistency
 */
export const AuditResources = {
  USER: 'user',
  PROFILE: 'profile',
  PRINT_ORDER: 'print_order',
  PCB_ORDER: 'pcb_order',
  PROJECT: 'project',
  TEAM: 'team',
  API_KEY: 'api_key',
  SESSION: 'session',
} as const
