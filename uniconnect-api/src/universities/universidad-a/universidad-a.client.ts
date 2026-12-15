import { Injectable } from '@nestjs/common';
import { obtenerJson } from '../../common/http-client';
import type {
  EstudianteUniversidadA,
  RespuestaListaUniversidadA,
} from './universidad-a.types';

// ADAPTEE: se comunica con la API de la Universidad A y devuelve SU formato, sin transformarlo
@Injectable()
export class UniversidadAClient {
  private readonly baseUrl = process.env.UNIVERSITY_A_URL ?? 'http://localhost:3001/api';

  async listarEstudiantes(): Promise<EstudianteUniversidadA[]> {
    const respuesta = await obtenerJson<RespuestaListaUniversidadA>(`${this.baseUrl}/students`);
    return respuesta?.estudiantes ?? [];
  }
}
