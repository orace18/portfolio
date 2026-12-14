import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { ProjectsModule } from './projects/projects.module';
import { FilesModule } from './files/files.module';
import { AdminUser } from './database/entities/admin-user.entity';
import { Project } from './database/entities/project.entity';
import { ProjectImage } from './database/entities/project-image.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      // Neon CLI writes the local DATABASE_URL to the repository root.
      envFilePath: ['../.env.local', '.env'],
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const url = config.getOrThrow<string>('DATABASE_URL');
        const neonConnection = new URL(url).hostname.endsWith('.neon.tech');

        return {
          type: 'postgres' as const,
          url,
          entities: [AdminUser, Project, ProjectImage],
          synchronize: config.get<string>('TYPEORM_SYNCHRONIZE') !== 'false',
          ssl:
            neonConnection || config.get<string>('DATABASE_SSL') === 'true'
              ? { rejectUnauthorized: false }
              : false,
        };
      },
    }),
    AuthModule,
    ProjectsModule,
    FilesModule,
  ],
})
export class AppModule {}
