import { IsEnum } from 'class-validator';
import { EstadoSolicitud } from '../entities/internship-application.entity';

export class UpdateStatusDto {
  @IsEnum(EstadoSolicitud, { message: 'Estado inválido: APROBADA o RECHAZADA' })
  estado: EstadoSolicitud;
}
