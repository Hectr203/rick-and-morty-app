import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { PreferenciasProvider } from '@/app/preferenciasContext';
import { BarraControles } from '@/modules/personajes/components/BarraControles';
import { PersonajesProvider } from '@/modules/personajes/store/personajesContext';

function renderBarra() {
  return render(
    <PreferenciasProvider>
      <PersonajesProvider>
        <BarraControles totalRegistros={826} cargando={false} />
      </PersonajesProvider>
    </PreferenciasProvider>,
  );
}

describe('BarraControles (contracción en scroll móvil)', () => {
  beforeEach(() => {
    window.localStorage.clear();
    Object.defineProperty(window, 'scrollY', {
      value: 0,
      writable: true,
      configurable: true,
    });
  });

  it('se contrae al hacer scroll hacia abajo y permanece contraída hasta pulsar Desplegar', async () => {
    const user = userEvent.setup();
    renderBarra();

    const toggleBtn = screen.getByRole('button', {
      name: 'Contraer controles',
    });
    expect(toggleBtn).toHaveAttribute('aria-expanded', 'true');

    // Simular scroll hacia abajo superando el umbral
    window.scrollY = 160;
    fireEvent.scroll(window);

    const expandirBtn = screen.getByRole('button', {
      name: 'Desplegar controles',
    });
    expect(expandirBtn).toHaveAttribute('aria-expanded', 'false');
    // El buscador sigue visible cuando está contraído
    expect(
      screen.getByRole('searchbox', { name: 'Buscar personajes por nombre' }),
    ).toBeInTheDocument();

    // Al pulsar Desplegar se expande y se mantiene expandida
    await user.click(expandirBtn);
    expect(
      screen.getByRole('button', { name: 'Contraer controles' }),
    ).toHaveAttribute('aria-expanded', 'true');
  });
});
