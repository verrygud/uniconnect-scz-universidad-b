import { Injectable } from '@nestjs/common';
import { obtenerJson } from '../../common/http-client';
import type {
  EstadoAcademico,
  EstudianteUnificado,
} from '../interfaces/estudiante-unificado.interface';
import type { ProveedorUniversitario } from '../interfaces/proveedor-universitario.interface';

// Formato ORIGINAL de la Universidad B (Laravel + MySQL, nomenclatura en inglés, gpa 0-20)
interface StudentUniversidadB {
  id: number;
  student_code: string;
  identity_number: string;
  first_name: string;
  last_name: string;
  program: string;
  academic_level: number;
  gpa: number;
  academic_status: number; // 1 = ACTIVE, 2 = INACTIVE, 3 = GRADUATED
}

interface RespuestaListaB {
  total: number;
  students: StudentUniversidadB[];
}

const ESTADOS: Record<number, EstadoAcademico> = {
  1: 'ACTIVO',
  2: 'INACTIVO',
  3: 'GRADUADO',
};

const CARRERAS: Record<string, string> = {
  'System Engineering': 'Ingeniería de Sistemas',
  'Industrial Engineering': 'Ingeniería Industrial',
  'Commercial Engineering': 'Ingeniería Comercial',
  'Business Administration': 'Administración de Empresas',
  Law: 'Derecho',
};

// Adapter B: traduce el formato de la Universidad B al formato común de UniConnect
@Injectable()
export class UniversidadBAdapter implements ProveedorUniversitario {
  readonly codigo = 'B';
  readonly nombre = 'Universidad B';
  readonly tecnologia = 'Laravel + Eloquent + MySQL';

  private readonly baseUrl =
    process.env.UNIVERSITY_B_URL ?? 'http://localhost:3002/api';

  async obtenerEstudiantes(): Promise<EstudianteUnificado[]> {
    const respuesta = await obtenerJson<RespuestaListaB>(`${this.baseUrl}/students`);
    return (respuesta?.students ?? []).map((s) => this.adaptar(s));
  }

  async obtenerEstudiante(codigoRegistro: string): Promise<EstudianteUnificado | null> {
    const codigo = encodeURIComponent(codigoRegistro.trim());
    const student = await obtenerJson<StudentUniversidadB>(
      `${this.baseUrl}/students/code/${codigo}`,
    );
    return student ? this.adaptar(student) : null;
  }

  private adaptar(s: StudentUniversidadB): EstudianteUnificado {
    return {
      universidad: this.codigo,
      codigoRegistro: s.student_code,
      documento: s.identity_number,
      nombres: s.first_name,
      apellidos: s.last_name,
      carrera: CARRERAS[s.program] ?? s.program,
      semestre: s.academic_level,
      promedio: Math.round(Number(s.gpa) * 5 * 100) / 100, // 0-20 → 0-100
      estado: ESTADOS[s.academic_status] ?? 'INACTIVO',
    };
  }
}
