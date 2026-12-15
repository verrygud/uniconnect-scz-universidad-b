import { describe, expect, it, jest } from '@jest/globals';
import { UniversidadAAdapter } from './universidad-a.adapter';
import type { UniversidadAClient } from './universidad-a.client';
import type { EstudianteUniversidadA } from './universidad-a.types';

const carlos: EstudianteUniversidadA = {
  id: 13,
  matricula: 'UA-2026-001',
  documento: '9100001',
  nombres: 'Carlos',
  apellidos: 'Perez',
  carrera: 'Ingeniería de Sistemas',
  semestre: 7,
  promedio: 85,
  email: 'carlos.perez@unia.edu.bo',
  estado: 'ACTIVO',
};

const crearAdapter = (estudiantes: EstudianteUniversidadA[]) =>
  new UniversidadAAdapter({
    listarEstudiantes: jest.fn().mockResolvedValue(estudiantes),
  } as unknown as UniversidadAClient);

describe('UniversidadAAdapter (NestJS -> AcademicRecord)', () => {
  it('transforma la matrícula en codigoRegistro y mantiene la escala 0-100', () => {
    const registro = crearAdapter([]).transformar(carlos);
    expect(registro).toMatchObject({
      codigoRegistro: 'UA-2026-001',
      universidad: 'A',
      nombreCompleto: 'Carlos Perez',
      promedio: 85,
      estado: 'ACTIVO',
      origen: { idOriginal: 13, escalaOriginal: '0-100' },
    });
  });

  it('busca por matrícula sin distinguir mayúsculas', async () => {
    const registro = await crearAdapter([carlos]).obtenerRegistro('ua-2026-001');
    expect(registro?.codigoRegistro).toBe('UA-2026-001');
  });
});
