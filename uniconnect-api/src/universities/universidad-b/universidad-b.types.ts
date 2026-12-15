// Formato NATIVO de la Universidad B (Laravel + Eloquent + MySQL)
// Nomenclatura en inglés, gpa de 0 a 20, academic_status numérico
export interface StudentUniversidadB {
  id: number;
  student_code: string;
  identity_number: string;
  first_name: string;
  last_name: string;
  program: string;
  academic_level: number;
  gpa: number;
  academic_status: number; // 1 = ACTIVE, 2 = INACTIVE, 3 = GRADUATED
}

export interface StudentListResponseB {
  total: number;
  students: StudentUniversidadB[];
}
