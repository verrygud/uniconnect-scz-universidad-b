// Cliente HTTP mínimo (fetch nativo de Node) con tiempo límite
export class UniversidadNoDisponibleError extends Error {}

export async function obtenerJson<T>(url: string): Promise<T | null> {
  let respuesta: Response;
  try {
    respuesta = await fetch(url, {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(5000),
    });
  } catch {
    throw new UniversidadNoDisponibleError(`No se pudo conectar con ${url}`);
  }

  if (respuesta.status === 404) return null;
  if (!respuesta.ok) {
    throw new UniversidadNoDisponibleError(`${url} respondió HTTP ${respuesta.status}`);
  }
  return (await respuesta.json()) as T;
}
