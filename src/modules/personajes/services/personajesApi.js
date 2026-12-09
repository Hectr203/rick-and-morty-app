import { ApiError, getJson } from '../../../services/clienteApi';

const RESPUESTA_VACIA = {
  info: { count: 0, pages: 0, next: null, prev: null },
  results: [],
};

/**
 * Consulta la lista paginada y filtrada de personajes de RickAndMortyAPI.
 * @param {{ page?: number, name?: string, status?: string, signal?: AbortSignal }} [params]
 * @returns {Promise<import('../types/personaje').RespuestaPersonajesApi>}
 */
export async function obtenerPersonajes(params = {}) {
  const searchParams = new URLSearchParams();
  if (params.page && params.page > 1) {
    searchParams.set('page', String(params.page));
  }
  const nombreLimpio = params.name?.trim();
  if (nombreLimpio) {
    searchParams.set('name', nombreLimpio);
  }
  const estadoLimpio = params.status?.trim();
  if (estadoLimpio && estadoLimpio !== 'todos') {
    searchParams.set('status', estadoLimpio);
  }

  const query = searchParams.toString();
  const path = query ? `/character?${query}` : '/character';

  try {
    return await getJson(path, { signal: params.signal });
  } catch (error) {
    // La RickAndMortyAPI responde 404 cuando los filtros no encuentran coincidencias.
    if (error instanceof ApiError && error.status === 404) {
      return RESPUESTA_VACIA;
    }
    throw error;
  }
}
