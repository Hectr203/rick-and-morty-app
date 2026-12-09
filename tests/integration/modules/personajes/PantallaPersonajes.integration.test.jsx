import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '@/app/App';
import {
  BIRDPERSON_MOCK,
  crearRespuestaPersonajes,
  RICK_MOCK,
} from '@tests/fixtures/personajes.fixture';

const PERSONAJES_MOCK = [RICK_MOCK, BIRDPERSON_MOCK];

describe('PantallaPersonajes (integración completa)', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.history.replaceState(null, '', '/');
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = String(input);
      if (url.includes('status=dead') || url.includes('name=Bird')) {
        return new Response(
          JSON.stringify(crearRespuestaPersonajes([BIRDPERSON_MOCK])),
          { status: 200, headers: { 'Content-Type': 'application/json' } },
        );
      }
      return new Response(
        JSON.stringify(crearRespuestaPersonajes(PERSONAJES_MOCK)),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      );
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renderiza personajes, abre modal con detalles + episodios y gestiona favoritos con deshacer', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();
    expect(screen.getByText('Birdperson')).toBeInTheDocument();

    // Abrir modal desde la lista principal
    await user.click(
      screen.getByRole('button', { name: 'Ver detalles de Rick Sanchez' }),
    );
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('Ciudadela de Ricks')).toBeInTheDocument();
    expect(screen.getByText(/Episodios:/i)).toBeInTheDocument();

    // Cerrar modal con el botón CERRAR
    await user.click(screen.getByRole('button', { name: /CERRAR/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    // Añadir a favoritos y navegar a la sección Mis favoritos
    await user.click(
      screen.getByRole('button', {
        name: 'Añadir a Rick Sanchez a favoritos',
      }),
    );
    await user.click(screen.getByRole('button', { name: /Mis favoritos/i }));

    expect(screen.getByText('Rick Sanchez')).toBeInTheDocument();
    expect(screen.queryByText('Birdperson')).not.toBeInTheDocument();

    // Abrir modal desde favoritos y cerrar con Escape
    await user.click(
      screen.getByRole('button', { name: 'Ver detalles de Rick Sanchez' }),
    );
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    // Eliminar de favoritos y restaurar con el botón Deshacer del aviso
    await user.click(
      screen.getByRole('button', {
        name: 'Eliminar a Rick Sanchez de favoritos',
      }),
    );
    expect(
      screen.getByText('Aún no tienes personajes en tus favoritos.'),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Deshacer' }));
    expect(screen.getByText('Rick Sanchez')).toBeInTheDocument();
  });

  it('filtra por estado (Dead) y por nombre en tiempo real', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();

    // Filtro por estado Muerto (envía status=dead a la API)
    await user.click(screen.getByRole('button', { name: 'Muerto' }));
    await waitFor(() => {
      expect(screen.queryByText('Rick Sanchez')).not.toBeInTheDocument();
    });
    expect(screen.getByText('Birdperson')).toBeInTheDocument();

    // Volver a Todos y buscar por nombre
    await user.click(screen.getByRole('button', { name: 'Todos' }));
    expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();

    await user.type(
      screen.getByRole('searchbox', { name: 'Buscar personajes por nombre' }),
      'Bird',
    );
    await waitFor(() => {
      expect(screen.queryByText('Rick Sanchez')).not.toBeInTheDocument();
    });
    expect(screen.getByText('Birdperson')).toBeInTheDocument();
  });

  it('muestra estado de error y permite reintentar la carga', async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, 'fetch')
      .mockRejectedValueOnce(new Error('Network down'))
      .mockResolvedValueOnce(
        new Response(JSON.stringify(crearRespuestaPersonajes([RICK_MOCK])), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        }),
      );

    render(<App />);

    expect(await screen.findByRole('alert')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Reintentar/i }));
    expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();
  });
});
