import {
  IsEmail,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsString,
  Max,
  Min,
} from 'class-validator';

// DTO: define y valida los datos que llegan en el body del POST
export class CreateStudentDto {
  @IsString({ message: 'nombres debe ser texto' })
  @IsNotEmpty({ message: 'nombres es obligatorio' })
  nombres!: string;

  @IsString({ message: 'apellidos debe ser texto' })
  @IsNotEmpty({ message: 'apellidos es obligatorio' })
  apellidos!: string;

  @IsString({ message: 'matricula debe ser texto' })
  @IsNotEmpty({ message: 'matricula es obligatoria' })
  matricula!: string;

  @IsString({ message: 'carrera debe ser texto' })
  @IsNotEmpty({ message: 'carrera es obligatoria' })
  carrera!: string;

  @IsInt({ message: 'semestre debe ser un número entero' })
  @Min(1, { message: 'semestre mínimo es 1' })
  @Max(10, { message: 'semestre máximo es 10' })
  semestre!: number;

  @IsNumber({}, { message: 'promedio debe ser numérico' })
  @Min(0, { message: 'promedio mínimo es 0' })
  @Max(100, { message: 'promedio máximo es 100' })
  promedio!: number;

  @IsString({ message: 'documento debe ser texto' })
  @IsNotEmpty({ message: 'documento es obligatorio' })
  documento!: string;

  @IsEmail({}, { message: 'email no tiene un formato válido' })
  email!: string;

  @IsIn(['ACTIVO', 'INACTIVO', 'GRADUADO'], {
    message: 'estado debe ser ACTIVO, INACTIVO o GRADUADO',
  })
  estado!: 'ACTIVO' | 'INACTIVO' | 'GRADUADO';
}
