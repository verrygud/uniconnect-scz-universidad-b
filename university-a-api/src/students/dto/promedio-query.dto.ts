import { Type } from 'class-transformer';
import { IsDefined, IsNumber, Max, Min } from 'class-validator';

// Valida el query param: /api/students/promedio?minimo=80
export class PromedioQueryDto {
  @IsDefined({ message: 'el parámetro minimo es obligatorio (ej: ?minimo=80)' })
  @Type(() => Number)
  @IsNumber({}, { message: 'minimo debe ser un número' })
  @Min(0, { message: 'minimo no puede ser menor a 0' })
  @Max(100, { message: 'minimo no puede ser mayor a 100' })
  minimo!: number;
}
