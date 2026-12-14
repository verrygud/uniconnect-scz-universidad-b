import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

export type EstadoEstudiante = 'ACTIVO' | 'INACTIVO' | 'GRADUADO';

// Entidad que representa la tabla "students" en PostgreSQL
@Entity('students')
export class Student {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombres: string;

  @Column()
  apellidos: string;

  @Column({ unique: true })
  matricula: string;

  @Column()
  carrera: string;

  @Column('int')
  semestre: number;

  @Column('float')
  promedio: number;

  @Column()
  documento: string;

  @Column()
  email: string;

  @Column({ type: 'enum', enum: ['ACTIVO', 'INACTIVO', 'GRADUADO'] })
  estado: EstadoEstudiante;
}
