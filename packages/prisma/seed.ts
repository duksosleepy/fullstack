import "dotenv/config";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "./generated/client";
import { hash } from "bcrypt";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Start seeding...\n");

  // Hash password for test users
  const passwordHash = await hash("password123", 10);

  // Create test users with password
  const testUser = await prisma.user.upsert({
    where: { email: "test@makersaigon.com" },
    update: {},
    create: {
      email: "test@makersaigon.com",
      username: "testuser",
      emailVerified: true,
      passwordHash,
      firstName: "Test",
      lastName: "User",
    },
  });

  const adminUser = await prisma.user.upsert({
    where: { email: "admin@makersaigon.com" },
    update: {},
    create: {
      email: "admin@makersaigon.com",
      username: "admin",
      emailVerified: true,
      passwordHash,
      firstName: "Admin",
      lastName: "User",
    },
  });

  // Create OAuth-only user (no password)
  const oauthUser = await prisma.user.upsert({
    where: { email: "oauth@makersaigon.com" },
    update: {},
    create: {
      email: "oauth@makersaigon.com",
      username: "oauthuser",
      emailVerified: true,
      firstName: "OAuth",
      lastName: "User",
      oauthAccounts: {
        create: {
          provider: "github",
          providerUserId: "github_12345",
          providerEmail: "oauth@makersaigon.com",
          providerName: "OAuth User",
        },
      },
    },
  });

  console.log("✅ Created users:");
  console.log(`   - ${testUser.email} (password auth)`);
  console.log(`   - ${adminUser.email} (password auth)`);
  console.log(`   - ${oauthUser.email} (OAuth only)`);

  // Create test projects
  const project1 = await prisma.project.create({
    data: {
      name: "My First Project",
      slug: "my-first-project",
      description: "A sample project for testing",
      ownerId: testUser.id,
      isPublic: false,
    },
  });

  const project2 = await prisma.project.create({
    data: {
      name: "Public Demo",
      slug: "public-demo",
      description: "A public demo project",
      ownerId: adminUser.id,
      isPublic: true,
    },
  });

  console.log("\n✅ Created projects:");
  console.log(`   - ${project1.slug}`);
  console.log(`   - ${project2.slug}`);

  // Add project members
  await prisma.projectMember.create({
    data: {
      projectId: project1.id,
      userId: adminUser.id,
      role: "ADMIN",
    },
  });

  await prisma.projectMember.create({
    data: {
      projectId: project2.id,
      userId: testUser.id,
      role: "EDITOR",
    },
  });

  console.log("\n✅ Added project members");

  // Create teams within project
  const team1 = await prisma.team.create({
    data: {
      name: "Backend Team",
      slug: "backend",
      description: "Backend development team",
      projectId: project1.id,
      members: {
        create: [
          {
            userId: testUser.id,
            role: "LEAD",
          },
          {
            userId: adminUser.id,
            role: "MEMBER",
          },
        ],
      },
    },
  });

  const team2 = await prisma.team.create({
    data: {
      name: "Frontend Team",
      slug: "frontend",
      description: "Frontend development team",
      projectId: project1.id,
      members: {
        create: [
          {
            userId: adminUser.id,
            role: "LEAD",
          },
        ],
      },
    },
  });

  console.log("\n✅ Created teams:");
  console.log(`   - ${team1.name} (${team1.slug})`);
  console.log(`   - ${team2.name} (${team2.slug})`);

  // Create API keys
  const apiKeyHash = await hash("mk_test_" + Date.now(), 10);
  await prisma.apiKey.create({
    data: {
      name: "Test API Key",
      userId: testUser.id,
      keyHash: apiKeyHash,
      keyPrefix: "mk_test",
    },
  });

  console.log("\n✅ Created API key");

  // Create rate limits for users
  await prisma.userRateLimit.create({
    data: {
      userId: testUser.id,
      readLimit: 600,
      writeLimit: 200,
      apiLimit: 100,
    },
  });

  await prisma.userRateLimit.create({
    data: {
      userId: adminUser.id,
      readLimit: 1000,
      writeLimit: 500,
      apiLimit: 300,
    },
  });

  // Create IP rate limit example
  await prisma.ipRateLimit.create({
    data: {
      ipAddress: "127.0.0.1",
      readLimit: 300,
      writeLimit: 100,
      apiLimit: 50,
    },
  });

  console.log("\n✅ Created rate limits (user and IP)");

  // Create audit logs
  await prisma.auditLog.createMany({
    data: [
      {
        userId: testUser.id,
        action: "user.created",
        resource: "user",
        resourceId: testUser.id,
        success: true,
        metadata: { method: "seed" },
      },
      {
        userId: testUser.id,
        action: "project.created",
        resource: "project",
        resourceId: project1.id,
        success: true,
        metadata: { projectName: project1.name },
      },
      {
        userId: adminUser.id,
        action: "team.created",
        resource: "team",
        resourceId: team1.id,
        success: true,
        metadata: { teamName: team1.name },
      },
    ],
  });

  console.log("\n✅ Created audit logs");

  console.log("\n🎉 Seeding finished successfully!");
  console.log("\n📝 Test Credentials:");
  console.log("   Email: test@makersaigon.com");
  console.log("   Password: password123");
  console.log("\n   Email: admin@makersaigon.com");
  console.log("   Password: password123");
  console.log("\n   Email: oauth@makersaigon.com (OAuth only)");
}

main()
  .then(async () => {
    await prisma.$disconnect();
    await pool.end();
  })
  .catch(async (e) => {
    console.error("❌ Seeding failed:", e);
    await prisma.$disconnect();
    await pool.end();
    process.exit(1);
  });
