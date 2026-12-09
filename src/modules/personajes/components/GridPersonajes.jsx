import { AlertCircle, RefreshCw, StarOff } from 'lucide-react';
import { usePreferencias } from '../../../app/preferenciasContext';
import { TarjetaPersonaje } from './TarjetaPersonaje';

export function GridPersonajes({
  personajes,
  vista,
  busqueda,
  filtroEstado,
  cargando,
  error,
  esFavorito,
  onSeleccionar,
  onToggleFavorito,
  onReintentar,
  onVolverALista,
  onLimpiarFiltros,
}) {
  const { textos } = usePreferencias();
  const hayFiltrosActivos = Boolean(busqueda.trim()) || filtroEstado !== 'todos';

  return (
    <section
      aria-label={
        vista === 'favoritos'
          ? textos.listaFavoritosAria
          : textos.listaPrincipalAria
      }
      className="min-h-[380px]"
    >
      {cargando ? (
        <div
          role="status"
          aria-label={textos.cargandoAria}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        >
          {Array.from({ length: 8 }, (_, idx) => (
            <div
              key={idx}
              className="animate-pulse overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-card)]"
            >
              <div className="aspect-square w-full bg-[var(--surface-subtle)]" />
              <div className="space-y-2 p-3.5">
                <div className="h-4 w-3/4 rounded bg-[var(--surface-subtle)]" />
                <div className="h-3 w-1/2 rounded bg-[var(--surface-subtle)]" />
              </div>
            </div>
          ))}
        </div>
      ) : error ? (
        <div
          role="alert"
          className="flex min-h-[320px] flex-col items-center justify-center gap-3 rounded-2xl border border-rose-300/60 bg-[var(--surface-card)] px-6 text-center shadow-xs"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-500/15 text-rose-500">
            <AlertCircle className="h-6 w-6" aria-hidden="true" />
          </div>
          <p className="max-w-md text-sm font-semibold text-[var(--ink-primary)]">
            {textos.errorCarga}
          </p>
          <button
            type="button"
            onClick={onReintentar}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] active:scale-[0.98]"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            {textos.reintentar}
          </button>
        </div>
      ) : personajes.length === 0 ? (
        <div className="flex min-h-[320px] flex-col items-center justify-center gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-card)] px-6 text-center shadow-xs">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--surface-subtle)] text-[var(--ink-muted)]">
            <StarOff className="h-6 w-6" aria-hidden="true" />
          </div>
          {vista === 'favoritos' && !hayFiltrosActivos ? (
            <>
              <p className="font-display text-base font-bold text-[var(--ink-primary)]">
                {textos.sinFavoritosTitulo}
              </p>
              <p className="max-w-sm text-xs text-[var(--ink-secondary)]">
                {textos.sinFavoritosDescripcion}
              </p>
              <button
                type="button"
                onClick={onVolverALista}
                className="mt-1 rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] active:scale-[0.98]"
              >
                {textos.explorarPersonajes}
              </button>
            </>
          ) : (
            <>
              <p className="font-display text-base font-bold text-[var(--ink-primary)]">
                {textos.sinResultadosTitulo}
              </p>
              <p className="text-xs text-[var(--ink-secondary)]">
                {textos.sinResultadosDescripcion}
              </p>
              {hayFiltrosActivos && (
                <button
                  type="button"
                  onClick={onLimpiarFiltros}
                  className="mt-1 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-subtle)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--surface-card)]"
                >
                  {textos.limpiarFiltros}
                </button>
              )}
            </>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {personajes.map((personaje) => (
            <TarjetaPersonaje
              key={personaje.id}
              personaje={personaje}
              favorito={esFavorito(personaje.id)}
              enVistaFavoritos={vista === 'favoritos'}
              onSeleccionar={onSeleccionar}
              onToggleFavorito={onToggleFavorito}
            />
          ))}
        </div>
      )}
    </section>
  );
}
