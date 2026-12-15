# UniConnect SCZ – Centralizador Académico (Universidades A y B)

Cada universidad guarda la información con **estructuras, nombres de campos y escalas diferentes**. UniConnect API las consulta y, mediante **adaptadores**, entrega todo en un **formato común**.

```
                    ┌───────────────────────────────┐
  Postman  ───────► │ UniConnect API (NestJS) :3000 │
                    │ <<interface>>                 │
                    │ ProveedorUniversitario        │
                    │ → AcademicRecord              │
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

| Universidad A | Universidad B | Contrato `AcademicRecord` |
|---|---|---|
| `matricula` (UA-2026-001) | `student_code` (UCB10) | `codigoRegistro` |
| `documento` | `identity_number` | `documento` |
| `nombres` / `apellidos` | `first_name` / `last_name` | `nombres` / `apellidos` |
| `carrera` | `program` (en inglés) | `carrera` (en español) |
| `semestre` | `academic_level` | `semestre` |
| `promedio` (0–100) | `gpa` (0–20) | `promedio` (0–100) → gpa × 5 |
| `estado` ('ACTIVO'…) | `academic_status` (1, 2, 3) | `estado` ('ACTIVO', 'INACTIVO', 'GRADUADO') |

Ejemplo: `UCB10`, Jose Martinez, gpa 17, academic_status 1 → en UniConnect: promedio 85, estado ACTIVO.

## Patrón Adapter y contrato `AcademicRecord`

El diseño consolidado está en `uniconnect-api/src/contracts/academic-record.interface.ts`. Toda universidad debe entregarse al centralizador con esa forma, sin importar su tecnología, sus nombres de campos o sus escalas.

| Rol del patrón | Clase / archivo | Qué hace |
|---|---|---|
| **Target** | `ProveedorUniversitario` (`contracts/proveedor-universitario.interface.ts`) | Interfaz que espera el centralizador |
| **Adaptee** | `UniversidadAClient`, `UniversidadBClient` | Se comunican por HTTP con cada universidad y devuelven su formato nativo |
| **Adapter** | `UniversidadAAdapter`, `UniversidadBAdapter` | Implementan el Target y transforman el formato nativo a `AcademicRecord` |
| **Client** | `AcademicRecordsService` | Solo conoce el contrato; nunca ve el formato de cada universidad |

Cada registro transformado pasa por `validarAcademicRecord()` (`contracts/academic-record.validator.ts`). Si no cumple el contrato (por ejemplo, un promedio fuera de 0–100 o un estado desconocido), se descarta y se registra una advertencia en el log.

Cada registro guarda también su `origen` (universidad, sistema, id original, promedio y escala originales), para saber cómo era el dato antes de transformarlo.

```
uniconnect-api/src/
├── contracts/
│   ├── academic-record.interface.ts      → contrato consolidado AcademicRecord
│   ├── academic-record.validator.ts      → validación del contrato
│   └── proveedor-universitario.interface.ts → Target + token PROVEEDORES_UNIVERSITARIOS
├── universities/
│   ├── universidad-a/  (types, client = Adaptee, adapter = Adapter, spec)
│   └── universidad-b/  (types, client = Adaptee, adapter = Adapter, spec)
└── academic-records/   (service = Client, controller, module)
```

## Endpoints de UniConnect API (puerto 3000)

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/universidades` | Universidades conectadas y si están disponibles |
| GET | `/api/registros-academicos` | Registros de A y B con el contrato `AcademicRecord` |
| GET | `/api/registros-academicos/universidad/:universidad` | Solo una universidad (A o B) |
| GET | `/api/registros-academicos/:universidad/:codigoRegistro` | Un registro (ej. `/B/UCB10`) |

Si una universidad está caída, `/api/registros-academicos` igual devuelve las demás e indica cuál falló.

## Pruebas unitarias

```bash
docker compose run --rm uniconnect-api npm test -- --verbose
```

15 pruebas: validación del contrato, transformación de cada adaptador (gpa 17 → promedio 85, academic_status → estado, program → carrera) y comportamiento del centralizador.

## Otros patrones y principios aplicados

- **Repository**: en la Universidad A (`StudentsRepository` + TypeORM) y en la B (`StudentRepositoryInterface` + Eloquent).
- **Inversión de dependencias (SOLID)**: `AcademicRecordsService` depende de la interfaz `ProveedorUniversitario` (token `PROVEEDORES_UNIVERSITARIOS`), no de cada universidad.
- **Abierto/Cerrado (SOLID)**: para sumar la Universidad C se crean `UniversidadCClient` y `UniversidadCAdapter` y se registran en `academic-records.module.ts`, sin modificar el servicio.

## Cómo ejecutarlo

Requisito: **Docker Desktop** abierto ("Engine running").

```bash
docker compose up -d --build
```

La primera vez tarda varios minutos (descarga imágenes e instala dependencias). Luego:

- Universidad A → http://localhost:3001/api/students
- Universidad B → http://localhost:3002/api/students
- UniConnect API → http://localhost:3000/api/registros-academicos

Para detener: `docker compose down` (los datos se conservan en los volúmenes).
