import { Injectable } from '@nestjs/common';
import { obtenerJson } from '../../common/http-client';
import type { StudentListResponseB, StudentUniversidadB } from './universidad-b.types';

// ADAPTEE: se comunica con la API de la Universidad B y devuelve SU formato, sin transformarlo
@Injectable()
export class UniversidadBClient {
  private readonly baseUrl = process.env.UNIVERSITY_B_URL ?? 'http://localhost:3002/api';

  async getStudents(): Promise<StudentUniversidadB[]> {
    const response = await obtenerJson<StudentListResponseB>(`${this.baseUrl}/students`);
    return response?.students ?? [];
  }

  getStudentByCode(studentCode: string): Promise<StudentUniversidadB | null> {
    return obtenerJson<StudentUniversidadB>(
      `${this.baseUrl}/students/code/${encodeURIComponent(studentCode.trim())}`,
    );
  }
}
