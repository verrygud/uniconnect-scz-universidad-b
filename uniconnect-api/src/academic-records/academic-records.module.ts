import { Module } from '@nestjs/common';
import { PROVEEDORES_UNIVERSITARIOS } from '../contracts/proveedor-universitario.interface';
import { UniversidadAAdapter } from '../universities/universidad-a/universidad-a.adapter';
import { UniversidadAClient } from '../universities/universidad-a/universidad-a.client';
import { UniversidadBAdapter } from '../universities/universidad-b/universidad-b.adapter';
import { UniversidadBClient } from '../universities/universidad-b/universidad-b.client';
import { AcademicRecordsController } from './academic-records.controller';
import { AcademicRecordsService } from './academic-records.service';

@Module({
  controllers: [AcademicRecordsController],
  providers: [
    // Adaptees: comunicación HTTP con cada universidad
    UniversidadAClient,
    UniversidadBClient,
    // Adapters: transforman cada formato al contrato AcademicRecord
    UniversidadAAdapter,
    UniversidadBAdapter,
    {
      // Para conectar la Universidad C: crear su client + adapter y agregarlo aquí.
      // El servicio no se modifica (principio Abierto/Cerrado).
      provide: PROVEEDORES_UNIVERSITARIOS,
      useFactory: (a: UniversidadAAdapter, b: UniversidadBAdapter) => [a, b],
      inject: [UniversidadAAdapter, UniversidadBAdapter],
    },
    AcademicRecordsService,
  ],
})
export class AcademicRecordsModule {}
