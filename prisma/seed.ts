import { PrismaClient, Role } from '@prisma/client';
import * as bcryptjs from 'bcryptjs';

const prisma = new PrismaClient();

async function main(): Promise<void> {
  console.log('🌱 Starting database seeding...');

  // ─────────────────────────────────────────────
  // Seed: Super Admin User
  // ─────────────────────────────────────────────
  const hashedPassword = await bcryptjs.hash('Admin@123456', 12);

  const superAdmin = await prisma.user.upsert({
    where: { email: 'superadmin@nestjs-template.com' },
    update: {},
    create: {
      email: 'superadmin@nestjs-template.com',
      password: hashedPassword,
      firstName: 'Super',
      lastName: 'Admin',
      role: Role.SUPER_ADMIN,
      isActive: true,
      isEmailVerified: true,
    },
  });

  console.log(`✅ Super Admin created: ${superAdmin.email}`);

  // ─────────────────────────────────────────────
  // Seed: Admin User
  // ─────────────────────────────────────────────
  const adminPassword = await bcryptjs.hash('Admin@123456', 12);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@nestjs-template.com' },
    update: {},
    create: {
      email: 'admin@nestjs-template.com',
      password: adminPassword,
      firstName: 'Admin',
      lastName: 'User',
      role: Role.ADMIN,
      isActive: true,
      isEmailVerified: true,
    },
  });

  console.log(`✅ Admin created: ${admin.email}`);

  console.log('🎉 Database seeding completed!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(() => {
    void prisma.$disconnect();
  });
