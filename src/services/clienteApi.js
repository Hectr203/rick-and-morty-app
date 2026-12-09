export class ApiError extends Error {
  /**
   * @param {string} message
   * @param {number} status
   */
  constructor(message, status) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

const rawBaseUrl = import.meta.env.VITE_API_BASE_URL;

export const API_BASE_URL =
  typeof rawBaseUrl === 'string' && rawBaseUrl.trim()
    ? rawBaseUrl.trim().replace(/\/+$/, '')
    : '';

// ponytail: cliente HTTP basado en fetch nativo suficiente para endpoints GET públicos;
// añadir interceptores o librería HTTP solo si se requieren credenciales, refresh tokens o reintentos complejos.
/**
 * @param {string} path
 * @param {{ signal?: AbortSignal }} [options]
 * @returns {Promise<any>}
 */
export async function getJson(path, options) {
  const esUrlAbsoluta = path.startsWith('http');
  if (!esUrlAbsoluta && !API_BASE_URL) {
    throw new Error(
      'Falta configurar la variable de entorno VITE_API_BASE_URL en .env',
    );
  }

  const url = esUrlAbsoluta ? path : `${API_BASE_URL}${path}`;
  const response = await fetch(url, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal: options?.signal,
  });

  if (!response.ok) {
    throw new ApiError(
      `Error HTTP ${response.status} al consultar ${path}`,
      response.status,
    );
  }

  return response.json();
}
