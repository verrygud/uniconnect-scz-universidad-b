import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';
import { StudentsService } from './students.service';
import { CreateStudentDto } from './dto/create-student.dto';
import { PromedioQueryDto } from './dto/promedio-query.dto';

// El CONTROLLER recibe la petición HTTP, valida parámetros y delega al service.
// IMPORTANTE: las rutas fijas (graduados, estadisticas...) van ANTES de ':id',
// si no, Nest intentaría interpretar "graduados" como un id.
@Controller('students')
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  // GET /api/students
  @Get()
  findAll() {
    return this.studentsService.findAll();
  }

  // 1. GET /api/students/semestre/5
  @Get('semestre/:semestre')
  findBySemestre(@Param('semestre', ParseIntPipe) semestre: number) {
    return this.studentsService.findBySemestre(semestre);
  }

  // 2. GET /api/students/carrera/sistemas
  @Get('carrera/:carrera')
  findByCarrera(@Param('carrera') carrera: string) {
    return this.studentsService.findByCarrera(carrera);
  }

  // 3. GET /api/students/graduados
  @Get('graduados')
  findGraduados() {
    return this.studentsService.findGraduados();
  }

  // 4. GET /api/students/promedio?minimo=80
  @Get('promedio')
  findByPromedio(@Query() query: PromedioQueryDto) {
    return this.studentsService.findByPromedioMinimo(query.minimo);
  }

  // 5. GET /api/students/estadisticas
  @Get('estadisticas')
  getEstadisticas() {
    return this.studentsService.getEstadisticas();
  }

  // GET /api/students/3
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.studentsService.findOne(id);
  }

  // POST /api/students
  @Post()
  create(@Body() dto: CreateStudentDto) {
    return this.studentsService.create(dto);
  }
}
