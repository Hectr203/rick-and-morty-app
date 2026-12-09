import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  PreferenciasProvider,
  STORAGE_KEY_PREFERENCIAS,
} from '@/app/preferenciasContext';
import { Navbar } from '@/components/layout/Navbar';

describe('PreferenciasProvider y Navbar', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.removeAttribute('data-palette');
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('detecta el tema oscuro del sistema operativo mediante matchMedia en modo Sistema', () => {
    vi.spyOn(window, 'matchMedia').mockImplementation((query) => ({
      matches: query === '(prefers-color-scheme: dark)',
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));

    render(
      <PreferenciasProvider>
        <Navbar />
      </PreferenciasProvider>,
    );

    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(document.documentElement.dataset.palette).toBe('portal');
    expect(document.documentElement.lang).toBe('es');
  });

  it('permite cambiar idioma (ES/EN), paleta de colores y tema (Claro/Oscuro) en vivo', async () => {
    const user = userEvent.setup();
    render(
      <PreferenciasProvider>
        <Navbar />
      </PreferenciasProvider>,
    );

    // Cambiar idioma a inglés
    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Seleccionar idioma' }),
      'en',
    );
    expect(document.documentElement.lang).toBe('en');
    expect(
      screen.getByRole('combobox', { name: 'Select language' }),
    ).toHaveValue('en');

    // Cambiar paleta a Cosmos
    await user.click(
      screen.getByRole('button', { name: 'Select color palette: Cosmos' }),
    );
    expect(document.documentElement.dataset.palette).toBe('cosmos');

    // Cambiar tema a Oscuro
    await user.click(screen.getByRole('button', { name: 'Dark' }));
    expect(document.documentElement.dataset.theme).toBe('dark');

    // Verificar persistencia en localStorage
    const guardado = JSON.parse(
      window.localStorage.getItem(STORAGE_KEY_PREFERENCIAS),
    );
    expect(guardado).toEqual({
      idioma: 'en',
      tema: 'dark',
      paleta: 'cosmos',
    });
  });
});
