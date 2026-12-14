import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import {
  EstadoSolicitud,
  InternshipApplication,
} from '../entities/internship-application.entity';
import type { InternshipsRepository } from './internships.repository';

// Implementación concreta del contrato usando TypeORM
@Injectable()
export class TypeOrmInternshipsRepository implements InternshipsRepository {
  constructor(
    @InjectRepository(InternshipApplication)
    private readonly repo: Repository<InternshipApplication>,
  ) {}

  create(data: Partial<InternshipApplication>): Promise<InternshipApplication> {
    return this.repo.save(this.repo.create(data));
  }

  findAll(): Promise<InternshipApplication[]> {
    return this.repo.find({ order: { id: 'ASC' } });
  }

  findById(id: number): Promise<InternshipApplication | null> {
    return this.repo.findOne({ where: { id } });
  }

  findByMatricula(matricula: string): Promise<InternshipApplication[]> {
    return this.repo.find({ where: { matricula }, order: { id: 'ASC' } });
  }

  findActiveByMatricula(matricula: string): Promise<InternshipApplication | null> {
    return this.repo.findOne({
      where: {
        matricula,
        estado: In([EstadoSolicitud.PENDIENTE, EstadoSolicitud.APROBADA]),
      },
    });
  }

  async updateStatus(
    id: number,
    estado: EstadoSolicitud,
  ): Promise<InternshipApplication | null> {
    await this.repo.update(id, { estado });
    return this.findById(id);
  }
}
