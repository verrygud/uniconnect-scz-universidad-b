# Universidad B API (Laravel + Eloquent + MySQL)

Servicio universitario B de UniConnect SCZ. Usa la **nomenclatura en inglés** definida en el draw.io.

| Dato | Valor |
|---|---|
| Framework | Laravel 13 (PHP 8.4) |
| ORM | Eloquent |
| Base de datos | MySQL 8.4 (puerto 3309 en tu PC) |
| Puerto de la API | 3002 |

## Campos del estudiante

| Campo | Ejemplo | Descripción |
|---|---|---|
| `student_code` | UCB10 | Código del estudiante |
| `identity_number` | 4545448SC | Documento de identidad |
| `first_name` / `last_name` | Jose / Martinez | Nombre y apellido |
| `program` | System Engineering | Carrera (en inglés) |
| `academic_level` | 3 | Semestre |
| `gpa` | 17 | Promedio, escala **0 a 20** |
| `academic_status` | 1 | 1 = ACTIVE, 2 = INACTIVE, 3 = GRADUATED |

## Endpoints

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/students` | Listar estudiantes |
| GET | `/api/students/{id}` | Buscar por id |
| GET | `/api/students/code/{student_code}` | Buscar por código (ej. UCB10) |
| GET | `/api/students/status/{academic_status}` | Filtrar por estado (1, 2 o 3) |
| POST | `/api/students` | Registrar estudiante (valida gpa 0–20, academic_status 1–3) |

## Arquitectura (patrón Repository)

```
app/
├── Models/Student.php                          → modelo Eloquent (tabla students)
├── Repositories/StudentRepositoryInterface.php → contrato de acceso a datos
├── Repositories/EloquentStudentRepository.php  → implementación con Eloquent
├── Services/StudentService.php                 → lógica de negocio
├── Http/Requests/StoreStudentRequest.php       → validación del POST
├── Http/Controllers/StudentController.php      → recibe la petición y delega
└── Providers/AppServiceProvider.php            → bind del contrato a la implementación
```

Se ejecuta con Docker desde la carpeta raíz del proyecto (`docker compose up -d --build`).
