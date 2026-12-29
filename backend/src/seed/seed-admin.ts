import * as dotenv from 'dotenv';
import * as bcrypt from 'bcrypt';
import { DataSource } from 'typeorm';
import { AdminUser } from '../database/entities/admin-user.entity';
import { Project } from '../database/entities/project.entity';
import { ProjectImage } from '../database/entities/project-image.entity';

async function run(): Promise<void> {
  dotenv.config({ path: ['../.env.local', '.env'] });
  const uri = process.env.DATABASE_URL;
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!uri || !email || !password) {
    console.error('DATABASE_URL, ADMIN_EMAIL et ADMIN_PASSWORD doivent être définis dans backend/.env');
    process.exit(1);
  }

  const database = new DataSource({
    type: 'postgres',
    url: uri,
    entities: [AdminUser, Project, ProjectImage],
    synchronize: process.env.TYPEORM_SYNCHRONIZE !== 'false',
    ssl:
      new URL(uri).hostname.endsWith('.neon.tech') || process.env.DATABASE_SSL === 'true'
        ? { rejectUnauthorized: false }
        : false,
  });
  await database.initialize();

  const emailAddress = email.toLowerCase().trim();
  const users = database.getRepository(AdminUser);
  const user = await users.findOneBy({ email: emailAddress });
  const passwordHash = await bcrypt.hash(password, 10);
  await users.save(users.create({ ...user, email: emailAddress, passwordHash }));

  console.log(`Compte admin prêt : ${email}`);
  await database.destroy();
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
