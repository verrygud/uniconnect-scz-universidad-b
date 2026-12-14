import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InternshipApplication } from './entities/internship-application.entity';
import { InternshipsController } from './internships.controller';
import { InternshipsService } from './internships.service';
import { INTERNSHIPS_REPOSITORY } from './repositories/internships.repository';
import { TypeOrmInternshipsRepository } from './repositories/typeorm-internships.repository';
import { StudentsModule } from '../students/students.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([InternshipApplication]),
    StudentsModule, // reutiliza el repositorio de estudiantes
  ],
  controllers: [InternshipsController],
  providers: [
    InternshipsService,
    {
      provide: INTERNSHIPS_REPOSITORY,
      useClass: TypeOrmInternshipsRepository,
    },
  ],
})
export class InternshipsModule {}
