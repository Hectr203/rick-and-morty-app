import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { calcularPaginasVisibles, Pagination } from '@/components/ui/Pagination';

describe('Pagination', () => {
  it('calcula páginas con elipsis para catálogos extensos', () => {
    expect(calcularPaginasVisibles(1, 5)).toEqual([1, 2, 3, 4, 5]);
    expect(calcularPaginasVisibles(1, 42)).toEqual([
      1,
      2,
      3,
      'ellipsis',
      41,
      42,
    ]);
    expect(calcularPaginasVisibles(20, 42)).toEqual([
      1,
      'ellipsis',
      19,
      20,
      21,
      'ellipsis',
      42,
    ]);
  });

  it('navega entre páginas y marca la página actual', async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();

    render(
      <Pagination
        currentPage={2}
        totalPages={10}
        onPageChange={onPageChange}
      />,
    );

    expect(screen.getByRole('button', { name: 'Página 2' })).toHaveAttribute(
      'aria-current',
      'page',
    );

    await user.click(screen.getByRole('button', { name: 'Página siguiente' }));
    expect(onPageChange).toHaveBeenCalledWith(3);

    await user.click(screen.getByRole('button', { name: 'Página anterior' }));
    expect(onPageChange).toHaveBeenCalledWith(1);
  });
});
