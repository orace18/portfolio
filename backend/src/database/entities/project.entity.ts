import { randomUUID } from 'node:crypto';
import { BeforeInsert, Column, CreateDateColumn, Entity, Index, PrimaryColumn, UpdateDateColumn } from 'typeorm';

export interface ProjectLinks {
  playStore?: string;
  github?: string;
  live?: string;
}

@Entity({ name: 'projects' })
export class Project {
  @PrimaryColumn({ type: 'varchar', length: 64 })
  id!: string;

  @Column({ type: 'varchar', length: 180 })
  title!: string;

  @Index({ unique: true })
  @Column({ type: 'varchar', length: 180 })
  slug!: string;

  @Column({ type: 'varchar', length: 200 })
  shortDescription!: string;

  @Column({ type: 'text' })
  longDescription!: string;

  @Column({ type: 'jsonb', default: () => "'[]'::jsonb" })
  stack!: string[];

  @Column({ type: 'jsonb', default: () => "'{}'::jsonb" })
  links!: ProjectLinks;

  @Column({ type: 'varchar', length: 64, default: '' })
  coverImage!: string;

  @Column({ type: 'boolean', default: true })
  visible!: boolean;

  @Column({ type: 'integer', default: 0 })
  order!: number;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt!: Date;

  @BeforeInsert()
  assignId(): void {
    this.id ??= randomUUID();
  }
}
