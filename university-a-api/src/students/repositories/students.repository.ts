import { EstadoEstudiante, Student } from '../entities/student.entity';

// Token de inyección de dependencias
export const STUDENTS_REPOSITORY = 'STUDENTS_REPOSITORY';

// Contrato de acceso a datos de estudiantes: el service depende de esto, no de TypeORM
export interface StudentsRepository {
  findAll(): Promise<Student[]>;
  findById(id: number): Promise<Student | null>;
  findByMatricula(matricula: string): Promise<Student | null>;
  findBySemestre(semestre: number): Promise<Student[]>;
  findByEstado(estado: EstadoEstudiante): Promise<Student[]>;
  findByPromedioMinimo(minimo: number): Promise<Student[]>;
  create(data: Omit<Student, 'id'>): Promise<Student>;
}
