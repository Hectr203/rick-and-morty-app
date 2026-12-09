import clsx from 'clsx';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { obtenerTextos } from '../../utils/traducciones';

/**
 * @param {number} currentPage
 * @param {number} totalPages
 * @returns {Array<number | 'ellipsis'>}
 */
export function calcularPaginasVisibles(currentPage, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const paginas = [1];

  if (currentPage <= 3) {
    paginas.push(2, 3, 'ellipsis', totalPages - 1, totalPages);
    return paginas;
  }

  if (currentPage >= totalPages - 2) {
    paginas.push(2, 'ellipsis', totalPages - 2, totalPages - 1, totalPages);
    return paginas;
  }

  paginas.push(
    'ellipsis',
    currentPage - 1,
    currentPage,
    currentPage + 1,
    'ellipsis',
    totalPages,
  );
  return paginas;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  disabled = false,
  idioma = 'es',
}) {
  if (totalPages <= 1) return null;

  const textos = obtenerTextos(idioma);
  const items = calcularPaginasVisibles(currentPage, totalPages);

  return (
    <nav
      aria-label={textos.paginacionAria}
      className="mt-8 flex flex-col items-center gap-2.5"
    >
      <div className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-1.5 shadow-xs">
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={disabled || currentPage <= 1}
          aria-label={textos.paginaAnterior}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--ink-secondary)] transition-colors hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)] disabled:cursor-not-allowed disabled:opacity-35"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>

        {items.map((item, idx) =>
          item === 'ellipsis' ? (
            <span
              key={`ellipsis-${idx}`}
              aria-hidden="true"
              className="flex h-8 w-7 items-center justify-center text-xs font-medium text-[var(--ink-muted)] select-none"
            >
              ...
            </span>
          ) : (
            <button
              key={item}
              type="button"
              onClick={() => onPageChange(item)}
              disabled={disabled}
              aria-current={item === currentPage ? 'page' : undefined}
              aria-label={textos.paginaNumero(item)}
              className={clsx(
                'btn-press flex h-8 min-w-8 items-center justify-center rounded-lg px-2.5 text-xs font-semibold tabular-nums',
                item === currentPage
                  ? 'bg-[var(--accent-primary)] text-white shadow-xs'
                  : 'text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)]',
              )}
            >
              {item}
            </button>
          ),
        )}

        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={disabled || currentPage >= totalPages}
          aria-label={textos.paginaSiguiente}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--ink-secondary)] transition-colors hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)] disabled:cursor-not-allowed disabled:opacity-35"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <p className="font-mono-data text-[11px] font-medium text-[var(--ink-muted)] tabular-nums">
        {textos.paginaDeTotal(currentPage, totalPages)}
      </p>
    </nav>
  );
}
