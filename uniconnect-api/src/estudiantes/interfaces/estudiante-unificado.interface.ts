// Formato COMÚN que UniConnect expone, sin importar cómo guarda los datos cada universidad
export type EstadoAcademico = 'ACTIVO' | 'INACTIVO' | 'GRADUADO';

export interface EstudianteUnificado {
  universidad: string; // 'A', 'B', ...
  codigoRegistro: string; // matricula (A) o student_code (B)
  documento: string;
  nombres: string;
  apellidos: string;
  carrera: string;
  semestre: number;
  promedio: number; // normalizado a escala 0 - 100
  estado: EstadoAcademico;
}
