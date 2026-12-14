<?php

namespace App\Services;

use App\Models\Student;
use App\Repositories\StudentRepositoryInterface;

// Lógica de negocio de estudiantes. Recibe el repositorio por inyección de dependencias.
class StudentService
{
    public function __construct(
        private readonly StudentRepositoryInterface $repository,
    ) {}

    public function findAll(): array
    {
        $students = $this->repository->findAll();

        return ['total' => $students->count(), 'students' => $students];
    }

    public function findById(int $id): Student
    {
        $student = $this->repository->findById($id);
        if (! $student) {
            abort(404, "Student with id {$id} not found");
        }

        return $student;
    }

    public function findByCode(string $studentCode): Student
    {
        $student = $this->repository->findByCode(strtoupper(trim($studentCode)));
        if (! $student) {
            abort(404, "Student with code {$studentCode} not found");
        }

        return $student;
    }

    public function findByStatus(int $academicStatus): array
    {
        if (! in_array($academicStatus, [Student::STATUS_ACTIVE, Student::STATUS_INACTIVE, Student::STATUS_GRADUATED], true)) {
            abort(400, 'academic_status must be 1 (ACTIVE), 2 (INACTIVE) or 3 (GRADUATED)');
        }
        $students = $this->repository->findByStatus($academicStatus);

        return ['academic_status' => $academicStatus, 'total' => $students->count(), 'students' => $students];
    }

    public function create(array $data): Student
    {
        $data['student_code'] = strtoupper(trim($data['student_code']));

        return $this->repository->create($data);
    }
}
