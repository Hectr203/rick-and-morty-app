import { afterEach, describe, expect, it, vi } from 'vitest';
import { ApiError } from '@/services/clienteApi';
import { obtenerPersonajes } from '@/modules/personajes/services/personajesApi';
import {
  crearRespuestaPersonajes,
  RICK_MOCK,
} from '@tests/fixtures/personajes.fixture';

describe('obtenerPersonajes', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('construye la URL con page, name y status usando VITE_API_BASE_URL', async () => {
    const mockResponse = crearRespuestaPersonajes([RICK_MOCK]);

    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(JSON.stringify(mockResponse), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    );

    const data = await obtenerPersonajes({
      page: 2,
      name: '  Rick  ',
      status: 'alive',
    });

    expect(fetchSpy).toHaveBeenCalledWith(
      'https://rickandmortyapi.com/api/character?page=2&name=Rick&status=alive',
      expect.objectContaining({ method: 'GET' }),
    );
    expect(data.results).toHaveLength(1);
  });

  it('omite status cuando es "todos"', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(JSON.stringify(crearRespuestaPersonajes([])), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    );

    await obtenerPersonajes({ status: 'todos' });
    expect(fetchSpy).toHaveBeenCalledWith(
      'https://rickandmortyapi.com/api/character',
      expect.objectContaining({ method: 'GET' }),
    );
  });

  it('convierte una respuesta 404 en una lista vacía sin lanzar error', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(JSON.stringify({ error: 'There is nothing here' }), {
        status: 404,
      }),
    );

    const data = await obtenerPersonajes({ name: 'NoExiste12345' });
    expect(data.results).toEqual([]);
    expect(data.info.pages).toBe(0);
  });

  it('propaga ApiError cuando la API responde con error de servidor', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response('Internal Error', { status: 500 }),
    );

    await expect(obtenerPersonajes({ page: 1 })).rejects.toBeInstanceOf(
      ApiError,
    );
  });
});
