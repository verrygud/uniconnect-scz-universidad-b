import { Injectable, Logger } from '@nestjs/common';
import type {
  AcademicRecord,
  EstadoAcademico,
} from '../../contracts/academic-record.interface';
import { validarAcademicRecord } from '../../contracts/academic-record.validator';
import type { ProveedorUniversitario } from '../../contracts/proveedor-universitario.interface';
import { UniversidadBClient } from './universidad-b.client';
import type { StudentUniversidadB } from './universidad-b.types';

// academic_status (número) -> estado del contrato
const ESTADOS: Record<number, EstadoAcademico> = {
  1: 'ACTIVO',
  2: 'INACTIVO',
  3: 'GRADUADO',
};

// program (inglés) -> carrera (español)
const CARRERAS: Record<string, string> = {
  'System Engineering': 'Ingeniería de Sistemas',
  'Industrial Engineering': 'Ingeniería Industrial',
  'Commercial Engineering': 'Ingeniería Comercial',
  'Business Administration': 'Administración de Empresas',
  Law: 'Derecho',
};

// gpa 0-20 -> promedio 0-100
const FACTOR_ESCALA = 100 / 20;

// ADAPTER B: implementa el contrato del centralizador (Target) usando el cliente de la Universidad B (Adaptee)
@Injectable()
export class UniversidadBAdapter implements ProveedorUniversitario {
  readonly codigo = 'B' as const;
  readonly nombre = 'Universidad B';
  readonly tecnologia = 'Laravel + Eloquent + MySQL';
  private readonly logger = new Logger(UniversidadBAdapter.name);

  constructor(private readonly client: UniversidadBClient) {}

  async obtenerRegistros(): Promise<AcademicRecord[]> {
    const students = await this.client.getStudents();
    const registros: AcademicRecord[] = [];
    for (const s of students) {
      try {
        registros.push(this.transformar(s));
      } catch (error) {
        this.logger.warn((error as Error).message);
      }
    }
    return registros;
  }

  async obtenerRegistro(codigoRegistro: string): Promise<AcademicRecord | null> {
    const student = await this.client.getStudentByCode(codigoRegistro);
    return student ? this.transformar(student) : null;
  }

  // Transformación: formato nativo B -> AcademicRecord
  transformar(s: StudentUniversidadB): AcademicRecord {
    const gpa = Number(s.gpa);
    return validarAcademicRecord({
      codigoRegistro: s.student_code,
      universidad: this.codigo,
      documento: s.identity_number,
      nombres: s.first_name,
      apellidos: s.last_name,
      nombreCompleto: `${s.first_name} ${s.last_name}`,
      carrera: CARRERAS[s.program] ?? s.program,
      semestre: s.academic_level,
      promedio: Math.round(gpa * FACTOR_ESCALA * 100) / 100,
      estado: ESTADOS[s.academic_status], // un código desconocido no pasa la validación
      origen: {
        universidad: this.codigo,
        sistema: this.tecnologia,
        idOriginal: s.id,
        promedioOriginal: gpa,
        escalaOriginal: '0-20',
      },
    });
  }
}
