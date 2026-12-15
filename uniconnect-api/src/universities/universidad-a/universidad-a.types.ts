// Formato NATIVO de la Universidad A (NestJS + TypeORM + PostgreSQL)
// Nomenclatura en español, promedio de 0 a 100, estado como texto
export interface EstudianteUniversidadA {
  id: number;
  matricula: string;
  documento: string;
  nombres: string;
  apellidos: string;
  carrera: string;
  semestre: number;
  promedio: number;
  email: string;
  estado: 'ACTIVO' | 'INACTIVO' | 'GRADUADO';
}

export interface RespuestaListaUniversidadA {
  total: number;
  estudiantes: EstudianteUniversidadA[];
}
