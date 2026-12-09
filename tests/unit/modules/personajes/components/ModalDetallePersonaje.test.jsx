import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { PreferenciasProvider } from '@/app/preferenciasContext';
import { ModalDetallePersonaje } from '@/modules/personajes/components/ModalDetallePersonaje';
import { RICK_MOCK } from '@tests/fixtures/personajes.fixture';

describe('ModalDetallePersonaje (gestos Apple Sheet)', () => {
  it('cierra el modal al deslizar hacia abajo superando el umbral de distancia', () => {
    const onCerrar = vi.fn();
    render(
      <PreferenciasProvider>
        <ModalDetallePersonaje
          personaje={RICK_MOCK}
          favorito={false}
          onCerrar={onCerrar}
          onToggleFavorito={vi.fn()}
        />
      </PreferenciasProvider>,
    );

    const handle = screen.getByTestId('modal-drag-handle');
    fireEvent.pointerDown(handle, { pointerId: 1, clientY: 100, button: 0 });
    fireEvent.pointerMove(handle, { pointerId: 1, clientY: 260 });
    fireEvent.pointerUp(handle, { pointerId: 1, clientY: 260 });

    expect(onCerrar).toHaveBeenCalledTimes(1);
  });

  it('no cierra el modal en un arrastre corto y lento (vuelve a su posición)', () => {
    const onCerrar = vi.fn();
    render(
      <PreferenciasProvider>
        <ModalDetallePersonaje
          personaje={RICK_MOCK}
          favorito={false}
          onCerrar={onCerrar}
          onToggleFavorito={vi.fn()}
        />
      </PreferenciasProvider>,
    );

    const handle = screen.getByTestId('modal-drag-handle');
    fireEvent.pointerDown(handle, { pointerId: 1, clientY: 100, button: 0 });
    fireEvent.pointerMove(handle, { pointerId: 1, clientY: 115 });
    fireEvent.pointerUp(handle, { pointerId: 1, clientY: 115 });

    expect(onCerrar).not.toHaveBeenCalled();
  });
});
