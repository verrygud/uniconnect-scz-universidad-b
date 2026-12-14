<?php

namespace App\Repositories;

use App\Models\Student;
use Illuminate\Support\Collection;

// Contrato de acceso a datos: el servicio depende de esta interfaz, no de Eloquent
interface StudentRepositoryInterface
{
    public function findAll(): Collection;

    public function findById(int $id): ?Student;

    public function findByCode(string $studentCode): ?Student;

    public function findByStatus(int $academicStatus): Collection;

    public function create(array $data): Student;
}
