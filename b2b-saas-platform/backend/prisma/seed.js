const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function main() {
  console.log('Starting database seed...');

  // Create demo users
  const hashedPassword = await bcrypt.hash('password123', 10);

  const user1 = await prisma.user.upsert({
    where: { email: 'john@example.com' },
    update: {},
    create: {
      email: 'john@example.com',
      password: hashedPassword,
      firstName: 'John',
      lastName: 'Doe',
      emailVerified: true,
    },
  });

  const user2 = await prisma.user.upsert({
    where: { email: 'jane@example.com' },
    update: {},
    create: {
      email: 'jane@example.com',
      password: hashedPassword,
      firstName: 'Jane',
      lastName: 'Smith',
      emailVerified: true,
    },
  });

  console.log('Created users:', { user1, user2 });

  // Create demo organizations
  const org1 = await prisma.organization.upsert({
    where: { slug: 'acme-corp' },
    update: {},
    create: {
      name: 'Acme Corporation',
      slug: 'acme-corp',
      description: 'A demo organization',
      website: 'https://acme.example.com',
      ownerId: user1.id,
    },
  });

  console.log('Created organization:', org1);

  // Create memberships
  await prisma.membership.upsert({
    where: {
      userId_organizationId: {
        userId: user1.id,
        organizationId: org1.id,
      },
    },
    update: {},
    create: {
      userId: user1.id,
      organizationId: org1.id,
      role: 'OWNER',
      joinedAt: new Date(),
    },
  });

  await prisma.membership.upsert({
    where: {
      userId_organizationId: {
        userId: user2.id,
        organizationId: org1.id,
      },
    },
    update: {},
    create: {
      userId: user2.id,
      organizationId: org1.id,
      role: 'MEMBER',
      joinedAt: new Date(),
    },
  });

  console.log('Created memberships');

  // Create subscription
  const trialEndsAt = new Date();
  trialEndsAt.setDate(trialEndsAt.getDate() + 14); // 14 days trial

  await prisma.subscription.create({
    data: {
      organizationId: org1.id,
      plan: 'STARTER',
      status: 'TRIAL',
      trialEndsAt: trialEndsAt,
    },
  });

  console.log('Created subscription');
  console.log('Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
