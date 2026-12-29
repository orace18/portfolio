import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProjectImage } from '../database/entities/project-image.entity';

export const MAX_COVER_IMAGE_BYTES = 10 * 1024 * 1024;
export const ALLOWED_COVER_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

@Injectable()
export class FilesService {
  constructor(@InjectRepository(ProjectImage) private readonly images: Repository<ProjectImage>) {}

  async uploadCoverImage(file: Express.Multer.File): Promise<string> {
    const image = await this.images.save(this.images.create({
      originalName: file.originalname,
      contentType: file.mimetype,
      data: file.buffer,
    }));
    return image.id;
  }

  async findImage(id: string): Promise<ProjectImage> {
    const image = await this.images.findOneBy({ id });
    if (!image) {
      throw new NotFoundException('Image introuvable.');
    }
    return image;
  }
}
