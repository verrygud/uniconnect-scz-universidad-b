import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { EstudiantesModule } from './estudiantes/estudiantes.module';

@Module({
  imports: [EstudiantesModule],
  controllers: [AppController],
})
export class AppModule {}
