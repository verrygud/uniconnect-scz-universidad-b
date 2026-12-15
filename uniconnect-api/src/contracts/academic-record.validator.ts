import {
  AcademicRecord,
  ESCALA_PROMEDIO,
  ESTADOS_ACADEMICOS,
} from './academic-record.interface';

// Se lanza cuando un adaptador produce un registro que no cumple el contrato
export class ContratoAcademicoError extends Error {
  constructor(
    readonly codigoRegistro: string,
    readonly violaciones: string[],
  ) {
    super(`El registro ${codigoRegistro || '(sin código)'} no cumple el contrato AcademicRecord: ${violaciones.join('; ')}`);
  }
}

const textoVacio = (valor: unknown) => typeof valor !== 'string' || valor.trim() === '';

// Verifica en tiempo de ejecución que el registro transformado respete el contrato
export function validarAcademicRecord(registro: AcademicRecord): AcademicRecord {
  const violaciones: string[] = [];

  if (textoVacio(registro.codigoRegistro)) violaciones.push('codigoRegistro es obligatorio');
  if (!['A', 'B', 'C'].includes(registro.universidad)) violaciones.push('universidad debe ser A, B o C');
  if (textoVacio(registro.documento)) violaciones.push('documento es obligatorio');
  if (textoVacio(registro.nombres)) violaciones.push('nombres es obligatorio');
  if (textoVacio(registro.apellidos)) violaciones.push('apellidos es obligatorio');
  if (textoVacio(registro.carrera)) violaciones.push('carrera es obligatoria');
  if (!Number.isInteger(registro.semestre) || registro.semestre < 1 || registro.semestre > 12) {
    violaciones.push('semestre debe ser un entero entre 1 y 12');
  }
  if (
    typeof registro.promedio !== 'number' ||
    Number.isNaN(registro.promedio) ||
    registro.promedio < ESCALA_PROMEDIO.minimo ||
    registro.promedio > ESCALA_PROMEDIO.maximo
  ) {
    violaciones.push(`promedio debe estar entre ${ESCALA_PROMEDIO.minimo} y ${ESCALA_PROMEDIO.maximo}`);
  }
  if (!ESTADOS_ACADEMICOS.includes(registro.estado)) {
    violaciones.push(`estado debe ser ${ESTADOS_ACADEMICOS.join(', ')}`);
  }

  if (violaciones.length > 0) {
    throw new ContratoAcademicoError(registro.codigoRegistro, violaciones);
  }
  return registro;
}
