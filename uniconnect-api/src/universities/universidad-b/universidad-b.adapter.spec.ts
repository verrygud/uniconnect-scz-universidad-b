import { describe, expect, it, jest } from '@jest/globals';
import { ContratoAcademicoError } from '../../contracts/academic-record.validator';
import { UniversidadBAdapter } from './universidad-b.adapter';
import type { UniversidadBClient } from './universidad-b.client';
import type { StudentUniversidadB } from './universidad-b.types';

const jose: StudentUniversidadB = {
  id: 1,
  student_code: 'UCB10',
  identity_number: '4545448SC',
  first_name: 'Jose',
  last_name: 'Martinez',
  program: 'System Engineering',
  academic_level: 3,
  gpa: 17,
  academic_status: 1,
};

const crearAdapter = (students: StudentUniversidadB[]) => {
  const client = {
    getStudents: jest.fn().mockResolvedValue(students),
    getStudentByCode: jest.fn(async (code: string) => students.find((s) => s.student_code === code) ?? null),
  } as unknown as UniversidadBClient;
  return new UniversidadBAdapter(client);
};

describe('UniversidadBAdapter (Laravel -> AcademicRecord)', () => {
  it('transforma los campos en inglés al contrato consolidado', () => {
    const registro = crearAdapter([]).transformar(jose);
    expect(registro).toMatchObject({
      codigoRegistro: 'UCB10',
      universidad: 'B',
      documento: '4545448SC',
      nombreCompleto: 'Jose Martinez',
      carrera: 'Ingeniería de Sistemas',
      semestre: 3,
    });
  });

  it('convierte el gpa 0-20 a promedio 0-100 (17 -> 85)', () => {
    const registro = crearAdapter([]).transformar(jose);
    expect(registro.promedio).toBe(85);
    expect(registro.origen).toMatchObject({ promedioOriginal: 17, escalaOriginal: '0-20' });
  });

  it('convierte academic_status 1, 2 y 3 a ACTIVO, INACTIVO y GRADUADO', () => {
    const adapter = crearAdapter([]);
    expect(adapter.transformar({ ...jose, academic_status: 1 }).estado).toBe('ACTIVO');
    expect(adapter.transformar({ ...jose, academic_status: 2 }).estado).toBe('INACTIVO');
    expect(adapter.transformar({ ...jose, academic_status: 3 }).estado).toBe('GRADUADO');
  });

  it('rechaza un academic_status desconocido porque no cumple el contrato', () => {
    expect(() => crearAdapter([]).transformar({ ...jose, academic_status: 9 })).toThrow(ContratoAcademicoError);
  });

  it('descarta los registros inválidos y devuelve los válidos', async () => {
    const adapter = crearAdapter([jose, { ...jose, student_code: 'UCB99', gpa: 25 }]);
    const registros = await adapter.obtenerRegistros();
    expect(registros.map((r) => r.codigoRegistro)).toEqual(['UCB10']);
  });

  it('devuelve null si el código no existe', async () => {
    expect(await crearAdapter([jose]).obtenerRegistro('UCB77')).toBeNull();
  });
});
