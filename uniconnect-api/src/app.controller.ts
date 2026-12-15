import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  info() {
    return {
      api: 'UniConnect SCZ - Centralizador Académico',
      contrato: 'AcademicRecord (src/contracts/academic-record.interface.ts)',
      endpoints: [
        'GET /api/universidades',
        'GET /api/registros-academicos',
        'GET /api/registros-academicos/universidad/:universidad',
        'GET /api/registros-academicos/:universidad/:codigoRegistro',
      ],
    };
  }
}
