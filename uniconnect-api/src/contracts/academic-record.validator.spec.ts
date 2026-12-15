import { describe, expect, it, jest } from '@jest/globals';
import type { AcademicRecord } from './academic-record.interface';
import { ContratoAcademicoError, validarAcademicRecord } from './academic-record.validator';

const registroValido = (): AcademicRecord => ({
  codigoRegistro: 'UCB10',
  universidad: 'B',
  documento: '4545448SC',
  nombres: 'Jose',
  apellidos: 'Martinez',
  nombreCompleto: 'Jose Martinez',
  carrera: 'Ingeniería de Sistemas',
  semestre: 3,
  promedio: 85,
  estado: 'ACTIVO',
  origen: { universidad: 'B', sistema: 'Laravel', idOriginal: 1, promedioOriginal: 17, escalaOriginal: '0-20' },
});

describe('Contrato AcademicRecord', () => {
  it('acepta un registro que cumple el contrato', () => {
    expect(validarAcademicRecord(registroValido())).toEqual(registroValido());
  });

  it('rechaza un promedio fuera de la escala 0 - 100', () => {
    expect(() => validarAcademicRecord({ ...registroValido(), promedio: 120 })).toThrow(ContratoAcademicoError);
  });

  it('rechaza un estado que no existe en el contrato', () => {
    expect(() => validarAcademicRecord({ ...registroValido(), estado: 'SUSPENDIDO' as never })).toThrow(/estado/);
  });

  it('rechaza un registro sin código y lista todas las violaciones', () => {
    let error: ContratoAcademicoError | undefined;
    try {
      validarAcademicRecord({ ...registroValido(), codigoRegistro: '', semestre: 0 });
    } catch (e) {
      error = e as ContratoAcademicoError;
    }
    expect(error?.violaciones).toHaveLength(2);
  });
});
