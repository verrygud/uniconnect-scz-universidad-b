import { Injectable } from '@nestjs/common';
import { obtenerJson } from '../../common/http-client';
import type {
  EstadoAcademico,
  EstudianteUnificado,
} from '../interfaces/estudiante-unificado.interface';
import type { ProveedorUniversitario } from '../interfaces/proveedor-universitario.interface';

// Formato ORIGINAL de la Universidad A (NestJS + PostgreSQL, nomenclatura en español, promedio 0-100)
interface EstudianteUniversidadA {
  id: number;
  matricula: string;
  documento: string;
  nombres: string;
  apellidos: string;
  carrera: string;
  semestre: number;
  promedio: number;
  estado: EstadoAcademico;
}

interface RespuestaListaA {
  total: number;
  estudiantes: EstudianteUniversidadA[];
}

// Adapter A: traduce el formato de la Universidad A al formato común de UniConnect
@Injectable()
export class UniversidadAAdapter implements ProveedorUniversitario {
  readonly codigo = 'A';
  readonly nombre = 'Universidad A';
  readonly tecnologia = 'NestJS + TypeORM + PostgreSQL';

  private readonly baseUrl =
    process.env.UNIVERSITY_A_URL ?? 'http://localhost:3001/api';

  async obtenerEstudiantes(): Promise<EstudianteUnificado[]> {
    const respuesta = await obtenerJson<RespuestaListaA>(`${this.baseUrl}/students`);
    return (respuesta?.estudiantes ?? []).map((e) => this.adaptar(e));
  }

  async obtenerEstudiante(codigoRegistro: string): Promise<EstudianteUnificado | null> {
    // La Universidad A no expone búsqueda por matrícula: se filtra la lista
    const buscado = codigoRegistro.trim().toUpperCase();
    const todos = await this.obtenerEstudiantes();
    return todos.find((e) => e.codigoRegistro.toUpperCase() === buscado) ?? null;
  }

  private adaptar(e: EstudianteUniversidadA): EstudianteUnificado {
    return {
      universidad: this.codigo,
      codigoRegistro: e.matricula,
      documento: e.documento,
      nombres: e.nombres,
      apellidos: e.apellidos,
      carrera: e.carrera,
      semestre: e.semestre,
      promedio: e.promedio, // ya está en escala 0-100
      estado: e.estado,
    };
  }
}
