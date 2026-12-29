import * as dotenv from 'dotenv';
import { Binary, MongoClient, ObjectId } from 'mongodb';
import { DataSource } from 'typeorm';
import { AdminUser } from '../database/entities/admin-user.entity';
import { Project, ProjectLinks } from '../database/entities/project.entity';
import { ProjectImage } from '../database/entities/project-image.entity';

interface MongoProject {
  _id: ObjectId;
  title: string;
  slug: string;
  shortDescription: string;
  longDescription: string;
  stack?: string[];
  links?: ProjectLinks;
  coverImage?: string;
  visible?: boolean;
  order?: number;
  createdAt?: Date;
  updatedAt?: Date;
}

interface MongoUser {
  _id: ObjectId;
  email: string;
  passwordHash: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface MongoGridFile {
  _id: ObjectId;
  filename: string;
  contentType?: string;
  metadata?: { contentType?: string };
  uploadDate?: Date;
}

interface MongoGridChunk {
  files_id: ObjectId;
  n: number;
  data: Buffer | Binary;
}

function chunkBuffer(value: Buffer | Binary): Buffer {
  return Buffer.isBuffer(value) ? value : Buffer.from(value.value());
}

async function run(): Promise<void> {
  dotenv.config({ path: ['../.env.local', '.env'] });
  const mongoUri = process.env.MONGODB_MIGRATION_URI;
  const postgresUrl = process.env.DATABASE_URL;
  if (!mongoUri || !postgresUrl) {
    throw new Error('MONGODB_MIGRATION_URI et DATABASE_URL doivent être définis dans backend/.env.');
  }

  const postgres = new DataSource({
    type: 'postgres',
    url: postgresUrl,
    entities: [AdminUser, Project, ProjectImage],
    synchronize: process.env.TYPEORM_SYNCHRONIZE !== 'false',
    ssl:
      new URL(postgresUrl).hostname.endsWith('.neon.tech') || process.env.DATABASE_SSL === 'true'
        ? { rejectUnauthorized: false }
        : false,
  });
  const mongo = new MongoClient(mongoUri);

  await Promise.all([postgres.initialize(), mongo.connect()]);
  try {
    const mongoDb = mongo.db();
    const projects = await mongoDb.collection<MongoProject>('projects').find().toArray();
    const users = await mongoDb.collection<MongoUser>('users').find().toArray();
    const files = await mongoDb.collection<MongoGridFile>('covers.files').find().toArray();

    const projectRepo = postgres.getRepository(Project);
    for (const source of projects) {
      await projectRepo.save(projectRepo.create({
        id: source._id.toString(),
        title: source.title,
        slug: source.slug,
        shortDescription: source.shortDescription,
        longDescription: source.longDescription,
        stack: source.stack ?? [],
        links: source.links ?? {},
        coverImage: source.coverImage ?? '',
        visible: source.visible ?? true,
        order: source.order ?? 0,
        createdAt: source.createdAt,
        updatedAt: source.updatedAt,
      }));
    }

    const userRepo = postgres.getRepository(AdminUser);
    for (const source of users) {
      await userRepo.save(userRepo.create({
        id: source._id.toString(),
        email: source.email,
        passwordHash: source.passwordHash,
        createdAt: source.createdAt,
        updatedAt: source.updatedAt,
      }));
    }

    const imageRepo = postgres.getRepository(ProjectImage);
    const chunks = mongoDb.collection<MongoGridChunk>('covers.chunks');
    for (const file of files) {
      const fileChunks = await chunks.find({ files_id: file._id }).sort({ n: 1 }).toArray();
      await imageRepo.save(imageRepo.create({
        id: file._id.toString(),
        originalName: file.filename,
        contentType: file.contentType ?? file.metadata?.contentType ?? 'application/octet-stream',
        data: Buffer.concat(fileChunks.map((chunk) => chunkBuffer(chunk.data))),
        createdAt: file.uploadDate,
      }));
    }

    console.log(`Migration terminée : ${projects.length} projets, ${users.length} comptes et ${files.length} images.`);
  } finally {
    await Promise.all([postgres.destroy(), mongo.close()]);
  }
}

run().catch((error: unknown) => {
  console.error('Échec de la migration MongoDB vers PostgreSQL.');
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
