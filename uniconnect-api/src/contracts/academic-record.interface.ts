// ============================================================
// DISEÑO CONSOLIDADO: contrato único de UniConnect SCZ
// Todas las universidades, sin importar su tecnología, sus nombres de campos
// o sus escalas, deben entregarse al centralizador con ESTA forma.
// ============================================================

export type UniversidadCodigo = 'A' | 'B' | 'C';

export type EstadoAcademico = 'ACTIVO' | 'INACTIVO' | 'GRADUADO';

export const ESTADOS_ACADEMICOS: readonly EstadoAcademico[] = ['ACTIVO', 'INACTIVO', 'GRADUADO'];

// Escala oficial del promedio en UniConnect
export const ESCALA_PROMEDIO = { minimo: 0, maximo: 100 } as const;

// Trazabilidad: de dónde vino el dato y cómo era antes de transformarlo
export interface OrigenRegistro {
  universidad: UniversidadCodigo;
  sistema: string; // ej. 'Laravel + Eloquent + MySQL'
  idOriginal: number;
  promedioOriginal: number;
  escalaOriginal: string; // ej. '0-20'
}

export interface AcademicRecord {
  codigoRegistro: string; // "CodRegistro" del draw.io (matricula en A, student_code en B)
  universidad: UniversidadCodigo;
  documento: string;
  nombres: string;
  apellidos: string;
  nombreCompleto: string;
  carrera: string;
  semestre: number;
  promedio: number; // siempre en escala 0 - 100
  estado: EstadoAcademico;
  origen: OrigenRegistro;
}
