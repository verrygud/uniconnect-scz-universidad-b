import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

export enum Modalidad {
  PRESENCIAL = 'PRESENCIAL',
  REMOTA = 'REMOTA',
  HIBRIDA = 'HIBRIDA',
}

export enum EstadoSolicitud {
  PENDIENTE = 'PENDIENTE',
  APROBADA = 'APROBADA',
  RECHAZADA = 'RECHAZADA',
}

@Entity('internship_applications')
export class InternshipApplication {
  @PrimaryGeneratedColumn()
  id: number;

  // Relación con el estudiante por matrícula (se valida contra el módulo students)
  @Column()
  matricula: string;

  @Column()
  empresa: string;

  @Column()
  area: string;

  @Column('int')
  horas: number;

  @Column({ type: 'enum', enum: Modalidad })
  modalidad: Modalidad;

  @Column({
    type: 'enum',
    enum: EstadoSolicitud,
    default: EstadoSolicitud.PENDIENTE,
  })
  estado: EstadoSolicitud;

  @CreateDateColumn({ name: 'fecha_solicitud', type: 'timestamptz' })
  fechaSolicitud: Date;
}
