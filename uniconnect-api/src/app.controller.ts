import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  info() {
    return {
      api: 'UniConnect SCZ - Centralizador Académico',
      endpoints: [
        'GET /api/universidades',
        'GET /api/estudiantes',
        'GET /api/estudiantes/universidad/:universidad',
        'GET /api/estudiantes/:universidad/:codigoRegistro',
      ],
    };
  }
}
