import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Project } from '../database/entities/project.entity';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { SEED_PROJECTS } from './seed-projects.data';

/** Fiches détaillées (Contexte / Stack / Rôle), dont TonDi corrigé en front-end Android : remplacées tant que l'ancien texte n'a pas été réécrit. */
const REFRESHED_SLUGS = ['gazfacile', 'kalltake', 'club-chretien-backend', 'tondi'];
const REFRESHED_MARKER = 'Contexte :';

@Injectable()
export class ProjectsService {
  constructor(@InjectRepository(Project) private readonly projectRepository: Repository<Project>) {}

  findVisible(): Promise<Project[]> {
    return this.projectRepository.find({ where: { visible: true }, order: { order: 'ASC' } });
  }

  findAll(): Promise<Project[]> {
    return this.projectRepository.find({ order: { order: 'ASC' } });
  }

  async findOne(id: string): Promise<Project> {
    const project = await this.projectRepository.findOneBy({ id });
    if (!project) {
      throw new NotFoundException('Projet introuvable.');
    }
    return project;
  }

  create(dto: CreateProjectDto): Promise<Project> {
    return this.projectRepository.save(this.projectRepository.create(dto));
  }

  async update(id: string, dto: UpdateProjectDto): Promise<Project> {
    const project = await this.projectRepository.findOneBy({ id });
    if (!project) {
      throw new NotFoundException('Projet introuvable.');
    }
    return this.projectRepository.save(Object.assign(project, dto));
  }

  async remove(id: string): Promise<void> {
    const result = await this.projectRepository.delete({ id });
    if (!result.affected) {
      throw new NotFoundException('Projet introuvable.');
    }
  }

  /** Ajoute les projets de départ absents (par slug), complète les liens GitHub manquants et met à jour les fiches détaillées. */
  async seedIfEmpty(): Promise<number> {
    const existing = await this.projectRepository.find();
    const bySlug = new Map(existing.map((project) => [project.slug, project]));

    const missing = SEED_PROJECTS.filter((seed) => !bySlug.has(seed.slug));
    if (missing.length > 0) {
      await this.projectRepository.save(missing.map((project) => this.projectRepository.create(project)));
    }

    let refreshed = 0;
    for (const seed of SEED_PROJECTS) {
      const current = bySlug.get(seed.slug);
      if (!current) {
        continue;
      }
      let changed = false;
      if (!current.links?.github && seed.links.github) {
        current.links = { ...current.links, github: seed.links.github };
        changed = true;
      }
      if (REFRESHED_SLUGS.includes(seed.slug) && !current.longDescription.startsWith(REFRESHED_MARKER)) {
        current.title = seed.title;
        current.shortDescription = seed.shortDescription;
        current.longDescription = seed.longDescription;
        current.stack = seed.stack;
        changed = true;
        refreshed++;
      }
      if (changed) {
        await this.projectRepository.save(current);
      }
    }
    return missing.length + refreshed;
  }
}
