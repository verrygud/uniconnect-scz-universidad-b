import type { EstudianteUnificado } from './estudiante-unificado.interface';

// Token de inyección: NestJS entrega aquí la lista de adaptadores registrados
export const PROVEEDORES_UNIVERSITARIOS = 'PROVEEDORES_UNIVERSITARIOS';

// <<interface>> ProveedorUniversitario (draw.io): contrato que cumple cada adaptador
export interface ProveedorUniversitario {
  readonly codigo: string; // 'A', 'B'
  readonly nombre: string;
  readonly tecnologia: string;
  obtenerEstudiantes(): Promise<EstudianteUnificado[]>;
  obtenerEstudiante(codigoRegistro: string): Promise<EstudianteUnificado | null>;
}
