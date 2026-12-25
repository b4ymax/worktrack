import 'dotenv/config';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '../src/generated/prisma/client.ts';
import { UserRole } from '../src/generated/prisma/enums.ts';
import { hash} from 'bcrypt';

const databaseUrl = new URL(process.env.DATABASE_URL);

const adapter = new PrismaMariaDb({
  host: databaseUrl.hostname,
  port: Number(databaseUrl.port || 3306),
  user: decodeURIComponent(databaseUrl.username),
  password: decodeURIComponent(databaseUrl.password),
  database: databaseUrl.pathname.slice(1),
  connectionLimit: 5,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  const email = process.env.HR_EMAIL;
  const password = process.env.HR_PASSWORD;

  if (!email || !password) {
    throw new Error('HR_EMAIL and HR_PASSWORD must be configured.');
  }

  const passwordHash = await hash(password, 10);

  await prisma.user.upsert({
    where: { email },
    update: {
      passwordHash,
      role: UserRole.HR,
      employeeId: null,
    },
    create: {
      email,
      passwordHash,
      role: UserRole.HR,
    },
  });
}

main()
  .catch((error) => {
    console.error('Failed to seed HR account:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
