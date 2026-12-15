import { describe, expect, it, jest } from '@jest/globals';
import { NotFoundException } from '@nestjs/common';
import type { AcademicRecord } from '../contracts/academic-record.interface';
import type { ProveedorUniversitario } from '../contracts/proveedor-universitario.interface';
import { AcademicRecordsService } from './academic-records.service';

const registro = (codigo: string, universidad: 'A' | 'B'): AcademicRecord => ({
  codigoRegistro: codigo, universidad, documento: '1', nombres: 'N', apellidos: 'A', nombreCompleto: 'N A',
  carrera: 'Sistemas', semestre: 1, promedio: 80, estado: 'ACTIVO',
  origen: { universidad, sistema: 'x', idOriginal: 1, promedioOriginal: 80, escalaOriginal: '0-100' },
});

const proveedor = (codigo: 'A' | 'B', registros: AcademicRecord[] | Error): ProveedorUniversitario => ({
  codigo,
  nombre: `Universidad ${codigo}`,
  tecnologia: 'test',
  obtenerRegistros: () => (registros instanceof Error ? Promise.reject(registros) : Promise.resolve(registros)),
  obtenerRegistro: async (c) => (registros instanceof Error ? null : registros.find((r) => r.codigoRegistro === c) ?? null),
});

describe('AcademicRecordsService (centralizador)', () => {
  it('une los registros de todas las universidades en el formato consolidado', async () => {
    const service = new AcademicRecordsService([
      proveedor('A', [registro('UA-1', 'A')]),
      proveedor('B', [registro('UCB10', 'B'), registro('UCB11', 'B')]),
    ]);
    const resultado = await service.listarTodos();
    expect(resultado.total).toBe(3);
    expect(resultado.contrato).toBe('AcademicRecord');
  });

  it('si una universidad no responde, devuelve las demás e informa el error', async () => {
    const service = new AcademicRecordsService([
      proveedor('A', [registro('UA-1', 'A')]),
      proveedor('B', new Error('sin conexión')),
    ]);
    const resultado = await service.listarTodos();
    expect(resultado.total).toBe(1);
    expect(resultado.porUniversidad[1]).toMatchObject({ universidad: 'B', disponible: false });
  });

  it('responde 404 para una universidad no registrada', async () => {
    const service = new AcademicRecordsService([proveedor('A', [])]);
    await expect(service.listarPorUniversidad('C')).rejects.toBeInstanceOf(NotFoundException);
  });
});
