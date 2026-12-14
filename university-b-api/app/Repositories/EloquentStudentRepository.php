<?php

namespace App\Repositories;

use App\Models\Student;
use Illuminate\Support\Collection;

// Implementación concreta del contrato usando Eloquent + MySQL
class EloquentStudentRepository implements StudentRepositoryInterface
{
    public function findAll(): Collection
    {
        return Student::query()->orderBy('id')->get();
    }

    public function findById(int $id): ?Student
    {
        return Student::query()->find($id);
    }

    public function findByCode(string $studentCode): ?Student
    {
        return Student::query()->where('student_code', $studentCode)->first();
    }

    public function findByStatus(int $academicStatus): Collection
    {
        return Student::query()
            ->where('academic_status', $academicStatus)
            ->orderBy('id')
            ->get();
    }

    public function create(array $data): Student
    {
        return Student::query()->create($data);
    }
}
