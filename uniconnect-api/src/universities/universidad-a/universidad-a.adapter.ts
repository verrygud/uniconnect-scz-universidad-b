import { Injectable, Logger } from '@nestjs/common';
import type { AcademicRecord } from '../../contracts/academic-record.interface';
import { validarAcademicRecord } from '../../contracts/academic-record.validator';
import type { ProveedorUniversitario } from '../../contracts/proveedor-universitario.interface';
import { UniversidadAClient } from './universidad-a.client';
import type { EstudianteUniversidadA } from './universidad-a.types';

// ADAPTER A: implementa el contrato del centralizador (Target) usando el cliente de la Universidad A (Adaptee)
@Injectable()
export class UniversidadAAdapter implements ProveedorUniversitario {
  readonly codigo = 'A' as const;
  readonly nombre = 'Universidad A';
  readonly tecnologia = 'NestJS + TypeORM + PostgreSQL';
  private readonly logger = new Logger(UniversidadAAdapter.name);

  constructor(private readonly client: UniversidadAClient) {}

  async obtenerRegistros(): Promise<AcademicRecord[]> {
    const estudiantes = await this.client.listarEstudiantes();
    return this.transformarValidos(estudiantes);
  }

  async obtenerRegistro(codigoRegistro: string): Promise<AcademicRecord | null> {
    // La Universidad A no tiene búsqueda por matrícula: se busca en la lista
    const buscado = codigoRegistro.trim().toUpperCase();
    const estudiantes = await this.client.listarEstudiantes();
    const encontrado = estudiantes.find((e) => e.matricula.toUpperCase() === buscado);
    return encontrado ? this.transformar(encontrado) : null;
  }

  // Transformación: formato nativo A -> AcademicRecord
  transformar(e: EstudianteUniversidadA): AcademicRecord {
    return validarAcademicRecord({
      codigoRegistro: e.matricula,
      universidad: this.codigo,
      documento: e.documento,
      nombres: e.nombres,
      apellidos: e.apellidos,
      nombreCompleto: `${e.nombres} ${e.apellidos}`,
      carrera: e.carrera,
      semestre: e.semestre,
      promedio: Number(e.promedio), // ya viene en escala 0 - 100
      estado: e.estado,
      origen: {
        universidad: this.codigo,
        sistema: this.tecnologia,
        idOriginal: e.id,
        promedioOriginal: Number(e.promedio),
        escalaOriginal: '0-100',
      },
    });
  }

  // Los registros que no cumplen el contrato se descartan y se registran en el log
  private transformarValidos(estudiantes: EstudianteUniversidadA[]): AcademicRecord[] {
    const registros: AcademicRecord[] = [];
    for (const e of estudiantes) {
      try {
        registros.push(this.transformar(e));
      } catch (error) {
        this.logger.warn((error as Error).message);
      }
    }
    return registros;
  }
}
