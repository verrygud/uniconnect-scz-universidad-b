<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreStudentRequest;
use App\Services\StudentService;
use Illuminate\Http\JsonResponse;

// El controlador solo recibe la petición HTTP y delega en el servicio
class StudentController extends Controller
{
    public function __construct(
        private readonly StudentService $service,
    ) {}

    // GET /api/students
    public function index(): JsonResponse
    {
        return response()->json($this->service->findAll());
    }

    // GET /api/students/{id}
    public function show(int $id): JsonResponse
    {
        return response()->json($this->service->findById($id));
    }

    // GET /api/students/code/{studentCode}
    public function showByCode(string $studentCode): JsonResponse
    {
        return response()->json($this->service->findByCode($studentCode));
    }

    // GET /api/students/status/{academicStatus}
    public function byStatus(int $academicStatus): JsonResponse
    {
        return response()->json($this->service->findByStatus($academicStatus));
    }

    // POST /api/students
    public function store(StoreStudentRequest $request): JsonResponse
    {
        return response()->json($this->service->create($request->validated()), 201);
    }
}
