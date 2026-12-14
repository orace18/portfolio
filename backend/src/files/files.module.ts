import { Module } from '@nestjs/common';
import { FilesController } from './files.controller';
import { FilesService } from './files.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProjectImage } from '../database/entities/project-image.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ProjectImage])],
  controllers: [FilesController],
  providers: [FilesService],
})
export class FilesModule {}
