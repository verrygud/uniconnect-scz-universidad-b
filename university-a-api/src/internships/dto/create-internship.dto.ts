import { IsEnum, IsInt, IsNotEmpty, IsString, Max, Min } from 'class-validator';
import { Modalidad } from '../entities/internship-application.entity';

export class CreateInternshipDto {
  @IsString()
  @IsNotEmpty({ message: 'La matrícula es obligatoria' })
  matricula: string;

  @IsString()
  @IsNotEmpty({ message: 'La empresa no puede estar vacía (RN06)' })
  empresa: string;

  @IsString()
  @IsNotEmpty({ message: 'El área no puede estar vacía (RN06)' })
  area: string;

  @IsInt({ message: 'Las horas deben ser un número entero' })
  @Min(120, { message: 'La duración debe ser de 120 a 480 horas (RN05)' })
  @Max(480, { message: 'La duración debe ser de 120 a 480 horas (RN05)' })
  horas: number;

  @IsEnum(Modalidad, { message: 'Modalidad inválida: PRESENCIAL, REMOTA o HIBRIDA' })
  modalidad: Modalidad;
}
