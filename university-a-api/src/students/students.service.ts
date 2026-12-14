import {
  BadRequestException,
  ConflictException,
  Inject,
  Injectable,
  NotFoundException,
  OnModuleInit,
} from '@nestjs/common';
import { STUDENTS } from './data/students.data';
import { CreateStudentDto } from './dto/create-student.dto';
import { Student } from './entities/student.entity';
import { STUDENTS_REPOSITORY } from './repositories/students.repository';
import type { StudentsRepository } from './repositories/students.repository';

// El SERVICE contiene la lógica de negocio. El controller solo recibe y delega.
// El acceso a datos se hace a través del contrato StudentsRepository (patrón Repository).
@Injectable()
export class StudentsService implements OnModuleInit {
  constructor(
    @Inject(STUDENTS_REPOSITORY)
    private readonly repository: StudentsRepository,
  ) {}

  // Carga los estudiantes iniciales en PostgreSQL si todavía no existen
  async onModuleInit() {
    for (const { id, ...datos } of STUDENTS) {
      const existe = await this.repository.findByMatricula(datos.matricula);
      if (!existe) {
        await this.repository.create(datos);
      }
    }
  }

  // Quita tildes y pasa a minúsculas: "Ingeniería" == "ingenieria"
  private normalizar(texto: string): string {
    return texto
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .trim();
  }

  private redondear(valor: number): number {
    return Math.round(valor * 100) / 100;
  }

  private promedioDe(lista: Student[]): number {
    if (lista.length === 0) return 0;
    const suma = lista.reduce((acc, s) => acc + s.promedio, 0);
    return this.redondear(suma / lista.length);
  }

  // ---------- Endpoints base ----------

  async findAll() {
    const estudiantes = await this.repository.findAll();
    return { total: estudiantes.length, estudiantes };
  }

  async findOne(id: number): Promise<Student> {
    const encontrado = await this.repository.findById(id);
    if (!encontrado) {
      throw new NotFoundException(`No existe un estudiante con id ${id}`);
    }
    return encontrado;
  }

  // Reutilizado por el módulo internships (RN01)
  async findByMatricula(matricula: string): Promise<Student> {
    const encontrado = await this.repository.findByMatricula(matricula);
    if (!encontrado) {
      throw new NotFoundException(
        `La matrícula ${matricula} no existe en Universidad A`,
      );
    }
    return encontrado;
  }

  async create(dto: CreateStudentDto): Promise<Student> {
    const repetido = await this.repository.findByMatricula(dto.matricula);
    if (repetido) {
      throw new ConflictException(`La matrícula ${dto.matricula} ya está registrada`);
    }
    return this.repository.create({ ...dto });
  }

  // ---------- 5 endpoints de la actividad ----------

  // 1. Buscar estudiantes por semestre
  async findBySemestre(semestre: number) {
    if (semestre < 1 || semestre > 10) {
      throw new BadRequestException('El semestre debe estar entre 1 y 10');
    }
    const resultado = await this.repository.findBySemestre(semestre);
    if (resultado.length === 0) {
      throw new NotFoundException(`No hay estudiantes en el semestre ${semestre}`);
    }
    return { semestre, total: resultado.length, estudiantes: resultado };
  }

  // 2. Buscar estudiantes por carrera (sin importar mayúsculas ni tildes, coincidencia parcial)
  async findByCarrera(carrera: string) {
    const buscado = this.normalizar(carrera ?? '');
    if (buscado.length < 3) {
      throw new BadRequestException('La carrera debe tener al menos 3 caracteres');
    }
    const todos = await this.repository.findAll();
    const resultado = todos.filter((s) =>
      this.normalizar(s.carrera).includes(buscado),
    );
    if (resultado.length === 0) {
      throw new NotFoundException(`No se encontraron estudiantes de la carrera "${carrera}"`);
    }
    return { carrera, total: resultado.length, estudiantes: resultado };
  }

  // 3. Listar estudiantes graduados
  async findGraduados() {
    const resultado = await this.repository.findByEstado('GRADUADO');
    return { total: resultado.length, estudiantes: resultado };
  }

  // 4. Estudiantes con promedio igual o superior al solicitado (ordenados de mayor a menor)
  async findByPromedioMinimo(minimo: number) {
    const resultado = await this.repository.findByPromedioMinimo(minimo);
    return { promedioMinimo: minimo, total: resultado.length, estudiantes: resultado };
  }

  // 5. Estadística académica
  async getEstadisticas() {
    const lista = await this.repository.findAll();
    const total = lista.length;

    const porEstado = {
      ACTIVO: lista.filter((s) => s.estado === 'ACTIVO').length,
      INACTIVO: lista.filter((s) => s.estado === 'INACTIVO').length,
      GRADUADO: lista.filter((s) => s.estado === 'GRADUADO').length,
    };

    const carreras = [...new Set(lista.map((s) => s.carrera))];
    const porCarrera = carreras.map((c) => {
      const deCarrera = lista.filter((s) => s.carrera === c);
      return {
        carrera: c,
        cantidad: deCarrera.length,
        promedio: this.promedioDe(deCarrera),
      };
    });

    const semestres = [...new Set(lista.map((s) => s.semestre))].sort((a, b) => a - b);
    const porSemestre = semestres.map((sem) => ({
      semestre: sem,
      cantidad: lista.filter((s) => s.semestre === sem).length,
    }));

    const ordenados = [...lista].sort((a, b) => b.promedio - a.promedio);
    const resumen = (s?: Student) =>
      s ? { id: s.id, nombre: `${s.nombres} ${s.apellidos}`, carrera: s.carrera, promedio: s.promedio } : null;

    return {
      totalEstudiantes: total,
      promedioGeneral: this.promedioDe(lista),
      porcentajeAprobados: total ? this.redondear((lista.filter((s) => s.promedio >= 51).length / total) * 100) : 0,
      porEstado,
      porCarrera,
      porSemestre,
      mejorPromedio: resumen(ordenados[0]),
      menorPromedio: resumen(ordenados[ordenados.length - 1]),
    };
  }
}
