import {
  EstadoSolicitud,
  InternshipApplication,
} from '../entities/internship-application.entity';

// Token de inyección de dependencias
export const INTERNSHIPS_REPOSITORY = 'INTERNSHIPS_REPOSITORY';

// Contrato de acceso a datos: el servicio depende de esto, no de TypeORM
export interface InternshipsRepository {
  create(data: Partial<InternshipApplication>): Promise<InternshipApplication>;
  findAll(): Promise<InternshipApplication[]>;
  findById(id: number): Promise<InternshipApplication | null>;
  findByMatricula(matricula: string): Promise<InternshipApplication[]>;
  findActiveByMatricula(matricula: string): Promise<InternshipApplication | null>;
  updateStatus(id: number, estado: EstadoSolicitud): Promise<InternshipApplication | null>;
}
