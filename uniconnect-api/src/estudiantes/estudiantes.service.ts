import {
  Inject,
  Injectable,
  NotFoundException,
  ServiceUnavailableException,
} from '@nestjs/common';
import type { EstudianteUnificado } from './interfaces/estudiante-unificado.interface';
import { PROVEEDORES_UNIVERSITARIOS } from './interfaces/proveedor-universitario.interface';
import type { ProveedorUniversitario } from './interfaces/proveedor-universitario.interface';

// El servicio NO conoce a cada universidad: solo trabaja con el contrato ProveedorUniversitario
@Injectable()
export class EstudiantesService {
  constructor(
    @Inject(PROVEEDORES_UNIVERSITARIOS)
    private readonly proveedores: ProveedorUniversitario[],
  ) {}

  private obtenerProveedor(codigo: string): ProveedorUniversitario {
    const proveedor = this.proveedores.find(
      (p) => p.codigo === codigo.trim().toUpperCase(),
    );
    if (!proveedor) {
      const disponibles = this.proveedores.map((p) => p.codigo).join(', ');
      throw new NotFoundException(
        `La universidad ${codigo} no está registrada en UniConnect (disponibles: ${disponibles})`,
      );
    }
    return proveedor;
  }

  // GET /api/estudiantes: une los estudiantes de todas las universidades
  async listarTodos() {
    const resultados = await Promise.allSettled(
      this.proveedores.map((p) => p.obtenerEstudiantes()),
    );

    const estudiantes: EstudianteUnificado[] = [];
    const porUniversidad = resultados.map((r, i) => {
      const p = this.proveedores[i];
      if (r.status === 'fulfilled') {
        estudiantes.push(...r.value);
        return { universidad: p.codigo, nombre: p.nombre, disponible: true, total: r.value.length };
      }
      return { universidad: p.codigo, nombre: p.nombre, disponible: false, total: 0, error: String(r.reason?.message ?? r.reason) };
    });

    return { total: estudiantes.length, porUniversidad, estudiantes };
  }

  // GET /api/estudiantes/universidad/:universidad
  async listarPorUniversidad(codigo: string) {
    const proveedor = this.obtenerProveedor(codigo);
    try {
      const estudiantes = await proveedor.obtenerEstudiantes();
      return { universidad: proveedor.codigo, nombre: proveedor.nombre, total: estudiantes.length, estudiantes };
    } catch (error) {
      throw new ServiceUnavailableException(`${proveedor.nombre} no está disponible: ${(error as Error).message}`);
    }
  }

  // GET /api/estudiantes/:universidad/:codigoRegistro
  async buscar(codigo: string, codigoRegistro: string): Promise<EstudianteUnificado> {
    const proveedor = this.obtenerProveedor(codigo);
    let estudiante: EstudianteUnificado | null;
    try {
      estudiante = await proveedor.obtenerEstudiante(codigoRegistro);
    } catch (error) {
      throw new ServiceUnavailableException(`${proveedor.nombre} no está disponible: ${(error as Error).message}`);
    }
    if (!estudiante) {
      throw new NotFoundException(
        `No existe el estudiante ${codigoRegistro} en ${proveedor.nombre}`,
      );
    }
    return estudiante;
  }

  // GET /api/universidades: universidades conectadas y su estado
  async listarUniversidades() {
    const estados = await Promise.allSettled(
      this.proveedores.map((p) => p.obtenerEstudiantes()),
    );
    return this.proveedores.map((p, i) => ({
      universidad: p.codigo,
      nombre: p.nombre,
      tecnologia: p.tecnologia,
      disponible: estados[i].status === 'fulfilled',
    }));
  }
}
