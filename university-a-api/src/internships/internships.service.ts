import {
  BadRequestException,
  ConflictException,
  Inject,
  Injectable,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { CreateInternshipDto } from './dto/create-internship.dto';
import { UpdateStatusDto } from './dto/update-status.dto';
import {
  EstadoSolicitud,
  Modalidad,
} from './entities/internship-application.entity';
import { INTERNSHIPS_REPOSITORY } from './repositories/internships.repository';
import type { InternshipsRepository } from './repositories/internships.repository';
import { StudentsService } from '../students/students.service';

@Injectable()
export class InternshipsService {
  constructor(
    @Inject(INTERNSHIPS_REPOSITORY)
    private readonly internshipsRepository: InternshipsRepository,
    private readonly studentsService: StudentsService, // reutiliza el módulo students
  ) {}

  // RN01: reutiliza StudentsService; lanza 404 si la matrícula no existe
  private obtenerEstudiante(matricula: string) {
    return this.studentsService.findByMatricula(matricula);
  }

  async create(dto: CreateInternshipDto) {
    const matricula = dto.matricula?.trim();
    const empresa = dto.empresa?.trim();
    const area = dto.area?.trim();

    if (!matricula) {
      throw new BadRequestException('La matrícula es obligatoria');
    }
    if (!empresa || !area) {
      throw new BadRequestException('La empresa y el área no pueden estar vacías (RN06)');
    }
    if (!Number.isInteger(dto.horas) || dto.horas < 120 || dto.horas > 480) {
      throw new BadRequestException('La duración debe ser de 120 a 480 horas (RN05)');
    }
    if (!Object.values(Modalidad).includes(dto.modalidad)) {
      throw new BadRequestException('Modalidad inválida: PRESENCIAL, REMOTA o HIBRIDA');
    }

    const student = await this.obtenerEstudiante(matricula);
    const matriculaOficial = student.matricula; // se guarda tal como está registrada

    if (student.estado !== 'ACTIVO') {
      throw new UnprocessableEntityException(
        `El estudiante debe estar ACTIVO; su estado es ${student.estado} (RN02)`,
      );
    }
    if (student.semestre < 5) {
      throw new UnprocessableEntityException(
        'El estudiante debe cursar quinto semestre o superior (RN03)',
      );
    }
    if (student.promedio < 80) {
      throw new UnprocessableEntityException(
        'El estudiante debe tener promedio igual o superior a 80 (RN04)',
      );
    }

    const existente =
      await this.internshipsRepository.findActiveByMatricula(matriculaOficial);
    if (existente) {
      throw new ConflictException(
        `Ya existe una solicitud ${existente.estado} para la matrícula ${matriculaOficial} (RN07)`,
      );
    }

    return this.internshipsRepository.create({
      matricula: matriculaOficial,
      empresa,
      area,
      horas: dto.horas,
      modalidad: dto.modalidad,
      estado: EstadoSolicitud.PENDIENTE,
    });
  }

  findAll() {
    return this.internshipsRepository.findAll();
  }

  async findOne(id: number) {
    const solicitud = await this.internshipsRepository.findById(id);
    if (!solicitud) {
      throw new NotFoundException(`No existe la solicitud con id ${id}`);
    }
    return solicitud;
  }

  async findByMatricula(matricula: string) {
    const student = await this.obtenerEstudiante(matricula);
    return this.internshipsRepository.findByMatricula(student.matricula);
  }

  async updateStatus(id: number, dto: UpdateStatusDto) {
    const nuevo = dto.estado;
    if (nuevo !== EstadoSolicitud.APROBADA && nuevo !== EstadoSolicitud.RECHAZADA) {
      throw new BadRequestException('El estado solo puede cambiar a APROBADA o RECHAZADA');
    }

    const solicitud = await this.findOne(id);
    if (solicitud.estado !== EstadoSolicitud.PENDIENTE) {
      throw new ConflictException(
        `La solicitud ya está ${solicitud.estado} y no puede cambiar de estado`,
      );
    }

    return this.internshipsRepository.updateStatus(id, nuevo);
  }
}
