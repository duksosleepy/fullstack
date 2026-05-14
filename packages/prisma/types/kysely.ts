import type { ColumnType } from "kysely";
export type Generated<T> = T extends ColumnType<infer S, infer I, infer U>
  ? ColumnType<S, I | undefined, U>
  : ColumnType<T, T | undefined, T>;
export type Timestamp = ColumnType<Date, Date | string, Date | string>;

export const ProjectRole = {
    OWNER: "OWNER",
    ADMIN: "ADMIN",
    EDITOR: "EDITOR",
    VIEWER: "VIEWER"
} as const;
export type ProjectRole = (typeof ProjectRole)[keyof typeof ProjectRole];
export const TeamRole = {
    LEAD: "LEAD",
    MEMBER: "MEMBER"
} as const;
export type TeamRole = (typeof TeamRole)[keyof typeof TeamRole];
export type ApiKey = {
    id: string;
    name: string;
    userId: string;
    keyHash: string;
    keyPrefix: string;
    lastUsedAt: Timestamp | null;
    expiresAt: Timestamp | null;
    createdAt: Generated<Timestamp>;
    updatedAt: Timestamp;
};
export type AuditLog = {
    id: string;
    userId: string | null;
    action: string;
    resource: string;
    resourceId: string | null;
    /**
     * [AuditLogMetadata]
     */
    metadata: unknown | null;
    ipAddress: string | null;
    userAgent: string | null;
    success: Generated<boolean>;
    error: string | null;
    timestamp: Generated<Timestamp>;
};
export type IpRateLimit = {
    id: string;
    ipAddress: string;
    readLimit: Generated<number>;
    writeLimit: Generated<number>;
    apiLimit: Generated<number>;
    requestCount: Generated<number>;
    lastRequestAt: Generated<Timestamp>;
    windowResetAt: Generated<Timestamp>;
    consecutiveHits: Generated<number>;
    isBlocked: Generated<boolean>;
    blockedUntil: Timestamp | null;
    blockedReason: string | null;
    createdAt: Generated<Timestamp>;
    updatedAt: Timestamp;
};
export type OAuthAccount = {
    id: string;
    userId: string;
    provider: string;
    providerUserId: string;
    accessToken: string | null;
    refreshToken: string | null;
    expiresAt: Timestamp | null;
    providerEmail: string | null;
    providerName: string | null;
    providerAvatar: string | null;
    createdAt: Generated<Timestamp>;
    updatedAt: Timestamp;
};
export type PcbOrder = {
    id: string;
    userId: string;
    fileName: string;
    filePath: string;
    fileSize: string | null;
    boardWidth: string | null;
    boardHeight: string | null;
    layers: Generated<number>;
    quantity: Generated<number>;
    thickness: Generated<string>;
    color: Generated<string>;
    surfaceFinish: Generated<string>;
    copperWeight: Generated<string>;
    minTrace: Generated<string>;
    estimatedPrice: string | null;
    notes: string | null;
    status: Generated<string>;
    createdAt: Generated<Timestamp>;
    updatedAt: Timestamp;
};
export type PrintOrder = {
    id: string;
    userId: string;
    fileName: string;
    filePath: string;
    fileSize: string | null;
    material: Generated<string>;
    color: Generated<string>;
    infill: Generated<number>;
    quality: Generated<string>;
    quantity: Generated<number>;
    dimensionsX: string | null;
    dimensionsY: string | null;
    dimensionsZ: string | null;
    estimatedPrice: string | null;
    notes: string | null;
    status: Generated<string>;
    createdAt: Generated<Timestamp>;
    updatedAt: Timestamp;
};
export type Profile = {
    id: string;
    userId: string;
    fullName: string | null;
    phone: string | null;
    addressLine1: string | null;
    addressLine2: string | null;
    ward: string | null;
    district: string | null;
    city: string | null;
    province: string | null;
    postalCode: string | null;
    country: string | null;
    companyName: string | null;
    taxCode: string | null;
    createdAt: Generated<Timestamp>;
    updatedAt: Timestamp;
};
export type Project = {
    id: string;
    name: string;
    slug: string;
    description: string | null;
    ownerId: string;
    isPublic: Generated<boolean>;
    createdAt: Generated<Timestamp>;
    updatedAt: Timestamp;
};
export type ProjectMember = {
    id: string;
    projectId: string;
    userId: string;
    role: Generated<ProjectRole>;
    createdAt: Generated<Timestamp>;
    updatedAt: Timestamp;
};
export type Session = {
    id: string;
    userId: string;
    token: string;
    expiresAt: Timestamp;
    ipAddress: string | null;
    userAgent: string | null;
    createdAt: Generated<Timestamp>;
    updatedAt: Timestamp;
};
export type Team = {
    id: string;
    name: string;
    slug: string;
    description: string | null;
    projectId: string;
    createdAt: Generated<Timestamp>;
    updatedAt: Timestamp;
};
export type TeamMember = {
    id: string;
    teamId: string;
    userId: string;
    role: Generated<TeamRole>;
    createdAt: Generated<Timestamp>;
    updatedAt: Timestamp;
};
export type User = {
    id: string;
    email: string;
    username: string;
    emailVerified: Generated<boolean>;
    passwordHash: string | null;
    firstName: string | null;
    lastName: string | null;
    avatarUrl: string | null;
    /**
     * [UserMetadata]
     */
    metadata: unknown | null;
    createdAt: Generated<Timestamp>;
    updatedAt: Timestamp;
};
export type UserRateLimit = {
    id: string;
    userId: string;
    readLimit: Generated<number>;
    writeLimit: Generated<number>;
    apiLimit: Generated<number>;
    requestCount: Generated<number>;
    lastRequestAt: Generated<Timestamp>;
    windowResetAt: Generated<Timestamp>;
    consecutiveHits: Generated<number>;
    createdAt: Generated<Timestamp>;
    updatedAt: Timestamp;
};
export type DB = {
    ApiKey: ApiKey;
    AuditLog: AuditLog;
    IpRateLimit: IpRateLimit;
    OAuthAccount: OAuthAccount;
    PcbOrder: PcbOrder;
    PrintOrder: PrintOrder;
    Profile: Profile;
    Project: Project;
    ProjectMember: ProjectMember;
    Session: Session;
    Team: Team;
    TeamMember: TeamMember;
    User: User;
    UserRateLimit: UserRateLimit;
};
