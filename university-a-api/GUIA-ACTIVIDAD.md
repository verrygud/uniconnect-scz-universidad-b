# Actividad: Primer servicio académico – UniConnect SCZ (Universidad A)

## Cómo ejecutar

```bash
cd university-a-api
npm install
npm run start:dev
```

La API queda en `http://localhost:3001/api`.

En Postman: **Import** → `UniConnect-UniversidadA.postman_collection.json`. Ahí están todas las pruebas, tanto las correctas como las de error.

## Estructura (separación de responsabilidades)

```
src/students/
├── interfaces/student.interface.ts   → forma del estudiante (lo hizo el ingeniero)
├── data/students.data.ts             → 12 estudiantes de prueba en memoria
├── dto/create-student.dto.ts         → validación del body del POST
├── dto/promedio-query.dto.ts         → validación de ?minimo=
├── students.controller.ts            → recibe la petición HTTP y delega
├── students.service.ts               → lógica: filtros, búsquedas, estadística
└── students.module.ts                → une el controller con el service
```

- **Controller**: solo define rutas, lee parámetros y llama al service. No tiene lógica.
- **Service**: hace los filtros y cálculos, y lanza los errores (`NotFoundException`, `BadRequestException`).
- **Validación**: `ValidationPipe` global en `main.ts` + DTOs con `class-validator` + `ParseIntPipe` en los parámetros numéricos.

## Los 5 endpoints de la actividad

| # | Método y ruta | Qué hace | Errores que maneja |
|---|---|---|---|
| 1 | `GET /api/students/semestre/:semestre` | Estudiantes de ese semestre | 400 si no es número o está fuera de 1–10; 404 si no hay nadie |
| 2 | `GET /api/students/carrera/:carrera` | Por carrera, sin importar mayúsculas ni tildes y aceptando parte del nombre (`sistemas`) | 400 si tiene menos de 3 letras; 404 si no hay nadie |
| 3 | `GET /api/students/graduados` | Estudiantes con estado `GRADUADO` | — |
| 4 | `GET /api/students/promedio?minimo=80` | Promedio ≥ mínimo, ordenados de mayor a menor | 400 si falta `minimo`, si no es número o si está fuera de 0–100 |
| 5 | `GET /api/students/estadisticas` | Total, promedio general, % de aprobados (≥51), conteo por estado, carrera y semestre, mejor y peor promedio | — |

Endpoints base: `GET /api/students`, `GET /api/students/:id` y `POST /api/students`.

> Las rutas fijas (`graduados`, `estadisticas`…) están declaradas **antes** de `:id` en el controller. Si estuvieran después, Nest tomaría "graduados" como si fuera un id.

## Capturas recomendadas para el PDF

Por cada endpoint, una captura con la respuesta **200** y otra con un **error** (400/404). Las peticiones ya están nombradas así en la colección de Postman.

---

# Primer parcial: módulo `internships` (pasantías)

## Cómo ejecutar (con PostgreSQL)

```bash
cd university-a-api
docker compose up -d      # levanta PostgreSQL (usuario/clave postgres, BD universidad_a)
npm install
npm run start:dev
```

Al arrancar, TypeORM crea las tablas `students` e `internship_applications`, y se cargan los estudiantes iniciales (incluidos UA-2026-001 a UA-2026-004).

## Arquitectura (patrón Repository)

```
src/students/
├── entities/student.entity.ts                    → tabla students
├── repositories/students.repository.ts           → contrato + token STUDENTS_REPOSITORY
└── repositories/typeorm-students.repository.ts   → implementación con TypeORM

src/internships/
├── entities/internship-application.entity.ts     → tabla internship_applications
├── dto/create-internship.dto.ts                  → validación del POST
├── dto/update-status.dto.ts                      → validación del PATCH
├── repositories/internships.repository.ts        → contrato + token INTERNSHIPS_REPOSITORY
├── repositories/typeorm-internships.repository.ts→ implementación con TypeORM
├── internships.service.ts                        → reglas RN01–RN07 y transiciones de estado
├── internships.controller.ts                     → endpoints /api/internships
└── internships.module.ts                         → registra el proveedor del token
```

`InternshipsService` reutiliza `StudentsService.findByMatricula()` (exportado por `StudentsModule`) para validar la matrícula.

## Códigos HTTP

| Situación | Código |
|---|---|
| Registro correcto | 201 |
| Matrícula inexistente (RN01) | 404 |
| No ACTIVO, semestre < 5 o promedio < 80 (RN02–RN04) | 422: los datos son válidos, pero el estudiante no cumple los requisitos |
| Horas fuera de 120–480 o empresa/área vacías (RN05, RN06) | 400 |
| Ya tiene solicitud PENDIENTE o APROBADA (RN07) | 409 |
| Cambiar estado de una solicitud ya APROBADA o RECHAZADA | 409 |
| Solicitud inexistente | 404 |

En Postman, la carpeta **Pasantías (primer parcial)** tiene los casos CP01–CP12 en orden.
