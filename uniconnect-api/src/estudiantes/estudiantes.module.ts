import { Module } from '@nestjs/common';
import { UniversidadAAdapter } from './adapters/universidad-a.adapter';
import { UniversidadBAdapter } from './adapters/universidad-b.adapter';
import { EstudiantesController } from './estudiantes.controller';
import { EstudiantesService } from './estudiantes.service';
import { PROVEEDORES_UNIVERSITARIOS } from './interfaces/proveedor-universitario.interface';

@Module({
  controllers: [EstudiantesController],
  providers: [
    UniversidadAAdapter,
    UniversidadBAdapter,
    {
      // Lista de adaptadores registrados. Para sumar la Universidad C,
      // se crea UniversidadCAdapter y se agrega aquí, sin tocar el servicio.
      provide: PROVEEDORES_UNIVERSITARIOS,
      useFactory: (a: UniversidadAAdapter, b: UniversidadBAdapter) => [a, b],
      inject: [UniversidadAAdapter, UniversidadBAdapter],
    },
    EstudiantesService,
  ],
})
export class EstudiantesModule {}
