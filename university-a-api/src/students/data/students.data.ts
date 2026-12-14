import { student } from '../interfaces/student.interface';

// Datos iniciales: se cargan en PostgreSQL al arrancar si aún no existen (ver StudentsService.onModuleInit)
export const STUDENTS: student[] = [
  { id: 1, nombres: 'Ana María', apellidos: 'Rojas Suárez', matricula: 'UA-2021001', carrera: 'Ingeniería de Sistemas', semestre: 8, promedio: 88, documento: '7845123', email: 'ana.rojas@unia.edu.bo', estado: 'ACTIVO' },
  { id: 2, nombres: 'Carlos', apellidos: 'Mendoza Vaca', matricula: 'UA-2022014', carrera: 'Ingeniería de Sistemas', semestre: 5, promedio: 72, documento: '8123456', email: 'carlos.mendoza@unia.edu.bo', estado: 'ACTIVO' },
  { id: 3, nombres: 'Lucía', apellidos: 'Gutiérrez Parada', matricula: 'UA-2019033', carrera: 'Derecho', semestre: 10, promedio: 91, documento: '6987412', email: 'lucia.gutierrez@unia.edu.bo', estado: 'GRADUADO' },
  { id: 4, nombres: 'José Luis', apellidos: 'Áñez Justiniano', matricula: 'UA-2023007', carrera: 'Administración de Empresas', semestre: 3, promedio: 65, documento: '9012345', email: 'jose.anez@unia.edu.bo', estado: 'ACTIVO' },
  { id: 5, nombres: 'Mariana', apellidos: 'Saucedo Ribera', matricula: 'UA-2020021', carrera: 'Ingeniería Comercial', semestre: 7, promedio: 79, documento: '7456321', email: 'mariana.saucedo@unia.edu.bo', estado: 'INACTIVO' },
  { id: 6, nombres: 'Diego', apellidos: 'Peña Montaño', matricula: 'UA-2018045', carrera: 'Ingeniería de Sistemas', semestre: 10, promedio: 84, documento: '6541239', email: 'diego.pena@unia.edu.bo', estado: 'GRADUADO' },
  { id: 7, nombres: 'Valeria', apellidos: 'Cuéllar Antelo', matricula: 'UA-2022030', carrera: 'Derecho', semestre: 5, promedio: 93, documento: '8345671', email: 'valeria.cuellar@unia.edu.bo', estado: 'ACTIVO' },
  { id: 8, nombres: 'Fernando', apellidos: 'Chávez Rocha', matricula: 'UA-2024002', carrera: 'Ingeniería Comercial', semestre: 1, promedio: 45, documento: '9234567', email: 'fernando.chavez@unia.edu.bo', estado: 'ACTIVO' },
  { id: 9, nombres: 'Gabriela', apellidos: 'Moreno Céspedes', matricula: 'UA-2019018', carrera: 'Administración de Empresas', semestre: 10, promedio: 76, documento: '7012398', email: 'gabriela.moreno@unia.edu.bo', estado: 'GRADUADO' },
  { id: 10, nombres: 'Rodrigo', apellidos: 'Salvatierra Paz', matricula: 'UA-2023019', carrera: 'Ingeniería de Sistemas', semestre: 3, promedio: 81, documento: '8901234', email: 'rodrigo.salvatierra@unia.edu.bo', estado: 'ACTIVO' },
  { id: 11, nombres: 'Daniela', apellidos: 'Terrazas Égüez', matricula: 'UA-2021040', carrera: 'Derecho', semestre: 7, promedio: 69, documento: '7789012', email: 'daniela.terrazas@unia.edu.bo', estado: 'INACTIVO' },
  { id: 12, nombres: 'Miguel Ángel', apellidos: 'Ortiz Lijerón', matricula: 'UA-2022011', carrera: 'Ingeniería Comercial', semestre: 5, promedio: 86, documento: '8567890', email: 'miguel.ortiz@unia.edu.bo', estado: 'ACTIVO' },
  // Datos académicos de referencia del primera evaluacion
  { id: 13, nombres: 'Carlos', apellidos: 'Perez', matricula: 'UA-2026-001', carrera: 'Ingeniería de Sistemas', semestre: 7, promedio: 85, documento: '9100001', email: 'carlos.perez@unia.edu.bo', estado: 'ACTIVO' },
  { id: 14, nombres: 'Maria', apellidos: 'Lopez', matricula: 'UA-2026-002', carrera: 'Ingeniería de Sistemas', semestre: 5, promedio: 92, documento: '9100002', email: 'maria.lopez@unia.edu.bo', estado: 'ACTIVO' },
  { id: 15, nombres: 'Luis', apellidos: 'Rojas', matricula: 'UA-2026-003', carrera: 'Ingeniería de Sistemas', semestre: 3, promedio: 76, documento: '9100003', email: 'luis.rojas@unia.edu.bo', estado: 'INACTIVO' },
  { id: 16, nombres: 'Ana', apellidos: 'Vargas', matricula: 'UA-2026-004', carrera: 'Ingeniería de Sistemas', semestre: 10, promedio: 88, documento: '9100004', email: 'ana.vargas@unia.edu.bo', estado: 'GRADUADO' },
];
