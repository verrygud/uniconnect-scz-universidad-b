import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Student } from './entities/student.entity';
import { STUDENTS_REPOSITORY } from './repositories/students.repository';
import { TypeOrmStudentsRepository } from './repositories/typeorm-students.repository';
import { StudentsController } from './students.controller';
import { StudentsService } from './students.service';

@Module({
  imports: [TypeOrmModule.forFeature([Student])],
  controllers: [StudentsController],
  providers: [
    StudentsService,
    {
      provide: STUDENTS_REPOSITORY,
      useClass: TypeOrmStudentsRepository,
    },
  ],
  // Se exporta para que otros módulos (internships) reutilicen sus funcionalidades
  exports: [StudentsService],
})
export class StudentsModule {}
