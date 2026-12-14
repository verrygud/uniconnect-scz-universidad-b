import { Controller, Get, Param } from '@nestjs/common';
import { EstudiantesService } from './estudiantes.service';

@Controller()
export class EstudiantesController {
  constructor(private readonly estudiantesService: EstudiantesService) {}

  @Get('universidades')
  listarUniversidades() {
    return this.estudiantesService.listarUniversidades();
  }

  @Get('estudiantes')
  listarTodos() {
    return this.estudiantesService.listarTodos();
  }

  @Get('estudiantes/universidad/:universidad')
  listarPorUniversidad(@Param('universidad') universidad: string) {
    return this.estudiantesService.listarPorUniversidad(universidad);
  }

  @Get('estudiantes/:universidad/:codigoRegistro')
  buscar(
    @Param('universidad') universidad: string,
    @Param('codigoRegistro') codigoRegistro: string,
  ) {
    return this.estudiantesService.buscar(universidad, codigoRegistro);
  }
}
