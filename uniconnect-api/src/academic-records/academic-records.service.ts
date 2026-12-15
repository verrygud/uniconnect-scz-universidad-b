import {
  Inject,
  Injectable,
  NotFoundException,
  ServiceUnavailableException,
} from '@nestjs/common';
import type { AcademicRecord } from '../contracts/academic-record.interface';
import { PROVEEDORES_UNIVERSITARIOS } from '../contracts/proveedor-universitario.interface';
import type { ProveedorUniversitario } from '../contracts/proveedor-universitario.interface';

// CLIENTE del patrón Adapter: el centralizador solo conoce el contrato
// ProveedorUniversitario y recibe siempre AcademicRecord, nunca el formato de cada universidad.
@Injectable()
export class AcademicRecordsService {
  constructor(
    @Inject(PROVEEDORES_UNIVERSITARIOS)
    private readonly proveedores: ProveedorUniversitario[],
  ) {}

  private obtenerProveedor(codigo: string): ProveedorUniversitario {
    const proveedor = this.proveedores.find((p) => p.codigo === codigo.trim().toUpperCase());
    if (!proveedor) {
      const disponibles = this.proveedores.map((p) => p.codigo).join(', ');
      throw new NotFoundException(
        `La universidad ${codigo} no está registrada en UniConnect (disponibles: ${disponibles})`,
      );
    }
    return proveedor;
  }

  // GET /api/registros-academicos: registros de todas las universidades en el formato consolidado
  async listarTodos() {
    const resultados = await Promise.allSettled(this.proveedores.map((p) => p.obtenerRegistros()));

    const registros: AcademicRecord[] = [];
    const porUniversidad = resultados.map((r, i) => {
      const p = this.proveedores[i];
      if (r.status === 'fulfilled') {
        registros.push(...r.value);
        return { universidad: p.codigo, nombre: p.nombre, disponible: true, total: r.value.length };
      }
      return {
        universidad: p.codigo,
        nombre: p.nombre,
        disponible: false,
        total: 0,
        error: String((r.reason as Error)?.message ?? r.reason),
      };
    });

    return { contrato: 'AcademicRecord', total: registros.length, porUniversidad, registros };
  }

  // GET /api/registros-academicos/universidad/:universidad
  async listarPorUniversidad(codigo: string) {
    const proveedor = this.obtenerProveedor(codigo);
    try {
      const registros = await proveedor.obtenerRegistros();
      return { contrato: 'AcademicRecord', universidad: proveedor.codigo, nombre: proveedor.nombre, total: registros.length, registros };
    } catch (error) {
      throw new ServiceUnavailableException(`${proveedor.nombre} no está disponible: ${(error as Error).message}`);
    }
  }

  // GET /api/registros-academicos/:universidad/:codigoRegistro
  async buscar(codigo: string, codigoRegistro: string): Promise<AcademicRecord> {
    const proveedor = this.obtenerProveedor(codigo);
    let registro: AcademicRecord | null;
    try {
      registro = await proveedor.obtenerRegistro(codigoRegistro);
    } catch (error) {
      throw new ServiceUnavailableException(`${proveedor.nombre} no está disponible: ${(error as Error).message}`);
    }
    if (!registro) {
      throw new NotFoundException(`No existe el registro ${codigoRegistro} en ${proveedor.nombre}`);
    }
    return registro;
  }

  // GET /api/universidades
  async listarUniversidades() {
    const estados = await Promise.allSettled(this.proveedores.map((p) => p.obtenerRegistros()));
    return this.proveedores.map((p, i) => ({
      universidad: p.codigo,
      nombre: p.nombre,
      tecnologia: p.tecnologia,
      disponible: estados[i].status === 'fulfilled',
    }));
  }
}
