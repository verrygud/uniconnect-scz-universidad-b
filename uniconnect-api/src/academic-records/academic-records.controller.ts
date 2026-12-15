import { Controller, Get, Param } from '@nestjs/common';
import { AcademicRecordsService } from './academic-records.service';

@Controller()
export class AcademicRecordsController {
  constructor(private readonly service: AcademicRecordsService) {}

  @Get('universidades')
  listarUniversidades() {
    return this.service.listarUniversidades();
  }

  @Get('registros-academicos')
  listarTodos() {
    return this.service.listarTodos();
  }

  @Get('registros-academicos/universidad/:universidad')
  listarPorUniversidad(@Param('universidad') universidad: string) {
    return this.service.listarPorUniversidad(universidad);
  }

  @Get('registros-academicos/:universidad/:codigoRegistro')
  buscar(
    @Param('universidad') universidad: string,
    @Param('codigoRegistro') codigoRegistro: string,
  ) {
    return this.service.buscar(universidad, codigoRegistro);
  }
}
