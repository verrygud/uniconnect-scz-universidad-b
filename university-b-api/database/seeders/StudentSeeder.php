<?php

namespace Database\Seeders;

use App\Models\Student;
use Illuminate\Database\Seeder;

// Estudiantes de referencia de la Universidad B (gpa de 0 a 20; academic_status 1/2/3)
class StudentSeeder extends Seeder
{
    public function run(): void
    {
        $students = [
            ['student_code' => 'UCB10', 'identity_number' => '4545448SC', 'first_name' => 'Jose', 'last_name' => 'Martinez', 'program' => 'System Engineering', 'academic_level' => 3, 'gpa' => 17, 'academic_status' => 1],
            ['student_code' => 'UCB11', 'identity_number' => '5123987SC', 'first_name' => 'Andrea', 'last_name' => 'Flores', 'program' => 'System Engineering', 'academic_level' => 7, 'gpa' => 18.5, 'academic_status' => 1],
            ['student_code' => 'UCB12', 'identity_number' => '6234871SC', 'first_name' => 'Miguel', 'last_name' => 'Rojas', 'program' => 'Law', 'academic_level' => 5, 'gpa' => 14, 'academic_status' => 1],
            ['student_code' => 'UCB13', 'identity_number' => '7345612SC', 'first_name' => 'Camila', 'last_name' => 'Suarez', 'program' => 'Business Administration', 'academic_level' => 10, 'gpa' => 16, 'academic_status' => 3],
            ['student_code' => 'UCB14', 'identity_number' => '8456723LP', 'first_name' => 'Diego', 'last_name' => 'Vaca', 'program' => 'Commercial Engineering', 'academic_level' => 2, 'gpa' => 11, 'academic_status' => 2],
            ['student_code' => 'UCB15', 'identity_number' => '9567834SC', 'first_name' => 'Valeria', 'last_name' => 'Gutierrez', 'program' => 'Industrial Engineering', 'academic_level' => 6, 'gpa' => 15.5, 'academic_status' => 1],
            ['student_code' => 'UCB16', 'identity_number' => '3678945CB', 'first_name' => 'Rodrigo', 'last_name' => 'Antelo', 'program' => 'System Engineering', 'academic_level' => 9, 'gpa' => 19, 'academic_status' => 1],
            ['student_code' => 'UCB17', 'identity_number' => '4789056SC', 'first_name' => 'Lucia', 'last_name' => 'Paz', 'program' => 'Law', 'academic_level' => 10, 'gpa' => 17.5, 'academic_status' => 3],
            ['student_code' => 'UCB18', 'identity_number' => '5890167SC', 'first_name' => 'Fernando', 'last_name' => 'Chavez', 'program' => 'Business Administration', 'academic_level' => 4, 'gpa' => 9.5, 'academic_status' => 2],
            ['student_code' => 'UCB19', 'identity_number' => '6901278BE', 'first_name' => 'Daniela', 'last_name' => 'Terrazas', 'program' => 'Commercial Engineering', 'academic_level' => 8, 'gpa' => 13, 'academic_status' => 1],
        ];

        foreach ($students as $student) {
            Student::query()->updateOrCreate(
                ['student_code' => $student['student_code']],
                $student,
            );
        }
    }
}
