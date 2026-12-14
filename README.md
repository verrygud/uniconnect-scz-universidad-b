# UniConnect SCZ – Centralizador Académico (Universidades A y B)

Cada universidad guarda la información con **estructuras, nombres de campos y escalas diferentes**. UniConnect API las consulta y, mediante **adaptadores**, entrega todo en un **formato común**.

```
                    ┌───────────────────────────────┐
  Postman  ───────► │ UniConnect API (NestJS) :3000 │
                    │ <<interface>>                 │
                    │ ProveedorUniversitario        │
                    │   ├── UniversidadAAdapter     │
                    │   └── UniversidadBAdapter     │
                    └──────┬─────────────────┬──────┘
                           │ JSON            │ JSON
           ┌───────────────▼──────┐  ┌───────▼────────────────┐
           │ Universidad A :3001  │  │ Universidad B :3002    │
           │ NestJS + TypeORM     │  │ Laravel + Eloquent     │
           │ español, promedio    │  │ inglés, gpa 0–20       │
           │ 0–100                │  │ academic_status 1/2/3  │
           └──────────┬───────────┘  └──────────┬─────────────┘
                      │                         │
              PostgreSQL :5437            MySQL :3309
```

## Estructura del repositorio

```
UniConnect-SCZ/
├── docker-compose.yml                    → levanta todo
├── UniConnect-SCZ.postman_collection.json
├── university-a-api/                     → NestJS + TypeORM + PostgreSQL (primer parcial)
├── university-b-api/                     → Laravel + Eloquent + MySQL (nuevo)
└── uniconnect-api/                       → centralizador con adaptadores (nuevo)
```

## Diferencias entre universidades (nomenclaturas del draw.io)

| Universidad A | Universidad B | Formato común (UniConnect) |
|---|---|---|
| `matricula` (UA-2026-001) | `student_code` (UCB10) | `codigoRegistro` |
| `documento` | `identity_number` | `documento` |
| `nombres` / `apellidos` | `first_name` / `last_name` | `nombres` / `apellidos` |
| `carrera` | `program` (en inglés) | `carrera` (en español) |
| `semestre` | `academic_level` | `semestre` |
| `promedio` (0–100) | `gpa` (0–20) | `promedio` (0–100) → gpa × 5 |
| `estado` ('ACTIVO'…) | `academic_status` (1, 2, 3) | `estado` ('ACTIVO', 'INACTIVO', 'GRADUADO') |

Ejemplo: `UCB10`, Jose Martinez, gpa 17, academic_status 1 → en UniConnect: promedio 85, estado ACTIVO.

## Endpoints de UniConnect API (puerto 3000)

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/universidades` | Universidades conectadas y si están disponibles |
| GET | `/api/estudiantes` | Estudiantes de A y B en formato común |
| GET | `/api/estudiantes/universidad/:universidad` | Solo una universidad (A o B) |
| GET | `/api/estudiantes/:universidad/:codigoRegistro` | Un estudiante (ej. `/B/UCB10`) |

Si una universidad está caída, `/api/estudiantes` igual devuelve las demás e indica cuál falló.

## Patrones y principios aplicados

- **Adapter**: `UniversidadAAdapter` y `UniversidadBAdapter` traducen cada formato al formato común.
- **Repository**: en la Universidad A (`StudentsRepository` + TypeORM) y en la B (`StudentRepositoryInterface` + Eloquent).
- **Inversión de dependencias (SOLID)**: `EstudiantesService` depende de la interfaz `ProveedorUniversitario` (token `PROVEEDORES_UNIVERSITARIOS`), no de cada universidad.
- **Abierto/Cerrado (SOLID)**: para sumar la Universidad C se crea `UniversidadCAdapter` y se registra en `estudiantes.module.ts`, sin modificar el servicio.

## Cómo ejecutarlo

Requisito: **Docker Desktop** abierto ("Engine running").

```bash
docker compose up -d --build
```

La primera vez tarda varios minutos (descarga imágenes e instala dependencias). Luego:

- Universidad A → http://localhost:3001/api/students
- Universidad B → http://localhost:3002/api/students
- UniConnect API → http://localhost:3000/api/estudiantes

Para detener: `docker compose down` (los datos se conservan en los volúmenes).
