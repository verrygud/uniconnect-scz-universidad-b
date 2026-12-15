import type { AcademicRecord, UniversidadCodigo } from './academic-record.interface';

// Token de inyección: NestJS entrega aquí la lista de adaptadores registrados
export const PROVEEDORES_UNIVERSITARIOS = 'PROVEEDORES_UNIVERSITARIOS';

// TARGET del patrón Adapter: la interfaz que el centralizador espera.
// Cada universidad se conecta a UniConnect implementando este contrato.
export interface ProveedorUniversitario {
  readonly codigo: UniversidadCodigo;
  readonly nombre: string;
  readonly tecnologia: string;
  obtenerRegistros(): Promise<AcademicRecord[]>;
  obtenerRegistro(codigoRegistro: string): Promise<AcademicRecord | null>;
}
