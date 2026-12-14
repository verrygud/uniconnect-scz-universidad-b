import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, MoreThanOrEqual, Repository } from 'typeorm';
import { EstadoEstudiante, Student } from '../entities/student.entity';
import type { StudentsRepository } from './students.repository';

// Implementación concreta del contrato usando TypeORM + PostgreSQL
@Injectable()
export class TypeOrmStudentsRepository implements StudentsRepository {
  constructor(
    @InjectRepository(Student)
    private readonly repo: Repository<Student>,
  ) {}

  findAll(): Promise<Student[]> {
    return this.repo.find({ order: { id: 'ASC' } });
  }

  findById(id: number): Promise<Student | null> {
    return this.repo.findOne({ where: { id } });
  }

  // Sin distinguir mayúsculas: "ua-2026-001" encuentra "UA-2026-001"
  findByMatricula(matricula: string): Promise<Student | null> {
    return this.repo.findOne({ where: { matricula: ILike(matricula.trim()) } });
  }

  findBySemestre(semestre: number): Promise<Student[]> {
    return this.repo.find({ where: { semestre }, order: { id: 'ASC' } });
  }

  findByEstado(estado: EstadoEstudiante): Promise<Student[]> {
    return this.repo.find({ where: { estado }, order: { id: 'ASC' } });
  }

  findByPromedioMinimo(minimo: number): Promise<Student[]> {
    return this.repo.find({
      where: { promedio: MoreThanOrEqual(minimo) },
      order: { promedio: 'DESC' },
    });
  }

  create(data: Omit<Student, 'id'>): Promise<Student> {
    return this.repo.save(this.repo.create(data));
  }
}
