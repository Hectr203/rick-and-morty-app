import { useState } from 'react';
import clsx from 'clsx';
import { Star, User } from 'lucide-react';
import { usePreferencias } from '../../../app/preferenciasContext';
import {
  traducirEspecie,
  traducirEstado,
  traducirUbicacion,
} from '../../../utils/traducciones';

function estilosEstado(status) {
  const s = String(status || '').toLowerCase();
  if (s === 'alive') {
    return {
      punto: 'bg-emerald-500',
      badge: 'bg-white/92 text-emerald-900 ring-emerald-700/15',
    };
  }
  if (s === 'dead') {
    return {
      punto: 'bg-rose-500',
      badge: 'bg-white/92 text-rose-900 ring-rose-700/15',
    };
  }
  return {
    punto: 'bg-slate-400',
    badge: 'bg-white/92 text-slate-700 ring-slate-700/15',
  };
}

export function TarjetaPersonaje({
  personaje,
  favorito,
  enVistaFavoritos = false,
  onSeleccionar,
  onToggleFavorito,
}) {
  const { idioma, textos } = usePreferencias();
  const [imagenFallida, setImagenFallida] = useState(false);
  const estado = estilosEstado(personaje.status);

  const etiquetaFavorito = favorito
    ? textos.eliminarDeFavoritosDe(personaje.name)
    : textos.anadirAFavoritosDe(personaje.name);

  return (
    <article className="card-interactive group relative flex flex-col overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-card)]">
      <div className="relative overflow-hidden bg-[var(--surface-subtle)]">
        <button
          type="button"
          onClick={() => onSeleccionar(personaje)}
          aria-label={textos.verDetallesDe(personaje.name)}
          className="block w-full text-left focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-inset focus-visible:outline-none"
        >
          {imagenFallida ? (
            <div className="flex aspect-square w-full items-center justify-center bg-[var(--surface-subtle)] text-[var(--ink-muted)]">
              <User className="h-16 w-16" aria-hidden="true" />
            </div>
          ) : (
            <img
              src={personaje.image}
              alt={personaje.name}
              loading="lazy"
              onError={() => setImagenFallida(true)}
              className="card-image-zoom aspect-square w-full object-cover"
            />
          )}
        </button>

        <span
          className={`pointer-events-none absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 backdrop-blur-xs ${estado.badge}`}
        >
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full ${estado.punto}`}
          />
          {traducirEstado(personaje.status, idioma)}
        </span>

        <button
          type="button"
          onClick={() => onToggleFavorito(personaje)}
          aria-label={etiquetaFavorito}
          aria-pressed={favorito}
          title={
            enVistaFavoritos
              ? textos.eliminarDeFavoritos
              : favorito
                ? textos.quitarDeFavoritos
                : textos.anadirAFavoritos
          }
          className={clsx(
            'btn-press absolute top-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full shadow-xs ring-1 focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:outline-none',
            favorito
              ? 'bg-[var(--accent-primary)] text-white ring-black/15 hover:bg-rose-600'
              : 'bg-white/92 text-slate-700 ring-black/10 backdrop-blur-xs hover:bg-white hover:text-[var(--accent-primary)]',
          )}
        >
          <Star
            className="h-4 w-4"
            fill={favorito ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between p-3.5">
        <div className="flex items-start justify-between gap-2">
          <button
            type="button"
            onClick={() => onSeleccionar(personaje)}
            className="font-display min-w-0 flex-1 truncate text-left text-sm font-bold text-[var(--ink-primary)] transition-colors hover:text-[var(--accent-primary)] focus-visible:underline focus-visible:outline-none"
            title={personaje.name}
          >
            {personaje.name}
          </button>
          <span className="font-mono-data shrink-0 text-[11px] font-medium text-[var(--ink-muted)] tabular-nums">
            #{String(personaje.id).padStart(3, '0')}
          </span>
        </div>

        <p className="mt-1 truncate text-xs text-[var(--ink-secondary)]">
          {traducirEspecie(personaje.species, idioma)}
          {personaje.origin?.name
            ? ` · ${traducirUbicacion(personaje.origin.name, idioma)}`
            : ''}
        </p>
      </div>
    </article>
  );
}
